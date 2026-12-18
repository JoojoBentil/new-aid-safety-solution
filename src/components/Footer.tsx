import React from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  ArrowRight,
  Instagram,
} from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(getServiceWhatsAppMessage());

  return (
    <footer className="bg-navy text-white dark:border-t dark:border-slate-800 dark:bg-[#070D19]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" aria-label="New Aid Safety Solution Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="inline-block rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
              {BUSINESS.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              {BUSINESS.description}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {BUSINESS.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-slate-200"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp ({BUSINESS.whatsappDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-slate-200 hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-red" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-semibold text-pink-300 transition-colors hover:text-pink-200 hover:underline"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>Instagram ({BUSINESS.instagramHandle})</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-slate-200 transition-colors hover:text-white hover:underline"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>{BUSINESS.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <p className="text-center md:text-left">
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-center">
            Created by:{" "}
            <a
              href="mailto:bentilowususamuel@gmail.com"
              className="font-semibold text-white transition-colors hover:text-brand-red hover:underline"
            >
              JBen Consultant
            </a>
          </p>
          <p className="text-center md:text-right">
            CCTV Camera Installation &middot; Electric Fence Installation &middot; Automated Gate Installation
          </p>
        </div>
      </div>
    </footer>
  );
}
