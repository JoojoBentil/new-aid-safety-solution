import React from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowRight, Instagram } from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { ClickToCall } from "./ClickToCall";
import { WhatsAppServiceButton } from "./WhatsAppServiceButton";

export function ContactInformation() {
  return (
    <div className="space-y-6">
      {/* Direct Phone, WhatsApp, Email & Address Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111C33]">
        <h2 className="font-display text-xl font-bold text-navy dark:text-white">
          Direct Contact Channels
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
          Speak directly with our team for enquiries, site discussions, and
          quotations.
        </p>

        <div className="mt-6 space-y-4">
          <ClickToCall variant="cards" />

          <WhatsAppServiceButton
            label={`Chat on WhatsApp (${BUSINESS.whatsappDisplay})`}
            variant="solid"
            size="lg"
            className="w-full"
          />
        </div>

        {/* Verified Email & Verified Office Address */}
        <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm text-ink-muted dark:border-slate-800 dark:text-slate-300">
          {BUSINESS.email && (
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-blue-400" />
              <div>
                <p className="font-semibold text-navy dark:text-white">
                  Email Address
                </p>
                <a
                  href={BUSINESS.emailHref}
                  className="font-medium text-royal hover:underline dark:text-blue-400"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </div>
          )}

          {BUSINESS.instagramUrl && (
            <div className="flex items-start gap-3">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 dark:text-pink-400" />
              <div>
                <p className="font-semibold text-navy dark:text-white">
                  Instagram
                </p>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-royal hover:underline dark:text-blue-400"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </div>
            </div>
          )}

          {BUSINESS.address && (
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal dark:text-blue-400" />
              <div>
                <p className="font-semibold text-navy dark:text-white">
                  Office Address
                </p>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-royal hover:underline dark:text-blue-400"
                >
                  {BUSINESS.address}
                </a>
              </div>
            </div>
          )}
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
              href={buildWhatsAppUrl(getServiceWhatsAppMessage(service.title))}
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
  );
}
