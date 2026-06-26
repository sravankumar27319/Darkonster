import { NAV_LINKS } from "../data/constants";

export default function Footer() {
  return (
    /* 1. Added dark:bg-zinc-950 to step away from the primary blue when in dark mode */
    <footer className="bg-[#1a3c8f] dark:bg-zinc-950 py-10 px-8 md:px-16 border-t border-transparent dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* 2. Swapped icon wrapper bg from white to dark:bg-zinc-900 and icon text color */}
          <div className="w-9 h-9 bg-white dark:bg-zinc-900 rounded-full overflow-hidden object-cover flex items-center justify-center shadow-sm">
            <img src="https://wallpapers.com/images/featured/indian-railway-pictures-24ambowp0ldn517f.jpg" alt="Logo" />
          </div>
          <span className="text-white text-xl font-bold">Darkonster</span>
        </div>

       

        {/* Copyright */}
        {/* 4. Muted the copyright text from text-blue-300 to dark:text-zinc-500 */}
        <p className="text-blue-300 dark:text-zinc-500 text-xs text-center">
          © {new Date().getFullYear()} Darkonster. All rights reserved.
        </p>

      </div>
    </footer>
  );
}