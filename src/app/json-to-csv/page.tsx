import type { Metadata } from "next";
import JsonToCsvClient from "./JsonToCsvClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "JSON to CSV / TSV Converter & Table Exporter — MegaTools",
  description:
    "Convert JSON arrays and nested objects into clean CSV or TSV spreadsheets with automatic key flattening and live table preview.",
  keywords: [
    "json to csv",
    "json to tsv",
    "json flatten to csv",
    "json table exporter",
    "convert json array to spreadsheet",
    "json to excel converter"
  ],
  alternates: {
    canonical: "/json-to-csv",
  },
  openGraph: {
    title: "JSON to CSV / TSV Converter & Table Exporter — MegaTools",
    description:
      "Transform JSON arrays and nested structures into CSV and TSV spreadsheets client-side with zero data leakage.",
    url: `${SITE_URL}/json-to-csv`,
    type: "website",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "JSON to CSV / TSV Converter & Table Exporter",
  url: `${SITE_URL}/json-to-csv`,
  description: "Convert JSON arrays and nested structures into clean CSV, TSV, or interactive data grids with automatic key flattening.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};
export default function JsonToCsvPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JsonToCsvClient />
    </>
  );
}
