import Link from "next/link";
import StudentWorkspace from "@/components/StudentWorkspace";

const navItems = [
  { label: "Dashboard", icon: "dashboard", href: "/student-zone/dashboard" },
  { label: "Workspace", icon: "code_blocks", href: "/student-zone/workspace" },
  { label: "Resources", icon: "library_books", href: "#" },
  { label: "Canvas", icon: "gesture", href: "#" },
  { label: "Sandbox", icon: "science", href: "#" },
  { label: "Profile", icon: "person", href: "#" },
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
          {navItems.map((item) => (
            <a
              aria-label={item.label}
              className={`flex h-12 items-center gap-4 overflow-hidden rounded-full px-3 font-body-md text-sm font-semibold transition-all duration-200 ${
                item.label === "Workspace"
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

export default function StudentZoneWorkspacePage() {
  return (
    <main className="student-zone-workspace min-h-screen bg-[#f7f3f2] text-on-surface">
      <Sidebar />

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-8 lg:pl-36 lg:pr-10">
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <Link className="flex items-center gap-3" href="/student-zone/dashboard">
            <LogoMark />
            <span className="font-h3 text-xl font-black text-primary">Udaan</span>
          </Link>
          <Link className="rounded-full bg-primary-fixed px-4 py-2 font-body-md text-sm font-semibold text-on-primary-fixed" href="/student-zone">
            Logout
          </Link>
        </div>

        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-label-caps text-[12px] uppercase tracking-[0.18em] text-primary">
              Student Zone
            </p>
            <h1 className="mt-2 font-h1 text-4xl font-black tracking-normal text-[#242424] md:text-5xl">
              Coding Workspace
            </h1>
            <p className="mt-3 max-w-2xl font-body-md text-base leading-7 text-secondary">
              Create files, choose a language, write code, and run it from one simple classroom workspace.
            </p>
          </div>

          <div className="flex rounded-full bg-white p-2 shadow-sm">
            <span className="flex h-10 items-center gap-2 rounded-full bg-primary-fixed px-4 font-body-md text-sm font-semibold text-on-primary-fixed">
              <span className="material-symbols-outlined text-base">bolt</span>
              Practice Mode
            </span>
          </div>
        </header>

        <StudentWorkspace />
      </div>
    </main>
  );
}
