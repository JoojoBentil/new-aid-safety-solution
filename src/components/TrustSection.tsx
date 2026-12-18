import React from "react";
import {
  ShieldCheck,
  Wrench,
  Cpu,
  Home,
  Building2,
  Users,
} from "lucide-react";

const TRUST_FEATURES = [
  {
    icon: ShieldCheck,
    title: "SECURITY-FOCUSED SOLUTIONS",
    description:
      "Solutions designed around the security needs of each property.",
  },
  {
    icon: Wrench,
    title: "PROFESSIONAL INSTALLATION",
    description: "Careful installation and attention to detail.",
  },
  {
    icon: Cpu,
    title: "MODERN SECURITY TECHNOLOGY",
    description:
      "CCTV surveillance, electric fencing and automated gate solutions.",
  },
  {
    icon: Home,
    title: "RESIDENTIAL SOLUTIONS",
    description:
      "Security installations for homes and residential properties.",
  },
  {
    icon: Building2,
    title: "COMMERCIAL SOLUTIONS",
    description:
      "Security solutions for offices, shops and commercial properties.",
  },
  {
    icon: Users,
    title: "CUSTOMER-FOCUSED SERVICE",
    description:
      "A commitment to understanding customer requirements and providing suitable solutions.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-navy py-16 text-white sm:py-24 dark:bg-[#0B1221]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
            Trusted Security Partner
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            WHY CHOOSE NEW AID SAFETY SOLUTION?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            Your property deserves dependable security solutions. We focus on
            delivering security installations that meet the needs of homes and
            businesses.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {TRUST_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white p-6 text-ink shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 dark:border-slate-800 dark:bg-[#111C33] dark:text-slate-100 dark:hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-royal dark:bg-royal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className="h-1.5 w-8 rounded-full bg-brand-red/85"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-display text-base font-extrabold tracking-wide text-navy dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
