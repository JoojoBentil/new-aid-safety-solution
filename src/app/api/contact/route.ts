import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  subject?: string;
  location?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const errors: Record<string, string> = {};
  const fullName = body.fullName?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const subject = (body.subject ?? body.location ?? "").trim();
  const message = body.message?.trim() ?? "";

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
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
  if (subject.length < 3) {
    errors.subject = "Please enter a short subject for your enquiry.";
  }
  if (message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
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
          type: "contact_enquiry",
          submittedAt: new Date().toISOString(),
          fullName,
          phone,
          email: email || null,
          service,
          subject,
          message,
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            message:
              "We could not forward your enquiry to our inbox right now. Please contact us via WhatsApp or telephone.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Thank you! Your enquiry has been delivered to New Aid Safety Solution.",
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

  // Honest fallback: never pretend delivery succeeded when no backend integration is configured.
  return NextResponse.json({
    ok: true,
    delivered: false,
    mode: "whatsapp_fallback",
    message:
      "Your enquiry details are valid, but automated email delivery is not yet configured on this server. Click below to send your pre-filled enquiry directly via WhatsApp or call us immediately.",
  });
}
