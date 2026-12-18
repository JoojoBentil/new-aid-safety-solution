import React from "react";
import { PhoneCall, MessageSquare, ClipboardList, CheckCircle2 } from "lucide-react";

const PROCESS_STEPS = [
  {
    number: "01",
    icon: PhoneCall,
    title: "GET IN TOUCH",
    description:
      "Customers contact us through WhatsApp, telephone or the website.",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "DISCUSS YOUR REQUIREMENTS",
    description:
      "Understand the customer's property and security needs.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "PLAN YOUR INSTALLATION",
    description: "Determine the appropriate security solution.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "INSTALLATION AND HANDOVER",
    description:
      "Complete the agreed installation and explain the system to the customer.",
  },
];

export function InstallationProcess() {
  return (
    <section className="bg-white py-16 sm:py-24 dark:bg-[#0D1628]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-red/10 px-3.5 py-1 text-xs font-bold tracking-widest text-brand-red uppercase dark:bg-brand-red/20 dark:text-red-400">
            Simple &amp; Clear Process
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
            HOW WE WORK
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
            From your first enquiry to completed installation, our four-step
            process keeps everything straightforward and transparent.
          </p>
        </div>

        {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
        <div className="relative mt-12 sm:mt-16">
          {/* Horizontal connector line on desktop */}
          <div
            className="pointer-events-none absolute top-9 right-12 left-12 hidden h-0.5 bg-slate-200 lg:block dark:bg-slate-700"
            aria-hidden="true"
          />

          {/* Vertical connector line on mobile */}
          <div
            className="pointer-events-none absolute top-6 bottom-6 left-7 w-0.5 bg-slate-200 lg:hidden dark:bg-slate-700"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white shadow-md ring-4 ring-white sm:h-16 sm:w-16 dark:bg-royal dark:ring-[#0D1628]">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-[11px] font-extrabold text-white shadow-xs">
                      {step.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 rounded-2xl border border-slate-200 bg-surface-muted/70 p-5 transition-colors hover:border-royal/30 hover:bg-white hover:shadow-sm lg:mt-4 lg:w-full dark:border-slate-800 dark:bg-[#111C33] dark:hover:border-blue-500/40">
                    <h3 className="font-display text-base font-extrabold tracking-wide text-navy dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
