"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

type Status = {
  type: "success" | "error";
  text: string;
};

const courses = [
  { name: "Math", icon: "calculate", color: "amber", selected: true },
  { name: "Python", icon: "terminal", color: "blue", selected: false },
  { name: "English", icon: "menu_book", color: "purple", selected: false },
  { name: "Science", icon: "biotech", color: "green", selected: false },
];

const colorClasses: Record<string, string> = {
  amber: "bg-amber-100 text-amber-600",
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  green: "bg-green-100 text-green-600",
};

export default function BookingConfirmationForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);
  const defaultCourse = searchParams.get("subject") || "Math";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      bookingId: searchParams.get("bookingId") || "",
      email: searchParams.get("email") || "",
      studentName: String(formData.get("studentName") || ""),
      studentGrade: String(formData.get("studentGrade") || ""),
      course: String(formData.get("course") || ""),
    };

    try {
      const response = await fetch("/api/bookings/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to confirm booking.");
      }

      setStatus({ type: "success", text: data.message || "Booking confirmed successfully." });
    } catch (error) {
      setStatus({
        type: "error",
        text: error instanceof Error ? error.message : "Unable to confirm booking.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form id="booking-confirmation-form" className="space-y-12" aria-busy={pending} onSubmit={handleSubmit}>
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
        <div className="space-y-1">
          <label className="font-label-caps text-on-surface-variant ml-2">Student Name</label>
          <input name="studentName" className="w-full h-14 px-6 rounded-2xl border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-low border" placeholder="Enter student name" type="text" required />
        </div>
        <div className="space-y-1">
          <label className="font-label-caps text-on-surface-variant ml-2">Grade</label>
          <select name="studentGrade" defaultValue={searchParams.get("grade") || ""} className="w-full h-14 px-6 rounded-2xl border-outline-variant focus:ring-primary focus:border-primary bg-surface-container-low border" required>
            <option value="">Select Grade</option>
            <option>Grade 1-3</option>
            <option>Grade 1 - 3</option>
            <option>Grade 4-6</option>
            <option>Grade 4 - 6</option>
            <option>Grade 7-9</option>
            <option>Grade 7 - 9</option>
            <option>Grade 10+</option>
          </select>
        </div>
      </div>
      <div className="space-y-6">
        <h4 className="font-h3 text-h3 text-on-surface">Select Courses</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {courses.map((course) => (
            <label key={course.name} className="cursor-pointer">
              <input
                className="peer hidden"
                defaultChecked={defaultCourse === course.name}
                name="course"
                type="radio"
                value={course.name}
              />
              <div className="bg-white rounded-[16px] border border-slate-100 p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-md transition-all peer-checked:border-2 peer-checked:border-primary peer-checked:shadow-md">
                <div className={`w-12 h-12 rounded-full ${colorClasses[course.color]} flex items-center justify-center mb-3`}>
                  <span className="material-symbols-outlined text-2xl">{course.icon}</span>
                </div>
                <span className="font-body-md font-semibold text-on-surface-variant peer-checked:font-h3">{course.name}</span>
              </div>
            </label>
          ))}
        </div>
      </div>
      <button className="flex items-center gap-2 text-primary font-bold hover:underline transition-all group" type="button">
        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">add_circle</span>
        Add another student
      </button>
    </form>
  );
}
