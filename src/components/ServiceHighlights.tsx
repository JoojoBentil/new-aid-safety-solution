import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Camera, Zap, DoorOpen } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { WhatsAppServiceButton } from "./WhatsAppServiceButton";

const SERVICE_ICONS = {
  cctv: Camera,
  "electric-fence": Zap,
  "automated-gates": DoorOpen,
} as const;

export function ServiceHighlights() {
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
            Dependable security technology installations tailored for homes,
            offices, shops, and commercial properties.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.slug];
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal/35 hover:shadow-xl dark:border-slate-800 dark:bg-[#111C33] dark:hover:border-blue-500/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-dark/70 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3.5 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shadow-md ring-1 ring-white/20">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold tracking-tight text-navy uppercase dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base dark:text-slate-300">
                    {service.cardDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-brand-red dark:text-blue-400 dark:hover:text-brand-red"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <WhatsAppServiceButton
                      service={service.title}
                      label="WhatsApp"
                      variant="subtle"
                      size="sm"
                    />
                  </div>
                </div>
              </article>
            );
          })}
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
