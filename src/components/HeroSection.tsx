import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-security.jpg"
          alt="Modern commercial building secured with high-definition CCTV surveillance technology"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Clean corporate dark navy overlay for high-contrast typography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/60"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase backdrop-blur-xs">
            <ShieldCheck className="h-4 w-4 text-brand-red" />
            <span>{BUSINESS.name}</span>
          </div>

          <h1 className="animate-fade-in-up mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            YOUR SAFETY, OUR PRIORITY
          </h1>

          <p className="animate-fade-in-up-delay-1 mt-4 font-display text-xl font-semibold text-slate-100 sm:text-2xl">
            Smart Security Solutions for Homes and Businesses.
          </p>

          <p className="animate-fade-in-up-delay-1 mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Protect what matters most with reliable CCTV surveillance, electric
            fencing, and automated gate solutions from New Aid Safety Solution.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-red/25 transition-all hover:bg-brand-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 focus-visible:ring-offset-navy-dark"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-xs transition-all hover:bg-white hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-dark"
            >
              Request a Free Quote
            </Link>
          </div>

          {/* Direct Contact Bar */}
          <div className="animate-fade-in-up-delay-2 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-slate-200">
            <span className="font-medium text-slate-300">
              Speak directly with our team:
            </span>
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-slate-200"
              >
                <Phone className="h-4 w-4 text-brand-red" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
