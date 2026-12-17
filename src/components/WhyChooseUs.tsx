import React from "react";
import {
  ShieldCheck,
  Wrench,
  Cpu,
  Building2,
  Users,
} from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Security-Focused Solutions",
    description:
      "Every recommendation is tailored to the layout, access points, and protection priorities of your property.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    description:
      "Clean, methodical hardware mounting, structured cabling, and careful system setup built for everyday reliability.",
  },
  {
    icon: Cpu,
    title: "Modern Security Technology",
    description:
      "Up-to-date surveillance cameras, electric perimeter fencing, and gate automation systems suited to modern properties.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Coverage",
    description:
      "Scalable installations serving private residences, apartments, offices, shops, and commercial premises.",
  },
  {
    icon: Users,
    title: "Customer-Focused Service",
    description:
      "Clear communication from initial consultation through installation so you can choose the right setup with confidence.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24 dark:bg-[#0B1221]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full bg-brand-red/10 px-3.5 py-1 text-xs font-bold tracking-widest text-brand-red uppercase dark:bg-brand-red/20 dark:text-red-400">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
              Dependable Security Built Around Your Property
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
              New Aid Safety Solution combines modern security technology with
              attentive, customer-focused installation for homes and businesses.
            </p>
            <div className="mt-8 rounded-2xl border-l-4 border-brand-red bg-surface-muted p-5 dark:bg-[#111C33]">
              <p className="font-display text-sm font-bold tracking-wide text-navy uppercase dark:text-white">
                Our Guiding Principle
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                Your safety is our priority — we focus on practical, reliable
                installations that help protect people and property every day.
              </p>
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-slate-200 bg-surface-muted/60 p-5 transition-colors hover:border-royal/30 hover:bg-white hover:shadow-md sm:p-6 dark:border-slate-800 dark:bg-[#111C33]/80 dark:hover:border-blue-500/40 dark:hover:bg-[#15223D]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-xs dark:bg-royal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
