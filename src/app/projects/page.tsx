import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Projects & Installation Gallery",
  description:
    "View examples of CCTV camera installations, electric fencing, and automated gate systems by New Aid Safety Solution.",
  openGraph: {
    title: "Projects & Installation Gallery | New Aid Safety Solution",
    description:
      "Browse residential and commercial examples across CCTV Installations, Electric Fencing, and Automated Gates.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              Projects &amp; Gallery
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Security Installation Showcase
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Filter by service category and click any image to inspect typical
              residential and commercial security installations.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-surface-muted py-12 sm:py-20 dark:bg-[#0D1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectGallery showFilters />
        </div>
      </section>

      <CTASection
        heading="Planning a Security Upgrade?"
        description="Contact New Aid Safety Solution to discuss the right setup for your home, office, or commercial property."
        primaryButtonLabel="Request a Quote"
        primaryButtonHref="/quote"
      />
    </>
  );
}
