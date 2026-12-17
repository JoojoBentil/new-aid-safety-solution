"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ArrowRight,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/lib/constants";

interface ProjectGalleryProps {
  showFilters?: boolean;
  limit?: number;
  showViewAllLink?: boolean;
}

export function ProjectGallery({
  showFilters = true,
  limit,
  showViewAllLink = false,
}: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const displayedProjects = limit
    ? filteredProjects.slice(0, limit)
    : filteredProjects;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + displayedProjects.length) % displayedProjects.length
    );
  }, [displayedProjects.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % displayedProjects.length
    );
  }, [displayedProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const activeProject =
    lightboxIndex !== null ? displayedProjects[lightboxIndex] : null;

  return (
    <div>
      {/* Mobile-friendly horizontally scrollable / centered Category Filter Tabs */}
      {showFilters && (
        <div
          className="no-scrollbar -mx-4 mb-8 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 sm:px-5 sm:text-sm dark:focus-visible:ring-offset-slate-900 ${
                  isSelected
                    ? "bg-navy text-white shadow-sm dark:bg-royal"
                    : "border border-slate-200 bg-white text-ink hover:border-royal/40 hover:text-royal dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-ink-muted dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {displayedProjects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-lg dark:border-slate-800 dark:bg-[#111C33] dark:hover:border-blue-500/40"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-royal dark:bg-slate-900"
              aria-label={`Inspect ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-dark/0 transition-colors duration-300 group-hover:bg-navy-dark/35" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                  {project.category}
                </span>
              </div>
              <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100 dark:bg-slate-900/90 dark:text-white">
                <ZoomIn className="h-5 w-5" />
              </div>
            </button>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-muted dark:text-slate-400">
                <span>{project.propertyType} Application</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold text-navy sm:text-lg dark:text-white">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {showViewAllLink && (
        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-royal sm:w-auto dark:bg-royal dark:hover:bg-blue-600"
          >
            Explore Full Project Gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Touch-Friendly Responsive Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:border dark:border-slate-700 dark:bg-[#0F172A]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-dark/80 text-white transition-colors hover:bg-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:top-4 sm:right-4"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image Container with touch swipe */}
            <div
              className="relative aspect-[4/3] max-h-[55vh] w-full shrink-0 bg-navy-dark sm:aspect-[16/10] sm:max-h-[65vh]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              {displayedProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute top-1/2 left-2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-dark/75 text-white transition-colors hover:bg-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-3 sm:h-11 sm:w-11"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute top-1/2 right-2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-dark/75 text-white transition-colors hover:bg-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-3 sm:h-11 sm:w-11"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Bar */}
            <div className="flex flex-col justify-between gap-4 overflow-y-auto p-4 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-royal/10 px-3 py-0.5 text-xs font-bold text-royal dark:bg-blue-500/20 dark:text-blue-300">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-medium text-ink-muted dark:text-slate-400">
                    {activeProject.propertyType}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {(lightboxIndex ?? 0) + 1} / {displayedProjects.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-navy sm:text-xl dark:text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted dark:text-slate-300">
                  {activeProject.description}
                </p>
              </div>
              <Link
                href="/quote"
                onClick={closeLightbox}
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark sm:w-auto"
              >
                Request Similar Setup
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
