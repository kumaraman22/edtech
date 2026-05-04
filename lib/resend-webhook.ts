import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { Resend, type WebhookEventPayload } from "resend";
import { saveInboundEmailEvent } from "@/lib/email-events";

function getVerifiedEvent(request: NextRequest, payload: string): WebhookEventPayload {
  if (!process.env.RESEND_WEBHOOK_SECRET) {
    throw new Error("RESEND_WEBHOOK_SECRET is not configured.");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  return resend.webhooks.verify({
    payload,
    headers: {
      id: request.headers.get("svix-id") || "",
      timestamp: request.headers.get("svix-timestamp") || "",
      signature: request.headers.get("svix-signature") || "",
    },
    webhookSecret: process.env.RESEND_WEBHOOK_SECRET,
  });
}

export async function handleResendWebhook(request: NextRequest) {
  const payload = await request.text();

  let event: WebhookEventPayload;
  try {
    event = getVerifiedEvent(request, payload);
  } catch {
    return NextResponse.json({ message: "Invalid webhook signature." }, { status: 400 });
  }

  if (event.type !== "email.received") {
    return NextResponse.json({ received: true, ignored: true });
  }

  const svixId = request.headers.get("svix-id") || event.data.email_id;
  let html: string | null = null;
  let text: string | null = null;
  let headers: Record<string, string> | null = null;

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data } = await resend.emails.receiving.get(event.data.email_id);
    html = data?.html ?? null;
    text = data?.text ?? null;
    headers = data?.headers ?? null;
  }

  await saveInboundEmailEvent({
    svixId,
    type: event.type,
    emailId: event.data.email_id,
    fromEmail: event.data.from,
    toEmails: event.data.to,
    ccEmails: event.data.cc,
    bccEmails: event.data.bcc,
    subject: event.data.subject,
    messageId: event.data.message_id,
    eventCreatedAt: event.created_at,
    emailCreatedAt: event.data.created_at,
    attachments: event.data.attachments,
    html,
    text,
    headers,
    rawEvent: event,
  });

  return NextResponse.json({
    received: true,
    emailId: event.data.email_id,
    attachments: event.data.attachments.length,
  });
}
