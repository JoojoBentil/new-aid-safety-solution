"use client";

import React, { useState } from "react";
import {
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Phone,
  SlidersHorizontal,
} from "lucide-react";
import {
  BUSINESS,
  PROPERTY_TYPE_OPTIONS,
  SERVICE_SELECT_OPTIONS,
} from "@/lib/constants";
import { buildQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./FloatingWhatsApp";

interface QuoteFormProps {
  initialService?: string;
}

interface QuoteFormData {
  customerName: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  location: string;
  preferredDate: string;
  description: string;
  // CCTV conditional fields
  cctvCameraCount: string;
  cctvPlacement: string;
  cctvRemoteMonitoring: string;
  // Electric Fence conditional fields
  fencePerimeterSize: string;
  fenceWallStatus: string;
  fenceInstallType: string;
  // Automated Gate conditional fields
  gateType: string;
  gateStatus: string;
  gateAutomationNeeds: string;
}

interface QuoteErrors {
  customerName?: string;
  phone?: string;
  email?: string;
  service?: string;
  propertyType?: string;
  location?: string;
  description?: string;
}

type SubmissionResult =
  | { status: "idle" }
  | { status: "delivered"; message: string }
  | { status: "whatsapp_fallback"; message: string; whatsappUrl: string }
  | { status: "error"; message: string };

function resolveInitialService(param?: string): string {
  if (!param) return SERVICE_SELECT_OPTIONS[0];
  const lower = param.toLowerCase();
  if (lower.includes("cctv")) return "CCTV Camera Installation";
  if (lower.includes("fence")) return "Electric Fence Installation";
  if (lower.includes("gate")) return "Automated Gate Installation";
  const exact = SERVICE_SELECT_OPTIONS.find((s) => s.toLowerCase() === lower);
  return exact ?? SERVICE_SELECT_OPTIONS[0];
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20";

export function QuoteForm({ initialService }: QuoteFormProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    customerName: "",
    phone: "",
    email: "",
    service: resolveInitialService(initialService),
    propertyType: PROPERTY_TYPE_OPTIONS[0],
    location: "",
    preferredDate: "",
    description: "",
    cctvCameraCount: "4 Cameras",
    cctvPlacement: "Both Indoor & Outdoor",
    cctvRemoteMonitoring: "Yes — Mobile Phone Viewing",
    fencePerimeterSize: "",
    fenceWallStatus: "Existing Perimeter Wall",
    fenceInstallType: "New Installation",
    gateType: "Sliding Gate",
    gateStatus: "Existing Gate to Automate",
    gateAutomationNeeds: "Motor & Remote Controls",
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult>({ status: "idle" });

  const isCCTV = formData.service.toLowerCase().includes("cctv");
  const isFence = formData.service.toLowerCase().includes("fence");
  const isGate = formData.service.toLowerCase().includes("gate");

  const getActiveServiceDetails = (
    data: QuoteFormData
  ): Record<string, string | undefined> => {
    if (data.service.toLowerCase().includes("cctv")) {
      return {
        "Number of Cameras": data.cctvCameraCount,
        "Installation Placement": data.cctvPlacement,
        "Remote Monitoring": data.cctvRemoteMonitoring,
      };
    }
    if (data.service.toLowerCase().includes("fence")) {
      return {
        "Approximate Perimeter Size": data.fencePerimeterSize || "To be assessed",
        "Wall Status": data.fenceWallStatus,
        "Installation Type": data.fenceInstallType,
      };
    }
    if (data.service.toLowerCase().includes("gate")) {
      return {
        "Gate Type": data.gateType,
        "Gate Status": data.gateStatus,
        "Automation Requirements": data.gateAutomationNeeds,
      };
    }
    return {};
  };

  // Live 3-step completion indicator
  const step1Done =
    formData.customerName.trim().length >= 2 &&
    formData.phone.replace(/\D/g, "").length >= 8;
  const step2Done =
    Boolean(formData.service) && formData.location.trim().length >= 2;
  const step3Done = formData.description.trim().length >= 10;

  const progressSteps = [
    { number: 1, label: "Your Details", done: step1Done },
    { number: 2, label: "Service & Site", done: step2Done },
    { number: 3, label: "Project Scope", done: step3Done },
  ];

  const validate = (data: QuoteFormData): QuoteErrors => {
    const nextErrors: QuoteErrors = {};
    if (!data.customerName.trim() || data.customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name.";
    }
    const digitsOnly = data.phone.replace(/\D/g, "");
    if (!data.phone.trim() || digitsOnly.length < 8) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (
      data.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address or leave it blank.";
    }
    if (!data.location.trim() || data.location.trim().length < 2) {
      nextErrors.location = "Please enter your property location.";
    }
    if (!data.description.trim() || data.description.trim().length < 10) {
      nextErrors.description =
        "Please describe your project (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof QuoteErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult({ status: "idle" });

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceDetails = getActiveServiceDetails(formData);
    setSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.customerName,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          propertyType: formData.propertyType,
          location: formData.location,
          preferredDate: formData.preferredDate,
          description: formData.description,
          serviceDetails,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        errors?: QuoteErrors;
      };

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setResult({
          status: "error",
          message:
            payload.message ||
            "Please review your quote request details and try again.",
        });
        return;
      }

      if (payload.delivered) {
        setResult({
          status: "delivered",
          message:
            payload.message ||
            "Your quotation request has been received. Our team will review your project details and contact you.",
        });
        setFormData((prev) => ({
          ...prev,
          customerName: "",
          phone: "",
          email: "",
          location: "",
          preferredDate: "",
          description: "",
        }));
      } else {
        const whatsappUrl = buildQuoteWhatsAppUrl({
          customerName: formData.customerName,
          phone: formData.phone,
          email: formData.email || undefined,
          service: formData.service,
          propertyType: formData.propertyType,
          location: formData.location,
          preferredDate: formData.preferredDate || undefined,
          description: formData.description,
          serviceDetails,
        });
        setResult({
          status: "whatsapp_fallback",
          message:
            payload.message ||
            "Your quotation request has been validated. Automated email delivery is not configured yet — send your pre-filled quote request directly via WhatsApp or call us now for immediate assistance.",
          whatsappUrl,
        });
      }
    } catch {
      setResult({
        status: "error",
        message:
          "A network error occurred. Please try again or reach us directly on WhatsApp or by telephone.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111C33]"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
          Project &amp; Quotation Details
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
          Provide your property details below so New Aid Safety Solution can
          prepare an appropriate recommendation and quotation.
        </p>
      </div>

      {/* Form Progress Indicator */}
      <ol
        className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-surface-muted p-3 dark:border-slate-800 dark:bg-slate-900/70"
        aria-label="Quote form progress"
      >
        {progressSteps.map((step) => (
          <li
            key={step.number}
            className="flex items-center gap-2 text-xs font-semibold"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                step.done
                  ? "bg-emerald-600 text-white"
                  : "bg-navy text-white dark:bg-royal"
              }`}
            >
              {step.done ? "✓" : step.number}
            </span>
            <span className="truncate text-navy dark:text-slate-200">
              {step.label}
            </span>
          </li>
        ))}
      </ol>

      {/* Submission Result */}
      {result.status === "delivered" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p>{result.message}</p>
        </div>
      )}

      {result.status === "whatsapp_fallback" && (
        <div
          role="status"
          className="rounded-xl border border-royal/25 bg-surface-muted p-5 text-sm text-ink dark:border-blue-500/30 dark:bg-slate-900/80 dark:text-slate-200"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-royal dark:text-blue-400" />
            <div>
              <p className="font-semibold text-navy dark:text-white">
                Quote Details Ready — Send via WhatsApp or Call
              </p>
              <p className="mt-1 leading-relaxed text-ink-muted dark:text-slate-300">
                {result.message}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send Quote Request on WhatsApp
                </a>
                <a
                  href={BUSINESS.phones[0].href}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  Call {BUSINESS.phones[0].display}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {result.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
          <p>{result.message}</p>
        </div>
      )}

      {/* Step 1: Customer Info */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-customerName"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-customerName"
            name="customerName"
            type="text"
            autoComplete="name"
            required
            value={formData.customerName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={
              errors.customerName ? "quote-customerName-err" : undefined
            }
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
          {errors.customerName && (
            <p
              id="quote-customerName-err"
              className="mt-1.5 text-xs font-medium text-brand-red"
            >
              {errors.customerName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Phone Number <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-err" : undefined}
            placeholder="e.g. 0242559556"
            className={INPUT_CLASS}
          />
          {errors.phone && (
            <p
              id="quote-phone-err"
              className="mt-1.5 text-xs font-medium text-brand-red"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Email & Service */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-email"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Email Address{" "}
            <span className="font-normal text-ink-muted dark:text-slate-400">
              (Optional)
            </span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-err" : undefined}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p
              id="quote-email-err"
              className="mt-1.5 text-xs font-medium text-brand-red"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-service"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Service Required <span className="text-brand-red">*</span>
          </label>
          <select
            id="quote-service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className={INPUT_CLASS}
          >
            {SERVICE_SELECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Conditional Service-Specific Fields */}
      {(isCCTV || isFence || isGate) && (
        <div className="rounded-xl border border-royal/20 bg-surface-muted/80 p-4 sm:p-5 dark:border-blue-500/25 dark:bg-slate-900/60">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-royal uppercase dark:text-blue-300">
            <SlidersHorizontal className="h-4 w-4" />
            <span>{formData.service} Specifications</span>
          </div>

          {isCCTV && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="quote-cctvCameraCount"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Number of Cameras
                </label>
                <select
                  id="quote-cctvCameraCount"
                  name="cctvCameraCount"
                  value={formData.cctvCameraCount}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="2 Cameras">2 Cameras</option>
                  <option value="4 Cameras">4 Cameras</option>
                  <option value="6–8 Cameras">6–8 Cameras</option>
                  <option value="10+ Cameras">10+ Cameras</option>
                  <option value="Not Sure — Need Advice">
                    Not Sure — Need Advice
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quote-cctvPlacement"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Indoor or Outdoor
                </label>
                <select
                  id="quote-cctvPlacement"
                  name="cctvPlacement"
                  value={formData.cctvPlacement}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="Indoor Only">Indoor Only</option>
                  <option value="Outdoor Only">Outdoor Only</option>
                  <option value="Both Indoor & Outdoor">
                    Both Indoor &amp; Outdoor
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quote-cctvRemoteMonitoring"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Remote Monitoring
                </label>
                <select
                  id="quote-cctvRemoteMonitoring"
                  name="cctvRemoteMonitoring"
                  value={formData.cctvRemoteMonitoring}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="Yes — Mobile Phone Viewing">
                    Yes — Mobile Phone Viewing
                  </option>
                  <option value="Local Monitor Only">Local Monitor Only</option>
                  <option value="Not Sure Yet">Not Sure Yet</option>
                </select>
              </div>
            </div>
          )}

          {isFence && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="quote-fencePerimeterSize"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Approximate Perimeter Size
                </label>
                <input
                  id="quote-fencePerimeterSize"
                  name="fencePerimeterSize"
                  type="text"
                  value={formData.fencePerimeterSize}
                  onChange={handleChange}
                  placeholder="e.g. 1 plot / 120 meters"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="quote-fenceWallStatus"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Wall Status
                </label>
                <select
                  id="quote-fenceWallStatus"
                  name="fenceWallStatus"
                  value={formData.fenceWallStatus}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="Existing Perimeter Wall">
                    Existing Perimeter Wall
                  </option>
                  <option value="New Wall / Free-Standing">
                    New Wall / Free-Standing
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quote-fenceInstallType"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Installation or Upgrade
                </label>
                <select
                  id="quote-fenceInstallType"
                  name="fenceInstallType"
                  value={formData.fenceInstallType}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="New Installation">New Installation</option>
                  <option value="Upgrade / Extension">
                    Upgrade / Extension
                  </option>
                  <option value="Maintenance / Repair">
                    Maintenance / Repair
                  </option>
                </select>
              </div>
            </div>
          )}

          {isGate && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="quote-gateType"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Gate Type
                </label>
                <select
                  id="quote-gateType"
                  name="gateType"
                  value={formData.gateType}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="Sliding Gate">Sliding Gate</option>
                  <option value="Swing Gate">Swing Gate</option>
                  <option value="Not Sure — Need Assessment">
                    Not Sure — Need Assessment
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quote-gateStatus"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Existing or New Gate
                </label>
                <select
                  id="quote-gateStatus"
                  name="gateStatus"
                  value={formData.gateStatus}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  <option value="Existing Gate to Automate">
                    Existing Gate to Automate
                  </option>
                  <option value="New Gate Installation">
                    New Gate Installation
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quote-gateAutomationNeeds"
                  className="block text-xs font-semibold text-navy dark:text-slate-200"
                >
                  Automation Requirements
                </label>
                <input
                  id="quote-gateAutomationNeeds"
                  name="gateAutomationNeeds"
                  type="text"
                  value={formData.gateAutomationNeeds}
                  onChange={handleChange}
                  placeholder="e.g. Motor, remotes, keypad"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Property Type, Location & Preferred Date */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="quote-propertyType"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Property Type <span className="text-brand-red">*</span>
          </label>
          <select
            id="quote-propertyType"
            name="propertyType"
            required
            value={formData.propertyType}
            onChange={handleChange}
            className={INPUT_CLASS}
          >
            {PROPERTY_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-location"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Property Location <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-location"
            name="location"
            type="text"
            required
            value={formData.location}
            onChange={handleChange}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "quote-location-err" : undefined}
            placeholder="Area / city (e.g. Amasaman, Accra)"
            className={INPUT_CLASS}
          />
          {errors.location && (
            <p
              id="quote-location-err"
              className="mt-1.5 text-xs font-medium text-brand-red"
            >
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-preferredDate"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Preferred Date{" "}
            <span className="font-normal text-ink-muted dark:text-slate-400">
              (Optional)
            </span>
          </label>
          <input
            id="quote-preferredDate"
            name="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={handleChange}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="quote-description"
          className="block text-sm font-semibold text-navy dark:text-slate-200"
        >
          Project Description <span className="text-brand-red">*</span>
        </label>
        <textarea
          id="quote-description"
          name="description"
          rows={4}
          required
          value={formData.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "quote-description-err" : undefined
          }
          placeholder="Share any additional details about your property layout, access points, or specific security goals..."
          className={INPUT_CLASS}
        />
        {errors.description && (
          <p
            id="quote-description-err"
            className="mt-1.5 text-xs font-medium text-brand-red"
          >
            {errors.description}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Processing Request...
            </>
          ) : (
            <>
              <FileText className="h-4 w-4" />
              Request Free Quote
            </>
          )}
        </button>

        <a
          href={buildQuoteWhatsAppUrl({
            customerName: formData.customerName || "Prospective Client",
            phone: formData.phone || "Not provided yet",
            email: formData.email || undefined,
            service: formData.service,
            propertyType: formData.propertyType,
            location: formData.location || "Not provided yet",
            preferredDate: formData.preferredDate || undefined,
            description:
              formData.description ||
              "I would like to discuss a quotation for my property.",
            serviceDetails: getActiveServiceDetails(formData),
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 sm:w-auto dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Request via WhatsApp
        </a>
      </div>
    </form>
  );
}
