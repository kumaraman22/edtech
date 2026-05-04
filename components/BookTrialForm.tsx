"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Status = {
  type: "success" | "error";
  text: string;
};

export default function BookTrialForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      parentName: String(formData.get("parentName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      childGrade: String(formData.get("childGrade") || ""),
      subject: String(formData.get("subject") || ""),
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { bookingId?: string; message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to create booking.");
      }

      setStatus({ type: "success", text: data.message || "Booking successful." });
      setTimeout(() => {
        const params = new URLSearchParams({
          bookingId: data.bookingId || "",
          email: payload.email,
          grade: payload.childGrade,
          subject: payload.subject,
        });
        router.push(`/booking-confirmation?${params.toString()}`);
      }, 900);
    } catch (error) {
      setStatus({
        type: "error",
        text: error instanceof Error ? error.message : "Unable to create booking.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {status ? (
        <div
          className={`rounded-2xl border px-5 py-4 font-body-md text-sm font-semibold ${
            status.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
          role="status"
        >
          {status.text}
        </div>
      ) : null}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant ml-1">PARENT&apos;S NAME</label>
          <input name="parentName" className="w-full h-12 px-4 rounded-lg border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-lowest font-body-md border" placeholder="John Doe" type="text" required />
        </div>
        <div className="space-y-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant ml-1">EMAIL ADDRESS</label>
          <input name="email" className="w-full h-12 px-4 rounded-lg border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-lowest font-body-md border" placeholder="john@example.com" type="email" required />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant ml-1">PHONE NUMBER</label>
          <input name="phone" className="w-full h-12 px-4 rounded-lg border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-lowest font-body-md border" placeholder="+1 (555) 000-0000" type="tel" required />
        </div>
        <div className="space-y-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant ml-1">CHILD&apos;S GRADE</label>
          <select name="childGrade" className="w-full h-12 px-4 rounded-lg border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-lowest font-body-md border" required>
            <option>Grade 1 - 3</option>
            <option>Grade 4 - 6</option>
            <option>Grade 7 - 9</option>
            <option>Grade 10+</option>
          </select>
        </div>
      </div>
      <div className="space-y-4">
        <label className="font-label-caps text-label-caps text-on-surface-variant ml-1">PREFERRED SUBJECT</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <label className="cursor-pointer">
            <input defaultChecked className="peer hidden" name="subject" type="radio" value="Math" />
            <div className="p-4 border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed-variant transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined mb-1">calculate</span>
              <span className="text-body-md font-semibold">Math</span>
            </div>
          </label>
          <label className="cursor-pointer">
            <input className="peer hidden" name="subject" type="radio" value="Coding" />
            <div className="p-4 border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed-variant transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined mb-1">code</span>
              <span className="text-body-md font-semibold">Coding</span>
            </div>
          </label>
          <label className="cursor-pointer">
            <input className="peer hidden" name="subject" type="radio" value="English" />
            <div className="p-4 border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed-variant transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined mb-1">auto_stories</span>
              <span className="text-body-md font-semibold">English</span>
            </div>
          </label>
          <label className="cursor-pointer">
            <input className="peer hidden" name="subject" type="radio" value="Science" />
            <div className="p-4 border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed-variant transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined mb-1">biotech</span>
              <span className="text-body-md font-semibold">Science</span>
            </div>
          </label>
        </div>
      </div>
      <button disabled={pending} className="w-full bg-primary-container text-on-primary-fixed-variant font-h3 text-h3 py-4 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.01] transition-all duration-300 mt-6 squishy-button disabled:cursor-not-allowed disabled:opacity-70" type="submit">
        {pending ? "Booking..." : "Book Now"}
      </button>
      <p className="text-center text-secondary text-sm">By clicking, you agree to our Terms of Service.</p>
    </form>
  );
}
