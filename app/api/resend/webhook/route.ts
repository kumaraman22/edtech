import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { handleResendWebhook } from "@/lib/resend-webhook";

export function GET() {
  return NextResponse.json({
    ok: true,
    route: "/api/resend/webhook",
    method: "POST",
    message: "Resend webhook endpoint is live. Configure this URL in Resend for email events.",
  });
}

export const POST = async (request: NextRequest) => {
  return handleResendWebhook(request);
};
