import { NextResponse } from "next/server";
import { confirmTrialBooking } from "@/lib/bookings";
import { sendBookingAdminEmail, sendBookingEmail } from "@/lib/email";

export function GET() {
  return NextResponse.json({
    ok: true,
    route: "/api/bookings/confirm",
    method: "POST",
    message: "Booking confirmation API is live. Submit the confirmation form to confirm a booking.",
  });
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const bookingId = readString(body.bookingId);
    const studentName = readString(body.studentName);
    const studentGrade = readString(body.studentGrade);
    const course = readString(body.course);
    const email = readString(body.email);

    if (!studentName || !studentGrade || !course) {
      return NextResponse.json({ message: "Please add student details before confirming." }, { status: 400 });
    }

    const booking = await confirmTrialBooking({
      bookingId: bookingId || undefined,
      studentName,
      studentGrade,
      course,
      email: email || undefined,
    });

    let emailSent = false;
    if (email) {
      try {
        const result = await sendBookingEmail({
          to: email,
          studentName,
          subject: course,
          grade: studentGrade,
        });
        emailSent = !result.skipped;
        await sendBookingAdminEmail({
          to: email,
          studentName,
          subject: course,
          grade: studentGrade,
        });
      } catch (error) {
        console.error("Booking confirmation email failed", error);
        emailSent = false;
      }
    }

    return NextResponse.json({
      bookingId: booking.id,
      emailSent,
      message: "Booking confirmed successfully.",
    });
  } catch {
    return NextResponse.json({ message: "Unable to confirm booking right now." }, { status: 500 });
  }
}
