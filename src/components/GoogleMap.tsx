import React from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface GoogleMapProps {
  title?: string;
  className?: string;
}

export function GoogleMap({
  title = "Visit Our Office",
  className = "",
}: GoogleMapProps) {
  const hasVerifiedAddress = Boolean(BUSINESS.address && BUSINESS.mapsEmbedUrl);

  if (!hasVerifiedAddress) {
    return (
      <div
        className={`rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#111C33] ${className}`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-royal dark:bg-slate-800 dark:text-blue-400">
          <MapPin className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-lg font-bold text-navy dark:text-white">
          Office Location Map
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
          Verified office location details can be configured in{" "}
          <code>src/lib/constants.ts</code> to enable the interactive map.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111C33] ${className}`}
    >
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
          <div>
            <h2 className="font-display text-lg font-bold text-navy dark:text-white">
              {title}
            </h2>
            <p className="text-sm text-ink-muted dark:text-slate-300">
              {BUSINESS.address}
            </p>
          </div>
        </div>
        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal dark:bg-royal dark:hover:bg-blue-600"
        >
          Get Directions
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="aspect-[16/9] max-h-[380px] w-full bg-slate-100 dark:bg-slate-900">
        <iframe
          title={`${BUSINESS.shortName} — ${BUSINESS.address}`}
          src={BUSINESS.mapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
