import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqHubClient from "@/components/faq/FaqHubClient";
import { ALL_VISIBLE_FAQS } from "@/lib/faqHubData";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Axiom One Research",
  description:
    "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Axiom One Research.",
  alternates: {
    canonical: `${siteUrl}/faq`,
  },
  openGraph: {
    title: "Frequently Asked Questions | Axiom One Research",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Axiom One Research.",
    url: `${siteUrl}/faq`,
    siteName: "Axiom One Research",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/heramino-hero-vials-espresso.jpg`,
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions | Axiom One Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Axiom One Research",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Axiom One Research.",
    images: [`${siteUrl}/assets/heramino-hero-vials-espresso.jpg`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Axiom One Research",
      url: `${siteUrl}/`,
      email: "orders@axiomoneresearch.com",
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
      name: "Axiom One Research",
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
      name: "Frequently Asked Questions | Axiom One Research",
      description:
        "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Axiom One Research.",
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
    <main className="min-h-screen bg-[#F4F6F5] text-[#466053] font-caviar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <FaqHubClient />

      <Footer />
    </main>
  );
}
