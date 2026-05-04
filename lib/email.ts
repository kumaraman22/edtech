type BookingMailInput = {
  to: string;
  parentName?: string;
  studentName?: string;
  subject?: string;
  grade?: string;
};

async function readEmailError(response: Response) {
  try {
    return await response.text();
  } catch {
    return "No error body returned.";
  }
}

export async function sendBookingEmail(input: BookingMailInput) {
  if (!process.env.RESEND_API_KEY || !process.env.BOOKING_EMAIL_FROM) {
    return { skipped: true };
  }

  const name = input.parentName || input.studentName || "there";
  const subject = input.subject || "Free Trial";
  const grade = input.grade ? ` for ${input.grade}` : "";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.BOOKING_EMAIL_FROM,
      to: input.to,
      subject: "Your Udaan trial booking is received",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0b1c30;">
          <h2>Your Udaan booking is received</h2>
          <p>Hi ${name},</p>
          <p>Thank you for booking a ${subject}${grade} trial with Udaan.</p>
          <p>Our team will contact you shortly with the next steps.</p>
          <p style="margin-top: 24px;">Warmly,<br/>Team Udaan</p>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const errorBody = await readEmailError(response);
    throw new Error(`Customer booking email failed with ${response.status}: ${errorBody}`);
  }

  return { skipped: false };
}

export async function sendBookingAdminEmail(input: BookingMailInput) {
  if (!process.env.RESEND_API_KEY || !process.env.BOOKING_EMAIL_FROM || !process.env.BOOKING_NOTIFY_EMAIL) {
    return { skipped: true };
  }

  const student = input.studentName || "Not added yet";
  const parent = input.parentName || "Not provided";
  const subject = input.subject || "Free Trial";
  const grade = input.grade || "Not provided";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.BOOKING_EMAIL_FROM,
      to: process.env.BOOKING_NOTIFY_EMAIL,
      subject: "New Udaan trial booking",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0b1c30;">
          <h2>New Udaan booking</h2>
          <p><strong>Parent:</strong> ${parent}</p>
          <p><strong>Student:</strong> ${student}</p>
          <p><strong>Email:</strong> ${input.to}</p>
          <p><strong>Grade:</strong> ${grade}</p>
          <p><strong>Subject/Course:</strong> ${subject}</p>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const errorBody = await readEmailError(response);
    throw new Error(`Admin booking email failed with ${response.status}: ${errorBody}`);
  }

  return { skipped: false };
}
