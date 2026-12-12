import { LandingPage } from "@/components/landing-page";
import { SpecTableSection } from "@/components/spec-table-section";
import { ComparisonSection } from "@/components/comparison-section";
import { FAQ_ITEMS } from "@/lib/content";
import {
  buildFaqPageJsonLd,
  buildSoftwareApplicationJsonLd,
} from "@/lib/schema";

export default function HomePage() {
  const softwareJsonLd = buildSoftwareApplicationJsonLd();
  const faqJsonLd = buildFaqPageJsonLd(FAQ_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingPage
        specSection={<SpecTableSection />}
        comparisonSection={<ComparisonSection />}
      />
    </>
  );
}
