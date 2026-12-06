import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqHubClient from "@/components/faq/FaqHubClient";
import { ALL_VISIBLE_FAQS } from "@/lib/faqHubData";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Heramino",
  description:
    "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
  alternates: {
    canonical: `${siteUrl}/faq`,
  },
  openGraph: {
    title: "Frequently Asked Questions | Heramino",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
    url: `${siteUrl}/faq`,
    siteName: "Heramino",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/heramino-hero-vials-espresso.jpg`,
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions | Heramino",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Heramino",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
    images: [`${siteUrl}/assets/heramino-hero-vials-espresso.jpg`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Heramino",
      alternateName: "Heramino Research",
      url: `${siteUrl}/`,
      email: "support@heramino.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Heramino",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/faq#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "FAQ",
          item: `${siteUrl}/faq`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/faq#webpage`,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      name: "Frequently Asked Questions | Heramino",
      description:
        "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
      inLanguage: "en-US",
      mainEntity: ALL_VISIBLE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.plainAnswer,
        },
      })),
    },
  ],
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#F4F6F5] text-[#283B40] font-caviar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <FaqHubClient />

      <Footer />
    </main>
  );
}
