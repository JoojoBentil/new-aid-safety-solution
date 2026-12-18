import { NextResponse } from "next/server";

interface QuotePayload {
  customerName?: string;
  phone?: string;
  email?: string;
  service?: string;
  propertyType?: string;
  location?: string;
  preferredDate?: string;
  description?: string;
  serviceDetails?: Record<string, string | undefined>;
}

export async function POST(request: Request) {
  let body: QuotePayload;

  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const errors: Record<string, string> = {};
  const customerName = body.customerName?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const propertyType = body.propertyType?.trim() ?? "";
  const location = body.location?.trim() ?? "";
  const preferredDate = body.preferredDate?.trim() ?? "";
  const description = body.description?.trim() ?? "";
  const serviceDetails = body.serviceDetails ?? {};

  if (customerName.length < 2) {
    errors.customerName = "Please enter your full name.";
  }
  if (phone.replace(/\D/g, "").length < 8) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!service) {
    errors.service = "Please select a service.";
  }
  if (!propertyType) {
    errors.propertyType = "Please select a property type.";
  }
  if (location.length < 2) {
    errors.location = "Please enter the property location.";
  }
  if (description.length < 10) {
    errors.description =
      "Please provide a project description of at least 10 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quote_request",
          submittedAt: new Date().toISOString(),
          customerName,
          phone,
          email: email || null,
          service,
          propertyType,
          location,
          preferredDate: preferredDate || null,
          serviceDetails,
          description,
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            message:
              "We could not forward your quote request right now. Please send it via WhatsApp or call us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Thank you! Your quotation request has been delivered to New Aid Safety Solution.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          message:
            "Delivery service is temporarily unavailable. Please reach us via WhatsApp or telephone.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    mode: "whatsapp_fallback",
    message:
      "Your quotation details are valid, but automated email delivery is not yet configured on this server. Click below to send your pre-filled quote request directly via WhatsApp or call us immediately.",
  });
}
