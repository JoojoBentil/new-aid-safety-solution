import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/lib/constants";
import { WhatsAppServiceButton } from "./WhatsAppServiceButton";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl dark:border-slate-800 dark:bg-[#111C33] dark:hover:border-blue-500/40">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-dark/50 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="font-display text-lg font-bold tracking-tight text-navy uppercase dark:text-white">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base dark:text-slate-300">
          {service.cardDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <Link
            href={`/services#${service.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-royal transition-colors hover:text-brand-red dark:text-blue-400 dark:hover:text-brand-red"
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <WhatsAppServiceButton
            service={service.title}
            label="WhatsApp"
            variant="subtle"
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}
