import Link from 'next/link';

export default function Navbar() {
  const courses = ["Coding", "English", "Maths", "AI/ML"];

  return (
    <nav className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 dark:border-slate-800 shadow-sm">
      <div className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto">
        <Link className="text-2xl font-black text-amber-500 tracking-tight" href="/">Udaan</Link>
        <div className="hidden md:flex items-center space-x-8 font-body-md text-sm font-medium">
          <Link className="text-amber-500 font-bold border-b-2 border-amber-500 pb-1" href="/home">Home</Link>
          <div className="relative group">
            <button className="text-slate-600 dark:text-slate-300 hover:text-amber-500 focus-visible:text-amber-500 flex items-center gap-1 transition-colors duration-200 pb-1">
              Courses
              <span className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:rotate-180">expand_more</span>
            </button>
            <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 absolute left-1/2 top-full mt-4 w-52 -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/60 transition-all duration-200 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/20">
              <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-950"></div>
              <div className="relative space-y-1">
                {courses.map((course) => (
                  <Link
                    key={course}
                    href="/book-trial"
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-primary-fixed hover:text-on-primary-fixed-variant focus-visible:bg-primary-fixed focus-visible:text-on-primary-fixed-variant dark:text-slate-300"
                  >
                    <span>{course}</span>
                    <span className="material-symbols-outlined text-base text-amber-500">arrow_forward</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link className="text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-all duration-200" href="/about">About Us</Link>
          <Link className="text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-all duration-200" href="/blogs">Blogs</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/student-zone" className="hidden lg:block text-slate-600 font-medium px-4 py-2 hover:bg-slate-50 transition-all duration-200 rounded-full">
            Login
          </Link>
          <Link href="/book-trial" className="bg-primary-container text-on-primary-container font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 scale-95 active:scale-90 inline-block">
            Book a FREE trial
          </Link>
        </div>
      </div>
    </nav>
  );
}
