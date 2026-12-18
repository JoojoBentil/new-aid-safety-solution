import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { ClickToCall } from "./ClickToCall";

interface CTASectionProps {
  heading?: string;
  description?: string;
  primaryButtonLabel?: string;
  primaryButtonHref?: string;
  secondaryButtonLabel?: string;
  secondaryButtonHref?: string;
}

export function CTASection({
  heading = "Ready to Secure Your Property?",
  description = "Get in touch with New Aid Safety Solution today and let us help you find the right security solution.",
  primaryButtonLabel = "Request a Quote",
  primaryButtonHref = "/quote",
  secondaryButtonLabel = "Contact Us",
  secondaryButtonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="bg-surface-muted py-14 sm:py-20 dark:bg-[#0D1628]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16 lg:px-16 dark:border dark:border-slate-700/80 dark:bg-[#111F3D]">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-royal/35 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-brand-red/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-brand-red uppercase">
                {BUSINESS.tagline}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href={primaryButtonHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-semibold text-white shadow-md transition-colors hover:bg-brand-red-dark"
              >
                {primaryButtonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={secondaryButtonHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                {secondaryButtonLabel}
              </Link>
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-slate-200">
            <span className="text-slate-300">Direct Telephone:</span>
            <ClickToCall variant="inline-light" />
          </div>
        </div>
      </div>
    </section>
  );
}
