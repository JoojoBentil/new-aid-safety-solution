import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/faq";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about CCTV camera installation, electric fencing, automated gate systems, quotations, and contacting New Aid Safety Solution.",
  openGraph: {
    title: "Frequently Asked Questions | New Aid Safety Solution",
    description:
      "Find answers to common questions about our CCTV, electric fence, and automated gate installation services.",
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              FAQ
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Find answers to common questions about our CCTV surveillance,
              electric fencing, and automated gate installation services.
            </p>
          </div>
        </div>
      </section>

      <FAQAccordion showHeader={false} showStillHaveQuestions />
      <CTASection />
    </>
  );
}
