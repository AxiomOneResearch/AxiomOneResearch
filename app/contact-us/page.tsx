import type { Metadata } from "next";
import ContactUsClient from "@/components/contact/ContactUsClient";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Contact Us | Axiom One Research",
  description:
    "Get in touch with Axiom One Research for batch Certificates of Analysis, institutional quotes, or laboratory order support.",
  alternates: {
    canonical: `${siteUrl}/contact-us`,
  },
  openGraph: {
    title: "Contact Us | Axiom One Research",
    description:
      "Get in touch with Axiom One Research's laboratory support team for technical inquiries, institutional quotes, or order support.",
    url: `${siteUrl}/contact-us`,
    siteName: "Axiom One Research",
    type: "website",
    images: [{ url: `${siteUrl}/assets/axiom-og-sunlit-desk.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Axiom One Research",
    description:
      "Get in touch with Axiom One Research for batch Certificates of Analysis, institutional quotes, or laboratory order support.",
    images: [`${siteUrl}/assets/axiom-og-sunlit-desk.png`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Axiom One Research",
      alternateName: "Axiom One",
      url: siteUrl,
      email: "orders@axiomoneresearch.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "orders@axiomoneresearch.com",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact-us#webpage`,
      url: `${siteUrl}/contact-us`,
      name: "Contact Us | Axiom One Research",
      description:
        "Contact Axiom One Research for batch COA verification, institutional quotes, and laboratory support.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
    },
  ],
};

export default function ContactUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <ContactUsClient />
    </>
  );
}
