"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { FAQ_ITEMS, type FAQItem } from "@/lib/faq";
import { WhatsAppServiceButton } from "./WhatsAppServiceButton";

interface FAQAccordionProps {
  items?: FAQItem[];
  showHeader?: boolean;
  showStillHaveQuestions?: boolean;
}

export function FAQAccordion({
  items = FAQ_ITEMS,
  showHeader = true,
  showStillHaveQuestions = true,
}: FAQAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id ?? ""]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      className="bg-white py-16 sm:py-24 dark:bg-[#0B1221]"
      id="faq"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-royal/10 px-3.5 py-1 text-xs font-bold tracking-widest text-royal uppercase dark:bg-blue-500/20 dark:text-blue-300">
              Helpful Answers
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-slate-300">
              Find answers to common questions about our security installation
              services.
            </p>
          </div>
        )}

        {/* Accessible Accordion */}
        <div className={`${showHeader ? "mt-10 sm:mt-12" : ""} space-y-3`}>
          {items.map((item) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-royal/40 bg-surface-muted/70 shadow-xs dark:border-blue-500/40 dark:bg-[#111C33]"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#111C33]/60 dark:hover:border-slate-700"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-navy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-royal sm:px-6 sm:py-5 sm:text-base dark:text-white"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-royal transition-transform duration-300 dark:text-blue-400 ${
                        isOpen ? "rotate-180 text-brand-red dark:text-brand-red" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-base dark:border-slate-800 dark:text-slate-300">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Banner */}
        {showStillHaveQuestions && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-surface-muted p-6 text-center sm:p-8 dark:border-slate-800 dark:bg-[#111C33]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white dark:bg-royal">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-navy dark:text-white">
              Still Have Questions?
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted dark:text-slate-300">
              Speak directly with our team on WhatsApp or visit our Contact page
              to discuss your property&apos;s security requirements.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppServiceButton
                label="Chat on WhatsApp"
                variant="solid"
                size="md"
              />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal dark:bg-royal dark:hover:bg-blue-600"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
