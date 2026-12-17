import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Security Services",
  description:
    "Explore CCTV camera installation, electric fence installation, and automated gate installation services from New Aid Safety Solution for residential and commercial properties.",
  openGraph: {
    title: "Security Services | New Aid Safety Solution",
    description:
      "Dedicated CCTV surveillance, electric fencing, and automated gate installations for homes and businesses.",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              Our Services
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Comprehensive Security Installation Solutions
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              From high-definition CCTV surveillance to electric perimeter
              fencing and automated gate systems, we install dependable security
              technology tailored to homes and commercial properties.
            </p>

            {/* Quick Service Anchor Navigation */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-navy"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Service Sections */}
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          const whatsappHref = buildWhatsAppUrl(
            getServiceWhatsAppMessage(service.title)
          );

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-14 sm:py-24 ${
                isReversed
                  ? "bg-surface-muted dark:bg-[#0D1628]"
                  : "bg-white dark:bg-[#0B1221]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-royal/10 px-3.5 py-1 text-xs font-bold tracking-widest text-royal uppercase dark:bg-blue-500/20 dark:text-blue-300">
                      Service 0{index + 1}
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
                      {service.detailedDescription}
                    </p>

                    {/* Highlight Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-navy/10 bg-navy/5 px-3 py-1.5 text-xs font-semibold text-navy dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Key Benefits */}
                    <div className="mt-7">
                      <h3 className="text-sm font-bold tracking-wider text-navy uppercase dark:text-slate-200">
                        Key Benefits
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href={`/quote?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark"
                      >
                        Request a Quote
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        heading="Need a Combined Security Package?"
        description="Combine CCTV surveillance, electric fencing, and gate automation for complete property protection."
        primaryButtonLabel="Request a Free Quote"
        primaryButtonHref="/quote"
      />
    </>
  );
}
