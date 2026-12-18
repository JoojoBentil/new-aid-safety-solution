"use client";

import React, { useState } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Phone,
} from "lucide-react";
import { BUSINESS, SERVICE_SELECT_OPTIONS } from "@/lib/constants";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./FloatingWhatsApp";

interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  subject?: string;
  message?: string;
}

type SubmissionResult =
  | { status: "idle" }
  | { status: "delivered"; message: string }
  | { status: "whatsapp_fallback"; message: string; whatsappUrl: string }
  | { status: "error"; message: string };

const INITIAL_DATA: ContactFormData = {
  fullName: "",
  phone: "",
  email: "",
  service: SERVICE_SELECT_OPTIONS[0],
  subject: "",
  message: "",
};

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-ink transition-colors placeholder:text-slate-400 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult>({ status: "idle" });

  const validate = (data: ContactFormData): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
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
    if (!data.service.trim()) {
      nextErrors.service = "Please select a service.";
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a short subject for your enquiry.";
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        "Please provide a brief message (at least 10 characters).";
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
    if (errors[name as keyof FormErrors]) {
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

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setResult({
          status: "error",
          message:
            payload.message ||
            "Unable to validate your enquiry. Please check the fields and try again.",
        });
        return;
      }

      if (payload.delivered) {
        setResult({
          status: "delivered",
          message:
            payload.message ||
            "Your enquiry has been received by New Aid Safety Solution. Our team will follow up shortly.",
        });
        setFormData(INITIAL_DATA);
      } else {
        const whatsappUrl = buildContactWhatsAppUrl(formData);
        setResult({
          status: "whatsapp_fallback",
          message:
            payload.message ||
            "Your enquiry details have been validated. Automated email delivery is not configured yet — send your pre-filled enquiry directly via WhatsApp or call us now so our team receives it immediately.",
          whatsappUrl,
        });
      }
    } catch {
      setResult({
        status: "error",
        message:
          "A network error occurred while submitting the form. Please try again or contact us directly via WhatsApp or phone.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111C33]"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
          Send a Service Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted dark:text-slate-300">
          Fill in your details below and let us know how we can help secure your
          property.
        </p>
      </div>

      {/* Status Messages */}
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
                Ready to Send — Complete via WhatsApp or Phone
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
                  Send Enquiry on WhatsApp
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

      {/* Fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={formData.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "contact-fullName-err" : undefined}
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
          {errors.fullName && (
            <p id="contact-fullName-err" className="mt-1.5 text-xs font-medium text-brand-red">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Phone Number <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-err" : undefined}
            placeholder="e.g. 0242559556"
            className={INPUT_CLASS}
          />
          {errors.phone && (
            <p id="contact-phone-err" className="mt-1.5 text-xs font-medium text-brand-red">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Email Address{" "}
            <span className="font-normal text-ink-muted dark:text-slate-400">
              (Optional)
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-err" : undefined}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p id="contact-email-err" className="mt-1.5 text-xs font-medium text-brand-red">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-semibold text-navy dark:text-slate-200"
          >
            Service Required <span className="text-brand-red">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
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

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-navy dark:text-slate-200"
        >
          Subject <span className="text-brand-red">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={formData.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-err" : undefined}
          placeholder="e.g. CCTV installation enquiry for my residence"
          className={INPUT_CLASS}
        />
        {errors.subject && (
          <p id="contact-subject-err" className="mt-1.5 text-xs font-medium text-brand-red">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-navy dark:text-slate-200"
        >
          Message <span className="text-brand-red">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-err" : undefined}
          placeholder="Tell us about your property, location, and security requirements..."
          className={INPUT_CLASS}
        />
        {errors.message && (
          <p id="contact-message-err" className="mt-1.5 text-xs font-medium text-brand-red">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-dark disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
