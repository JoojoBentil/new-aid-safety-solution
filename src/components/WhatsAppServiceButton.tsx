import React from "react";
import { buildWhatsAppUrl, getServiceWhatsAppMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./FloatingWhatsApp";

interface WhatsAppServiceButtonProps {
  service?: string;
  customMessage?: string;
  label?: string;
  variant?: "solid" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WhatsAppServiceButton({
  service,
  customMessage,
  label = "WhatsApp Enquiry",
  variant = "subtle",
  size = "md",
  className = "",
}: WhatsAppServiceButtonProps) {
  const message = customMessage ?? getServiceWhatsAppMessage(service);
  const href = buildWhatsAppUrl(message);

  const variantClasses = {
    solid:
      "bg-[#25D366] text-white shadow-sm hover:bg-[#1EBE5D] focus-visible:ring-emerald-600",
    outline:
      "border border-white/30 bg-emerald-500/20 text-white backdrop-blur-xs hover:bg-[#25D366] hover:border-[#25D366] focus-visible:ring-white",
    subtle:
      "border border-emerald-600/25 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50 focus-visible:ring-emerald-600",
  }[variant];

  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs gap-1.5 rounded-lg",
    md: "px-5 py-3 text-sm gap-2 rounded-xl",
    lg: "px-6 py-4 text-base gap-2 rounded-xl",
  }[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}${service ? ` for ${service}` : ""}`}
      className={`inline-flex items-center justify-center font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantClasses} ${sizeClasses} ${className}`}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"} />
      <span>{label}</span>
    </a>
  );
}
