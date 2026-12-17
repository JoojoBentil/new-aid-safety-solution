import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section
      className="bg-surface-muted py-16 sm:py-24 dark:bg-[#0D1628]"
      id="services"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-royal/10 px-3.5 py-1 text-xs font-bold tracking-widest text-royal uppercase dark:bg-blue-500/20 dark:text-blue-300">
            Our Core Solutions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
            Security Installation Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
            Practical, modern security systems designed to safeguard residential
            homes, offices, and commercial properties.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 md:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy/15 bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-xs transition-all hover:border-royal hover:text-royal sm:w-auto dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-blue-400 dark:hover:text-blue-300"
          >
            View Detailed Service Specifications
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
