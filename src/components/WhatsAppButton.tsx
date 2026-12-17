"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const pathname = usePathname();

  const defaultMessage =
    pathname === "/services"
      ? "Hello New Aid Safety Solution, I am browsing your security services and would like to request a quotation."
      : pathname === "/quote"
        ? "Hello New Aid Safety Solution, I would like to request a quotation for a security installation."
        : getServiceWhatsAppMessage();

  const href = buildWhatsAppUrl(defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with New Aid Safety Solution on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
