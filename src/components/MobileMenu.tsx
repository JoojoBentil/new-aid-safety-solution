"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X, ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappHref = buildWhatsAppUrl(getServiceWhatsAppMessage());

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-dark/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl dark:bg-[#0F172A]">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <Link href="/" onClick={onClose} aria-label="New Aid Safety Solution Home">
            <BrandLogo compact />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-royal dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Close navigation menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-5" aria-label="Mobile primary">
          <ul className="space-y-1.5">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-navy text-white dark:bg-royal"
                        : "text-ink hover:bg-surface-muted hover:text-royal dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className={`h-4 w-4 ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
            <Link
              href="/quote"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/20 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp ({BUSINESS.whatsappDisplay})
            </a>

            <ThemeToggle showLabel className="w-full justify-center py-3" />
          </div>

          <div className="mt-6 rounded-xl bg-surface-muted p-4 dark:bg-slate-800/70">
            <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase dark:text-slate-400">
              Call Us Directly
            </p>
            <div className="mt-2.5 space-y-2">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="flex items-center gap-2.5 text-sm font-semibold text-navy hover:text-royal dark:text-white dark:hover:text-blue-400"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
