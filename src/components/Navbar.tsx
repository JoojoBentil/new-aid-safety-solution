"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Mail, Menu, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { BrandLogo } from "./BrandLogo";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Corporate Utility Strip */}
      <div className="hidden bg-navy text-white md:block dark:bg-[#070D19] dark:border-b dark:border-slate-800/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs font-medium">
          <div className="flex items-center gap-2 text-white/90">
            <ShieldCheck className="h-4 w-4 text-brand-red" />
            <span className="tracking-wide uppercase">{BUSINESS.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow New Aid Safety Solution on Instagram"
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-slate-200"
            >
              <Instagram className="h-3.5 w-3.5 text-brand-red" />
              <span>{BUSINESS.instagramHandle}</span>
            </a>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <a
              href={BUSINESS.emailHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-slate-200"
            >
              <Mail className="h-3.5 w-3.5 text-brand-red" />
              {BUSINESS.email}
            </a>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-slate-200"
              >
                <Phone className="h-3.5 w-3.5 text-brand-red" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#0F172A]/95">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            aria-label="New Aid Safety Solution Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-surface-muted text-royal dark:bg-slate-800 dark:text-blue-400"
                      : "text-ink hover:bg-surface-muted hover:text-royal dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-4 -bottom-[1.35rem] h-0.5 bg-brand-red"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-xl bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-red-dark hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <ThemeToggle />
            <a
              href={BUSINESS.phones[0].href}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition-colors hover:bg-surface-muted dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              aria-label={`Call ${BUSINESS.phones[0].display}`}
            >
              <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition-colors hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-royal dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
