import React from "react";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface ClickToCallProps {
  variant?: "inline-light" | "inline-dark" | "cards" | "stacked-dark";
  className?: string;
}

export function ClickToCall({
  variant = "inline-light",
  className = "",
}: ClickToCallProps) {
  if (variant === "cards") {
    return (
      <div className={`space-y-3.5 ${className}`}>
        {BUSINESS.phones.map((phone) => (
          <a
            key={phone.display}
            href={phone.href}
            aria-label={`Call ${phone.label}: ${phone.display}`}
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
      </div>
    );
  }

  if (variant === "stacked-dark") {
    return (
      <div className={`space-y-2.5 ${className}`}>
        {BUSINESS.phones.map((phone) => (
          <a
            key={phone.display}
            href={phone.href}
            aria-label={`Call ${phone.display}`}
            className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-red" />
            <span>{phone.display}</span>
          </a>
        ))}
      </div>
    );
  }

  if (variant === "inline-dark") {
    return (
      <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
        {BUSINESS.phones.map((phone) => (
          <a
            key={phone.display}
            href={phone.href}
            aria-label={`Call ${phone.display}`}
            className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-royal dark:text-white dark:hover:text-blue-400"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-red" />
            <span>{phone.display}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {BUSINESS.phones.map((phone) => (
        <a
          key={phone.display}
          href={phone.href}
          aria-label={`Call ${phone.display}`}
          className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-slate-200 hover:underline"
        >
          <Phone className="h-4 w-4 shrink-0 text-brand-red" />
          <span>{phone.display}</span>
        </a>
      ))}
    </div>
  );
}
