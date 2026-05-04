import { NextResponse } from "next/server";
import { createTrialBooking } from "@/lib/bookings";
import { sendBookingAdminEmail, sendBookingEmail } from "@/lib/email";

export function GET() {
  return NextResponse.json({
    ok: true,
    route: "/api/bookings",
    method: "POST",
    message: "Booking API is live. Submit the Book Now form to create a booking.",
  });
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const parentName = readString(body.parentName);
    const email = readString(body.email);
    const phone = readString(body.phone);
    const childGrade = readString(body.childGrade);
    const subject = readString(body.subject);

    if (!parentName || !email || !phone || !childGrade || !subject) {
      return NextResponse.json({ message: "Please fill all required fields." }, { status: 400 });
    }

    const booking = await createTrialBooking({
      parentName,
      email,
      phone,
      childGrade,
      subject,
    });

    let emailSent = false;
    try {
      const result = await sendBookingEmail({
        to: email,
        parentName,
        subject,
        grade: childGrade,
      });
      emailSent = !result.skipped;
      await sendBookingAdminEmail({
        to: email,
        parentName,
        subject,
        grade: childGrade,
      });
    } catch (error) {
      console.error("Booking email failed", error);
      emailSent = false;
    }

    return NextResponse.json({
      bookingId: booking.id,
      emailSent,
      message: "Booking successful. Our team will contact you shortly.",
    });
  } catch {
    return NextResponse.json({ message: "Unable to create booking right now." }, { status: 500 });
  }
}
