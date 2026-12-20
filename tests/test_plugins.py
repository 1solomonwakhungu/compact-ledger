"""Schema and consistency tests for Claude Code and Codex CLI plugin manifests."""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

from compact_ledger import __version__

REPO_ROOT = Path(__file__).resolve().parent.parent

AGENT_PLUGIN_SCHEMA = "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
CLAUDE_PLUGIN_SCHEMA = "https://json.schemastore.org/claude-code-plugin-manifest.json"
CLAUDE_MARKETPLACE_SCHEMA = "https://json.schemastore.org/claude-code-marketplace.json"

AGENT_PLUGIN_ALLOWED_KEYS = frozenset(
    {
        "$schema",
        "name",
        "version",
        "description",
        "author",
        "homepage",
        "repository",
        "license",
        "keywords",
        "extensions",
    }
)
AGENT_PLUGIN_AUTHOR_KEYS = frozenset({"name", "email", "url"})
AGENT_PLUGIN_NAME_RE = re.compile(r"^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$")
HEX_COLOR_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


def _read_json(rel_path: str) -> dict[str, Any]:
    data = json.loads((REPO_ROOT / rel_path).read_text(encoding="utf-8"))
    assert isinstance(data, dict), f"{rel_path} must be a JSON object"
    return data


def _assert_repo_png(rel_path: str) -> None:
    assert rel_path.startswith("./"), f"asset path must be relative with './': {rel_path}"
    resolved = (REPO_ROOT / rel_path).resolve()
    assert resolved.is_relative_to(REPO_ROOT), f"asset escapes repo root: {rel_path}"
    assert resolved.is_file(), f"asset does not exist: {rel_path}"
    assert resolved.read_bytes()[:8] == PNG_MAGIC, f"asset is not a PNG: {rel_path}"


def _parse_frontmatter_lines(markdown: str) -> list[str]:
    lines = markdown.splitlines()
    assert lines and lines[0].strip() == "---", "missing opening YAML frontmatter delimiter"
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            return lines[1:idx]
    raise AssertionError("missing closing YAML frontmatter delimiter")


def _parse_openai_skill_interface(yaml_text: str) -> dict[str, str]:
    lines = yaml_text.splitlines()
    assert lines and lines[0].strip() == "interface:", "openai.yaml must start with interface:"
    parsed: dict[str, str] = {}
    for line in lines[1:]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        assert line.startswith("  "), f"expected indented interface field: {line!r}"
        key, sep, raw_value = line.strip().partition(":")
        assert sep == ":", f"malformed YAML line: {line!r}"
        value = raw_value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {'"', "'"}:
            value = value[1:-1]
        parsed[key.strip()] = value
    return parsed


def _extract_readme_section(readme: str, heading: str) -> str:
    pattern = re.compile(rf"^{re.escape(heading)}\n(.*?)(?=\n## |\n### |\Z)", re.MULTILINE | re.S)
    match = pattern.search(readme)
    assert match is not None, f"README missing section {heading!r}"
    return match.group(0)


def test_portable_plugin_manifest_conforms_to_agent_plugins_schema() -> None:
    portable = _read_json("plugin.json")

    assert portable.get("$schema") == AGENT_PLUGIN_SCHEMA
    assert set(portable.keys()) <= AGENT_PLUGIN_ALLOWED_KEYS

    name = portable["name"]
    assert isinstance(name, str) and 1 <= len(name) <= 64
    assert AGENT_PLUGIN_NAME_RE.match(name)
    assert name == "compact-ledger"
    assert portable["version"] == __version__
    assert portable["license"] == "MIT"

    author = portable["author"]
    assert isinstance(author, dict)
    assert set(author.keys()) <= AGENT_PLUGIN_AUTHOR_KEYS
    assert isinstance(author["name"], str) and author["name"].strip()

    keywords = portable["keywords"]
    assert isinstance(keywords, list) and keywords
    assert all(isinstance(k, str) and k.strip() for k in keywords)

    openai_ext = portable["extensions"]["com.openai"]
    interface = openai_ext["interface"]
    assert interface["displayName"] == "compact-ledger"
    assert isinstance(interface["shortDescription"], str) and interface["shortDescription"].strip()
    assert isinstance(interface["longDescription"], str) and interface["longDescription"].strip()
    assert interface["developerName"] == author["name"]
    assert interface["category"] == "Productivity"
    assert interface["capabilities"] == ["Read", "Write"]
    assert interface["websiteURL"] == portable["homepage"]
    assert HEX_COLOR_RE.match(interface["brandColor"])

    prompts = interface["defaultPrompt"]
    assert isinstance(prompts, list) and 1 <= len(prompts) <= 3
    for prompt in prompts:
        assert isinstance(prompt, str) and 0 < len(prompt) <= 128

    _assert_repo_png(interface["composerIcon"])
    _assert_repo_png(interface["logo"])
    _assert_repo_png(interface["logoDark"])


def test_portable_and_claude_plugin_manifests_stay_in_sync() -> None:
    portable = _read_json("plugin.json")
    claude = _read_json(".claude-plugin/plugin.json")

    assert claude.get("$schema") == CLAUDE_PLUGIN_SCHEMA
    for key in (
        "name",
        "version",
        "description",
        "author",
        "homepage",
        "repository",
        "license",
        "keywords",
    ):
        assert portable[key] == claude[key], f"mismatch on key {key!r}"

    openai_interface = portable["extensions"]["com.openai"]["interface"]
    assert claude["displayName"] == openai_interface["displayName"]
    _assert_repo_png(claude["icon"])
    assert claude["skills"] == "./skills/"


def test_codex_and_claude_marketplaces_resolve_same_checkout_and_readme_docs() -> None:
    portable = _read_json("plugin.json")
    codex_market = _read_json(".agents/plugins/marketplace.json")
    claude_market = _read_json(".claude-plugin/marketplace.json")
    readme = (REPO_ROOT / "README.md").read_text(encoding="utf-8")

    name = portable["name"]
    assert codex_market["name"] == name
    assert codex_market["interface"]["displayName"] == "compact-ledger"

    assert claude_market.get("$schema") == CLAUDE_MARKETPLACE_SCHEMA
    assert claude_market["name"] == name
    assert claude_market["owner"]["name"] == portable["author"]["name"]
    assert claude_market["owner"]["url"] == portable["author"]["url"]

    for market, is_codex in ((codex_market, True), (claude_market, False)):
        entries = [p for p in market["plugins"] if p["name"] == name]
        assert len(entries) == 1
        entry = entries[0]
        assert "version" not in entry
        src = entry["source"]
        if is_codex:
            assert src == {"source": "local", "path": "./"}
            assert entry["policy"] == {
                "installation": "AVAILABLE",
                "authentication": "ON_INSTALL",
            }
            assert entry["category"] == "Productivity"
            src_path = src["path"]
        else:
            assert src == "./"
            assert entry["description"] == portable["description"]
            src_path = src

        skill_path = REPO_ROOT / src_path / "skills" / name / "SKILL.md"
        frontmatter = _parse_frontmatter_lines(skill_path.read_text(encoding="utf-8"))
        assert f"name: {name}" in frontmatter

    assert "codex plugin marketplace add 1solomonwakhungu/compact-ledger" in readme
    assert "codex plugin add compact-ledger@compact-ledger" in readme
    assert "/plugin marketplace add 1solomonwakhungu/compact-ledger" in readme
    assert "/plugin install compact-ledger@compact-ledger" in readme


def test_skill_openai_yaml_and_manifest_typography_hygiene() -> None:
    portable = _read_json("plugin.json")
    openai_interface = portable["extensions"]["com.openai"]["interface"]
    openai_yaml_text = (
        REPO_ROOT / "skills" / "compact-ledger" / "agents" / "openai.yaml"
    ).read_text(encoding="utf-8")
    skill_interface = _parse_openai_skill_interface(openai_yaml_text)

    assert skill_interface["display_name"] == openai_interface["displayName"]
    assert skill_interface["short_description"] == openai_interface["shortDescription"]
    assert skill_interface["default_prompt"].strip()

    for rel_path in (
        "plugin.json",
        ".agents/plugins/marketplace.json",
        ".claude-plugin/plugin.json",
        ".claude-plugin/marketplace.json",
        "skills/compact-ledger/agents/openai.yaml",
    ):
        content = (REPO_ROOT / rel_path).read_text(encoding="utf-8")
        assert "\u2014" not in content, f"em dash found in {rel_path}"
        assert "\u2013" not in content, f"en dash found in {rel_path}"

    readme = (REPO_ROOT / "README.md").read_text(encoding="utf-8")
    for heading in ("### Codex CLI plugin", "## Codex CLI & Generic Transcripts"):
        section = _extract_readme_section(readme, heading)
        assert "\u2014" not in section, f"em dash found in README section {heading!r}"
        assert "\u2013" not in section, f"en dash found in README section {heading!r}"
