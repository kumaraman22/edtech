import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { label: "Dashboard", icon: "dashboard", href: "/student-zone/dashboard" },
  { label: "Workspace", icon: "code_blocks", href: "/student-zone/workspace" },
  { label: "Resources", icon: "library_books", href: "#" },
  { label: "Canvas", icon: "gesture", href: "#" },
  { label: "Sandbox", icon: "science", href: "#" },
  { label: "Profile", icon: "person", href: "#" },
];

const classes = [
  { time: "Tomorrow, 4:00 PM", title: "Intro to Variables", subtitle: "Python Basics" },
  { time: "Wed, Oct 25, 5:30 PM", title: "Servo Controls", subtitle: "Robotics 101" },
];

const challenges = [
  { icon: "bolt", title: "Speed Circuit", text: "Connect the virtual battery in under 30 seconds.", tag: "Quick Task" },
  { icon: "dashboard", title: "Code Pattern", text: "Find the missing logic block in the sequence.", tag: "Logic Fun" },
  { icon: "draw", title: "Design Lab", text: "Custom color your robot arm components.", tag: "Creative" },
];

const assignments = [
  { label: "Coding Fundamentals", title: "Looping Logic", progress: 40, tone: "bg-primary" },
  { label: "Robotics Lab", title: "Servo Calibration", progress: 75, tone: "bg-[#9a4f00]" },
  { label: "Circuit Design", title: "Parallel Paths", progress: 15, tone: "bg-[#627a00]" },
];

function LogoMark() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ffd21f,#815500)] font-h3 text-base font-black text-on-primary-fixed shadow-sm">
      U
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="group fixed inset-y-0 left-0 z-40 hidden w-[76px] border-r border-outline-variant/35 bg-surface-container-lowest/95 shadow-[10px_0_35px_rgba(129,85,0,0.05)] backdrop-blur transition-all duration-300 hover:w-64 lg:block">
      <div className="flex h-full flex-col px-4 py-6">
        <a className="flex h-12 items-center gap-4 overflow-hidden rounded-full" href="/student-zone/dashboard">
          <LogoMark />
          <span className="whitespace-nowrap font-h3 text-xl font-black text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Udaan
          </span>
        </a>

        <nav className="mt-14 flex flex-1 flex-col gap-4">
          {navItems.map((item, index) => (
            <a
              aria-label={item.label}
              className={`flex h-12 items-center gap-4 overflow-hidden rounded-full px-3 font-body-md text-sm font-semibold transition-all duration-200 ${
                index === 0
                  ? "bg-primary-fixed text-on-primary-fixed shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
              }`}
              href={item.href}
              key={item.label}
            >
              <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <a
          aria-label="Logout"
          className="flex h-12 items-center gap-4 overflow-hidden rounded-full px-3 font-body-md text-sm font-semibold text-on-surface-variant transition-all duration-200 hover:bg-error-container hover:text-on-error-container"
          href="/student-zone"
        >
          <span className="material-symbols-outlined text-[22px]">logout</span>
          <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Logout
          </span>
        </a>
      </div>
    </aside>
  );
}

function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h2 className="font-h3 text-2xl font-bold text-on-surface">{children}</h2>
      {action}
    </div>
  );
}

export default function StudentZoneDashboard() {
  return (
    <main className="student-zone-dashboard min-h-screen bg-[#f7f3f2] text-on-surface">
      <Sidebar />

      <div className="mx-auto w-full max-w-[1320px] px-5 pb-16 pt-8 lg:pl-36 lg:pr-10">
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <Link className="flex items-center gap-3" href="/">
            <LogoMark />
            <span className="font-h3 text-xl font-black text-primary">Udaan</span>
          </Link>
          <Link className="rounded-full bg-primary-fixed px-4 py-2 font-body-md text-sm font-semibold text-on-primary-fixed" href="/student-zone">
            Logout
          </Link>
        </div>

        <header className="mb-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="font-h1 text-5xl font-black tracking-normal text-[#242424] md:text-6xl">
                Hi Aarav
              </h1>
              <span className="material-symbols-outlined text-5xl text-primary-container">waving_hand</span>
            </div>
            <p className="mt-2 font-body-md text-lg text-secondary">Ready to build today?</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex h-11 items-center gap-2 rounded-full bg-secondary-fixed px-5 font-body-md text-sm font-semibold text-on-secondary-fixed-variant transition hover:bg-primary-fixed">
              <span className="material-symbols-outlined text-base">calendar_month</span>
              View Schedule
            </button>
            <button className="flex h-11 items-center gap-2 rounded-full bg-secondary-fixed px-5 font-body-md text-sm font-semibold text-on-secondary-fixed-variant transition hover:bg-primary-fixed">
              <span className="material-symbols-outlined text-base">settings</span>
              Class Options
            </button>
          </div>
        </header>

        <section className="grid gap-8 xl:grid-cols-[1fr_360px]">
          <div>
            <SectionTitle>Upcoming Classes</SectionTitle>
            <div className="grid gap-7 md:grid-cols-2">
              {classes.map((item) => (
                <article className="rounded-[32px] border border-outline-variant/60 bg-white p-8 shadow-sm" key={item.title}>
                  <span className="inline-flex rounded-full bg-[#f1eee4] px-4 py-1 font-label-caps text-[11px] uppercase tracking-[0.08em] text-primary">
                    {item.time}
                  </span>
                  <h3 className="mt-5 font-h3 text-2xl font-bold text-on-surface">{item.title}</h3>
                  <p className="mt-1 font-body-md text-secondary">{item.subtitle}</p>
                  <button className="mt-9 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary-container font-h3 text-base font-bold text-on-primary-container transition hover:bg-primary-fixed-dim">
                    Join Class
                    <span className="material-symbols-outlined text-sm">video_camera_front</span>
                  </button>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
            <article className="rounded-[32px] bg-secondary-fixed px-9 py-8">
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="font-label-caps text-[11px] uppercase tracking-[0.18em] text-on-secondary-fixed-variant">
                    Current Streak
                  </p>
                  <p className="mt-2 font-h2 text-4xl font-black text-primary">7 Days</p>
                </div>
                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-white">
                  <span className="material-symbols-outlined text-4xl text-primary">local_fire_department</span>
                </div>
              </div>
            </article>

            <article className="rounded-[32px] border border-primary-container bg-surface-container-lowest px-9 py-8">
              <div className="flex gap-2 text-primary-container">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined text-outline-variant">star</span>
              </div>
              <p className="mt-6 font-h3 text-lg font-bold leading-7 text-on-surface">
                2 more stars to unlock the Turbo Gears pack!
              </p>
            </article>
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle
            action={
              <a className="flex items-center gap-2 font-body-md text-sm font-bold text-primary" href="#">
                View All
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </a>
            }
          >
            Mini-Challenges
          </SectionTitle>
          <div className="grid gap-7 md:grid-cols-3">
            {challenges.map((item) => (
              <article className="relative overflow-hidden rounded-[28px] bg-white p-7 shadow-sm" key={item.title}>
                <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-primary-fixed/35"></div>
                <span className="material-symbols-outlined text-3xl text-primary">{item.icon}</span>
                <h3 className="mt-6 font-h3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 min-h-12 font-body-md text-sm leading-6 text-secondary">{item.text}</p>
                <p className="mt-5 flex items-center gap-2 font-label-caps text-[11px] uppercase text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">timer</span>
                  {item.tag}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionTitle>Assigned to You</SectionTitle>
          <div className="grid gap-7 md:grid-cols-3">
            {assignments.map((item) => (
              <article className="rounded-[28px] border border-outline-variant/60 bg-white p-8 shadow-sm" key={item.title}>
                <p className="font-label-caps text-[11px] uppercase tracking-[0.16em] text-primary">{item.label}</p>
                <h3 className="mt-4 font-h3 text-2xl font-bold">{item.title}</h3>
                <div className="mt-6 flex items-center justify-between font-body-md text-sm">
                  <span className="text-secondary">Progress</span>
                  <span className="font-semibold text-on-surface">{item.progress}%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-secondary-fixed">
                  <div className={`h-full rounded-full ${item.tone}`} style={{ width: `${item.progress}%` }}></div>
                </div>
                <button className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-primary-container px-5 font-h3 text-base font-bold text-on-primary-container transition hover:bg-primary-fixed-dim">
                  Continue Homework
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <SectionTitle>My Progress</SectionTitle>
          <article className="grid gap-8 rounded-[32px] border border-outline-variant/60 bg-white p-8 shadow-sm lg:grid-cols-[320px_1fr]">
            <div className="rounded-[28px] border border-primary-fixed-dim bg-[#f8f4f3] p-8 text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ffd21f,#ff8c1a)] font-h1 text-3xl font-black text-white shadow-lg">
                12
              </div>
              <h3 className="mt-6 font-h3 text-2xl font-bold">Level 12 Coder</h3>
              <p className="mt-2 font-body-md text-sm text-secondary">You're in the top 10% this week!</p>
              <div className="mx-auto mt-7 h-2 max-w-64 rounded-full bg-secondary-fixed">
                <div className="h-full w-3/4 rounded-full bg-primary"></div>
              </div>
              <p className="mt-4 font-label-caps text-[11px] text-primary">750 XP to level 13</p>
            </div>

            <div className="flex min-h-[260px] flex-col">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-h3 text-xl font-bold">Weekly Coding Activity</h3>
                <div className="flex gap-5 font-label-caps text-[11px] uppercase text-on-surface-variant">
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#9a4f00]"></span>Challenges</span>
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary"></span>Lessons</span>
                </div>
              </div>
              <div className="mt-auto grid h-36 grid-cols-7 items-end gap-4 border-b border-outline-variant/40 px-3">
                {[32, 54, 42, 74, 58, 86, 64].map((height, index) => (
                  <div className="flex h-full flex-col justify-end gap-2" key={index}>
                    <div className="mx-auto w-3 rounded-t-full bg-primary-container" style={{ height: `${height}%` }}></div>
                    <div className="mx-auto w-3 rounded-t-full bg-primary" style={{ height: `${Math.max(18, height - 24)}%` }}></div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-7 px-3 text-center font-label-caps text-[10px] uppercase text-on-surface-variant">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>
          </article>
        </section>

        <footer className="mt-20 border-t border-outline-variant/60 pt-10">
          <div className="flex flex-col gap-5 font-body-md text-sm text-on-surface-variant md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-8">
              <a href="#">Help Center</a>
              <a href="#">Learning Path</a>
              <a href="#">Community Guidelines</a>
            </div>
            <p>© 2024 Udaan Learning Labs. Coding the future.</p>
          </div>
        </footer>

        <button aria-label="Quick launch" className="fixed bottom-8 right-7 hidden h-16 w-16 items-center justify-center rounded-full bg-primary text-on-primary shadow-2xl transition hover:bg-[#9a4f00] md:flex">
          <span className="material-symbols-outlined text-3xl">rocket_launch</span>
        </button>
      </div>
    </main>
  );
}
