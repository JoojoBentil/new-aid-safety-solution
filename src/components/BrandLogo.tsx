import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      {/* Geometric Security Shield Emblem */}
      <div
        className={`relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl ${
          isLight
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-navy shadow-sm ring-1 ring-navy/10 dark:bg-slate-800 dark:ring-white/15"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 sm:h-7 sm:w-7"
        >
          <path
            d="M20 3L34 8.5V19.2C34 27.6 28.1 34.9 20 37.5C11.9 34.9 6 27.6 6 19.2V8.5L20 3Z"
            fill="#1646A0"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 6.8L30.5 11V19.2C30.5 25.5 26.1 31.1 20 33.4V6.8Z"
            fill="#102C65"
          />
          <circle cx="20" cy="19" r="5.5" fill="#FFFFFF" />
          <circle cx="20" cy="19" r="2.6" fill="#E51B2A" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? "text-sm sm:text-base" : "text-sm sm:text-lg"
          } ${
            isLight
              ? "text-white"
              : "text-navy dark:text-white"
          }`}
        >
          NEW AID{" "}
          <span
            className={
              isLight
                ? "text-white/95"
                : "text-royal dark:text-blue-400"
            }
          >
            SAFETY
          </span>
        </span>
        <span className="mt-0.5 text-[10px] font-bold tracking-[0.22em] text-brand-red uppercase">
          SOLUTION
        </span>
      </div>
    </div>
  );
}
