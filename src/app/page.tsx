import React from "react";
import type { Metadata } from "next";
import { PremiumHero } from "@/components/PremiumHero";
import { ServiceHighlights } from "@/components/ServiceHighlights";
import { TrustSection } from "@/components/TrustSection";
import { InstallationProcess } from "@/components/InstallationProcess";
import { ProjectGallery } from "@/components/ProjectGallery";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "New Aid Safety Solution | CCTV, Electric Fence & Automated Gates",
  description:
    "New Aid Safety Solution provides CCTV camera installation, electric fence installation and automated gate solutions to help protect homes and businesses.",
};

export default function HomePage() {
  return (
    <>
      <PremiumHero />
      <ServiceHighlights />
      <TrustSection />
      <InstallationProcess />

      {/* Our Projects Overview */}
      <section
        className="bg-surface-muted py-16 sm:py-24 dark:bg-[#0D1628]"
        id="projects"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-royal/10 px-3.5 py-1 text-xs font-bold tracking-widest text-royal uppercase dark:bg-blue-500/20 dark:text-blue-300">
              Our Projects
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
              Security Installations in Action
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
              Explore examples of CCTV surveillance, electric perimeter fencing,
              and automated gate setups for residential and commercial
              properties.
            </p>
          </div>

          <div className="mt-12">
            <ProjectGallery showFilters={false} limit={3} showViewAllLink />
          </div>
        </div>
      </section>

      <FAQAccordion />
      <CTASection />
    </>
  );
}
