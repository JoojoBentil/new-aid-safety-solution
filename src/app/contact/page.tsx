import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact New Aid Safety Solution by telephone, WhatsApp, or our service enquiry form for CCTV cameras, electric fencing, and automated gate installations.",
  openGraph: {
    title: "Contact Us | New Aid Safety Solution",
    description:
      "Reach New Aid Safety Solution on 0242559556 or 024557775 for security installations.",
  },
};

export default function ContactPage() {
  const generalWhatsApp = buildWhatsAppUrl(getServiceWhatsAppMessage());

  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-14 text-white sm:py-20 dark:bg-[#0D1A36]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-widest text-white uppercase">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              Contact Us
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Get in Touch With New Aid Safety Solution
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Call us directly, start a WhatsApp conversation, or send a service
              enquiry below to discuss your property&apos;s security needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-surface-muted py-12 sm:py-20 dark:bg-[#0D1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Contact Information Column */}
            <div className="space-y-6 lg:col-span-5">
              {/* Direct Phone & WhatsApp Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111C33]">
                <h2 className="font-display text-xl font-bold text-navy dark:text-white">
                  Direct Contact Channels
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
                  Speak directly with our team for enquiries, site discussions,
                  and quotations.
                </p>

                <div className="mt-6 space-y-4">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-surface-muted/70 p-4 transition-colors hover:border-royal/40 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-blue-400/50 dark:hover:bg-slate-800"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white dark:bg-royal">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink-muted uppercase dark:text-slate-400">
                          {phone.label}
                        </p>
                        <p className="font-display text-lg font-bold text-navy dark:text-white">
                          {phone.display}
                        </p>
                      </div>
                    </a>
                  ))}

                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat on WhatsApp ({BUSINESS.whatsappDisplay})
                  </a>
                </div>

                {/* Additional Business Info Placeholders */}
                <div className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm text-ink-muted dark:border-slate-800 dark:text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-blue-400" />
                    <div>
                      <p className="font-semibold text-navy dark:text-white">
                        Office Address
                      </p>
                      <p>{BUSINESS.placeholders.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-blue-400" />
                    <div>
                      <p className="font-semibold text-navy dark:text-white">
                        Email Address
                      </p>
                      <p>{BUSINESS.placeholders.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-blue-400" />
                    <div>
                      <p className="font-semibold text-navy dark:text-white">
                        Service Hours
                      </p>
                      <p>{BUSINESS.placeholders.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Service Enquiry Links */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111C33]">
                <h2 className="font-display text-lg font-bold text-navy dark:text-white">
                  Quick Service Enquiries via WhatsApp
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
                  Start a pre-filled WhatsApp message for a specific service:
                </p>
                <div className="mt-4 space-y-2.5">
                  {SERVICES.map((service) => (
                    <a
                      key={service.id}
                      href={buildWhatsAppUrl(
                        getServiceWhatsAppMessage(service.title)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-900 dark:border-slate-700 dark:text-slate-100 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300"
                    >
                      <span>{service.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    </a>
                  ))}
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-brand-red dark:text-blue-400 dark:hover:text-brand-red"
                  >
                    Need a structured project quotation? Go to Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
