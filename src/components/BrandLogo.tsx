import React from "react";
import Image from "next/image";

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
    <div
      className={`inline-flex items-center select-none rounded-xl transition-colors ${
        isLight
          ? "bg-white px-2.5 py-1.5 shadow-sm"
          : "dark:bg-white dark:px-2.5 dark:py-1 dark:shadow-sm"
      }`}
    >
      <Image
        src="/images/logo.jpeg"
        alt="New Aid Safety Solution"
        width={1600}
        height={556}
        priority
        className={`w-auto object-contain ${
          compact ? "h-9 sm:h-10" : "h-10 sm:h-12"
        }`}
      />
    </div>
  );
}
