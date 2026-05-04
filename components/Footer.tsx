import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 px-8 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <span className="text-xl font-bold text-amber-500 mb-4 block">Udaan</span>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Empowering young minds through 1:1 live learning. Professional, innovative, and encouraging education.</p>
          <div className="flex gap-4">
            <Link className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:scale-110 transition-transform" href="#">
              <span className="material-symbols-outlined text-sm">social_leaderboard</span>
            </Link>
            <Link className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:scale-110 transition-transform" href="#">
              <span className="material-symbols-outlined text-sm">alternate_email</span>
            </Link>
            <Link className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:scale-110 transition-transform" href="#">
              <span className="material-symbols-outlined text-sm">camera</span>
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 font-body-md text-sm text-slate-500 dark:text-slate-400">
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Courses</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="/about">About Us</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="/blogs">Blogs</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Careers</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="#">FAQs</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 font-body-md text-sm text-slate-500 dark:text-slate-400">
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Privacy Policy</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Terms of Service</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Refund Policy</Link></li>
            <li><Link className="hover:text-amber-500 transition-colors" href="#">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Get in touch</h4>
          <ul className="space-y-4 font-body-md text-sm text-slate-500 dark:text-slate-400">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-500">mail</span>
              <span>aman@udaan.com</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-500">call</span>
              <span>+91-9608115545</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-500">location_on</span>
              <span>123 Innovation Drive, Tech City, Noida, Uttar Pradesh</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 py-8 border-t border-slate-200 dark:border-slate-800 text-center font-body-md text-xs text-slate-400">
        © 2026 Udaan. Empowering young minds through 1:1 live learning. All Rights Reserved.
      </div>
    </footer>
  );
}
