import { BUSINESS } from "./constants";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello New Aid Safety Solution, I would like to enquire about your security installation services.";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}

export function getServiceWhatsAppMessage(serviceLabel?: string): string {
  if (!serviceLabel) {
    return DEFAULT_WHATSAPP_MESSAGE;
  }

  const normalized = serviceLabel.toLowerCase();
  if (normalized.includes("cctv")) {
    return "Hello New Aid Safety Solution, I am interested in CCTV camera installation. I would like to request a quotation.";
  }
  if (normalized.includes("fence")) {
    return "Hello New Aid Safety Solution, I am interested in electric fence installation. I would like to discuss my property requirements.";
  }
  if (normalized.includes("gate")) {
    return "Hello New Aid Safety Solution, I am interested in automated gate installation. Please provide more information and a quotation.";
  }
  if (normalized.includes("general")) {
    return DEFAULT_WHATSAPP_MESSAGE;
  }

  return `Hello New Aid Safety Solution, I am interested in ${serviceLabel}. I would like to request a quotation.`;
}

export function buildContactWhatsAppUrl(params: {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  subject: string;
  message: string;
}): string {
  const lines = [
    "Hello New Aid Safety Solution,",
    "I would like to make a service enquiry:",
    `Name: ${params.fullName}`,
    `Phone: ${params.phone}`,
    params.email ? `Email: ${params.email}` : null,
    `Service Required: ${params.service}`,
    `Subject: ${params.subject}`,
    `Message: ${params.message}`,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildQuoteWhatsAppUrl(params: {
  customerName: string;
  phone: string;
  email?: string;
  service: string;
  propertyType: string;
  location: string;
  preferredDate?: string;
  description: string;
  serviceDetails?: Record<string, string | undefined>;
}): string {
  const detailLines = params.serviceDetails
    ? Object.entries(params.serviceDetails)
        .filter(([, value]) => Boolean(value && value.trim()))
        .map(([label, value]) => `${label}: ${value}`)
    : [];

  const lines = [
    getServiceWhatsAppMessage(params.service),
    "",
    `Name: ${params.customerName}`,
    `Phone: ${params.phone}`,
    params.email ? `Email: ${params.email}` : null,
    `Service: ${params.service}`,
    `Property Type: ${params.propertyType}`,
    `Location: ${params.location}`,
    params.preferredDate
      ? `Preferred Installation Date: ${params.preferredDate}`
      : null,
    ...detailLines,
    `Project Description: ${params.description}`,
  ].filter((line) => line !== null);

  return buildWhatsAppUrl(lines.join("\n"));
}
