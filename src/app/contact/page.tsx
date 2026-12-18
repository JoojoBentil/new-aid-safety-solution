import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactInformation } from "@/components/ContactInformation";
import { GoogleMap } from "@/components/GoogleMap";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact New Aid Safety Solution by telephone, WhatsApp, email, or our service enquiry form for CCTV cameras, electric fencing, and automated gate installations.",
  openGraph: {
    title: "Contact Us | New Aid Safety Solution",
    description:
      "Reach New Aid Safety Solution on 0242559556 or 024557775, email Newaidsafety@gmail.com, or visit our office in Amasaman, Accra.",
  },
};

export default function ContactPage() {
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

      {/* Main Two-Column Content + Google Map */}
      <section className="bg-surface-muted py-12 sm:py-20 dark:bg-[#0D1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Contact Information */}
            <div className="lg:col-span-5">
              <ContactInformation />
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Embedded Google Map */}
          <GoogleMap className="mt-10" />
        </div>
      </section>
    </>
  );
}
