import type { Metadata } from "next";
import LlmDiffComparatorClient from "./LlmDiffComparatorClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "LLM Output Diff & Hallucination Spotter — MegaTools",
  description:
    "Compare AI model outputs side-by-side with word-level diff, numerical discrepancy analysis, and hallucination detection client-side.",
  keywords: [
    "llm diff comparator",
    "ai output comparison",
    "hallucination detector",
    "numeric discrepancy spotter",
    "gpt vs claude output diff",
    "prompt evaluation tool",
    "model benchmark comparator",
    "ai response analyzer"
  ],
  alternates: {
    canonical: "/llm-diff-comparator",
  },
  openGraph: {
    title: "LLM Output Diff & Hallucination Spotter — MegaTools",
    description:
      "Spot hallucinations and compare LLM responses side-by-side with word-level diff and numerical consistency checks.",
    url: `${SITE_URL}/llm-diff-comparator`,
    type: "website",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "LLM Output Diff & Hallucination Spotter",
  url: `${SITE_URL}/llm-diff-comparator`,
  description: "Compare AI model outputs side-by-side with word-level diff, numerical discrepancy analysis, and hallucination detection.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};
export default function LlmDiffComparatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LlmDiffComparatorClient />
    </>
  );
}
