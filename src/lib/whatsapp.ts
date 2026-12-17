import { BUSINESS } from "./constants";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}

export function getServiceWhatsAppMessage(serviceLabel?: string): string {
  if (!serviceLabel || serviceLabel === "General Security Enquiry") {
    return "Hello New Aid Safety Solution, I am interested in your security installation services and would like to request more information.";
  }

  const normalized = serviceLabel.toLowerCase();
  if (normalized.includes("cctv")) {
    return "Hello New Aid Safety Solution, I am interested in your CCTV installation services. I would like to request a quotation.";
  }
  if (normalized.includes("fence")) {
    return "Hello New Aid Safety Solution, I am interested in your electric fence installation services. I would like to request a quotation.";
  }
  if (normalized.includes("gate")) {
    return "Hello New Aid Safety Solution, I am interested in your automated gate installation services. I would like to request a quotation.";
  }

  return `Hello New Aid Safety Solution, I am interested in ${serviceLabel}. I would like to request a quotation.`;
}

export function buildContactWhatsAppUrl(params: {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  location: string;
  message: string;
}): string {
  const lines = [
    "Hello New Aid Safety Solution,",
    "I would like to make a service enquiry:",
    `Name: ${params.fullName}`,
    `Phone: ${params.phone}`,
    params.email ? `Email: ${params.email}` : null,
    `Service Required: ${params.service}`,
    `Property Location: ${params.location}`,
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
  description: string;
}): string {
  const lines = [
    "Hello New Aid Safety Solution,",
    "I would like to request a quotation:",
    `Name: ${params.customerName}`,
    `Phone: ${params.phone}`,
    params.email ? `Email: ${params.email}` : null,
    `Service: ${params.service}`,
    `Property Type: ${params.propertyType}`,
    `Location: ${params.location}`,
    `Project Description: ${params.description}`,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join("\n"));
}
