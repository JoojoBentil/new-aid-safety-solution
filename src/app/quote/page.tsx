import React from "react";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Free Quote",
  description:
    "Request a security installation quotation from New Aid Safety Solution for CCTV cameras, electric fencing, or automated gate systems.",
  openGraph: {
    title: "Request a Free Quote | New Aid Safety Solution",
    description:
      "Get a tailored security quotation for your home, office, or commercial property.",
  },
};

interface QuotePageProps {
  searchParams: Promise<{ service?: string }>;
}

const QUOTE_STEPS = [
  "Share your property type, location, and security requirements.",
  "Our team reviews your installation goals and advises on suitable options.",
  "Receive a clear quotation tailored to your site and coverage needs.",
];

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const resolvedParams = await searchParams;
  const initialService = resolvedParams?.service;
  const whatsappUrl = buildWhatsAppUrl(
    getServiceWhatsAppMessage(initialService)
  );

  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              Request a Quote
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Request a Free Security Quotation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Tell us about your home, office, or commercial property and the
              security installation you need.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-surface-muted py-12 sm:py-20 dark:bg-[#0D1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Quote Form */}
            <div className="lg:col-span-8">
              <QuoteForm initialService={initialService} />
            </div>

            {/* Sidebar Info */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111C33]">
                <h2 className="font-display text-lg font-bold text-navy dark:text-white">
                  How Our Quotation Process Works
                </h2>
                <ul className="mt-4 space-y-3.5">
                  {QUOTE_STEPS.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-navy p-6 text-white shadow-sm dark:border dark:border-slate-700/80 dark:bg-[#111F3D]">
                <h2 className="font-display text-lg font-bold">
                  Prefer to Speak Directly?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Call our team or chat with us on WhatsApp to discuss your
                  installation requirements immediately.
                </p>

                <div className="mt-5 space-y-3">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <Phone className="h-4 w-4 text-brand-red" />
                      <span>{phone.display}</span>
                    </a>
                  ))}

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp ({BUSINESS.whatsappDisplay})
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
