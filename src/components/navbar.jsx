import { useTheme } from "../contexts/ThemeContext.jsx";

export default function Navbar({ menuOpen, setMenuOpen }) {
  const { dark, setDark } = useTheme();

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.warn(`Target section with id="${targetId}" was not found on this page.`);
    }
    setMenuOpen(false); // Closes the mobile layout on click
  };

  return (
    <div className="relative z-50">
      <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 md:px-14 py-5 bg-transparent">

        {/* ── Logo ── */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden shrink-0">
            <img src="https://wallpapers.com/images/featured/indian-railway-pictures-24ambowp0ldn517f.jpg" alt="LOGO" />
          </div>
          <span className="text-white text-xl font-bold tracking-tight">Darkonster</span>
        </a>

        {/* ── Desktop Nav Links (Six Links Total) ── */}
        <ul className="hidden xl:flex items-center gap-7">
          <li><a href="#home" onClick={(e) => handleScroll(e, "home")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">Home</a></li>
          <li><a href="#Generations" onClick={(e) => handleScroll(e, "Generations")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">Generations</a></li>
          <li><a href="#about" onClick={(e) => handleScroll(e, "about")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">About us</a></li>
          <li><a href="#Gallery" onClick={(e) => handleScroll(e, "Gallery")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">Gallery</a></li>
          <li><a href="#testimonials" onClick={(e) => handleScroll(e, "testimonials")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">Testimonials</a></li>
          <li><a href="#contact" onClick={(e) => handleScroll(e, "contact")} className="text-white text-[15px] font-medium hover:text-blue-200 transition-colors">Contact us</a></li>
        </ul>

        {/* ── Right side: toggle (always visible) + hamburger (mobile only) ── */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            className="xl:hidden text-white p-1 cursor-pointer"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile Dropdown containing all 6 links ── */}
      <div
        className={`xl:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-white/10 px-8 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-105 opacity-100 pb-6" : "max-h-0 opacity-0 pb-0"
        }`}
      >
        <ul className="flex flex-col gap-4 pt-4">
          <li><a href="#home" onClick={(e) => handleScroll(e, "home")} className="text-white text-base font-medium block py-1">Home</a></li>
          <li><a href="#Generations" onClick={(e) => handleScroll(e, "Generations")} className="text-white text-base font-medium block py-1">Generations</a></li>
          <li><a href="#about" onClick={(e) => handleScroll(e, "about")} className="text-white text-base font-medium block py-1">About us</a></li>
          <li><a href="#Gallery" onClick={(e) => handleScroll(e, "Gallery")} className="text-white text-base font-medium block py-1">Gallery</a></li>
          <li><a href="#testimonials" onClick={(e) => handleScroll(e, "testimonials")} className="text-white text-base font-medium block py-1">Testimonials</a></li>
          <li><a href="#contact" onClick={(e) => handleScroll(e, "contact")} className="text-white text-base font-medium block py-1">Contact us</a></li>
        </ul>
      </div>
    </div>
  );
}