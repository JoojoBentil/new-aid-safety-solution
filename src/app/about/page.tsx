import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  Camera,
  Zap,
  DoorOpen,
} from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about New Aid Safety Solution, our mission, vision, and commitment to protecting homes, offices, and commercial properties with modern security installations.",
  openGraph: {
    title: "About Us | New Aid Safety Solution",
    description:
      "Security technology solutions helping homes, offices, and businesses improve their safety through CCTV, electric fencing, and automated gates.",
  },
};

const SERVICE_ICONS = {
  cctv: Camera,
  "electric-fence": Zap,
  "automated-gates": DoorOpen,
} as const;

const COMMITMENTS = [
  "Recommending practical security installations suited to each property layout",
  "Maintaining neat, clean workmanship on every residential and commercial site",
  "Using modern, dependable security technology for monitoring and access control",
  "Providing clear, responsive communication from enquiry to handover",
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              About Us
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Protecting Homes &amp; Businesses With Modern Security Technology
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {BUSINESS.description}
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-white py-14 sm:py-20 dark:bg-[#0B1221]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-widest text-royal uppercase dark:text-blue-400">
                Company Overview
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
                Who We Are
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
                <strong className="text-navy dark:text-white">{BUSINESS.name}</strong>{" "}
                is a security technology and installation company dedicated to
                helping property owners strengthen safety, visibility, and
                access control. Guided by our tagline,{" "}
                <em>&ldquo;{BUSINESS.tagline}&rdquo;</em>, we focus on
                dependable physical and electronic security installations for
                homes, offices, retail spaces, and commercial facilities.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
                Whether securing a family residence or upgrading perimeter and
                entrance control at a business facility, we take time to
                understand your site so we can install a practical, reliable
                solution tailored to your needs.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-surface-muted p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111C33]">
                <h3 className="font-display text-lg font-bold text-navy dark:text-white">
                  Our Commitment to Security
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {COMMITMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-muted py-14 sm:py-20 dark:bg-[#0D1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111C33]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white dark:bg-royal">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy dark:text-white">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted dark:text-slate-300">
                To deliver dependable, modern security installations — including
                CCTV surveillance, electric fencing, and automated gates — that
                help safeguard people, homes, and businesses with clear,
                customer-focused service.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111C33]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy dark:text-white">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted dark:text-slate-300">
                To be a trusted security technology partner recognized for
                professional installation standards, thoughtful property
                protection solutions, and lasting client confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Summary */}
      <section className="bg-white py-14 sm:py-20 dark:bg-[#0B1221]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-royal uppercase dark:text-blue-400">
              What We Install
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
              Our Core Security Services
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug];
              return (
                <div
                  key={service.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-surface-muted/60 p-6 transition-colors hover:border-royal/30 hover:bg-white hover:shadow-md sm:p-7 dark:border-slate-800 dark:bg-[#111C33]/80 dark:hover:border-blue-500/40 dark:hover:bg-[#15223D]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white dark:bg-royal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                    {service.cardDescription}
                  </p>
                  <Link
                    href={`/services#${service.id}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-brand-red dark:text-blue-400 dark:hover:text-brand-red"
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Discuss Your Property Security Needs"
        description="Speak with New Aid Safety Solution to plan the right CCTV, electric fence, or automated gate installation."
        primaryButtonLabel="Request a Free Quote"
        primaryButtonHref="/quote"
      />
    </>
  );
}
