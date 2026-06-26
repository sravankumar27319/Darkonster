import { useState } from "react";
import Navbar from "./navbar";
import { HERO_BG } from "../data/constants.js";
export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden object-cover">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
        style={{ backgroundImage: `url('${HERO_BG}')` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Navbar floats over image */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center px-6 pb-20 pt-4">
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight "
            style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}>
          The night belongs to the roaring iron
          <br />
          <span className="italic"
          style={{ animation: 'fadeUp 0.9s ease 0.25s forwards' }}>through the Tracks</span>
        </h1>
        <p className="mt-6 text-gray-200 text-base md:text-lg max-w-xl mx-auto leading-relaxed animate-fade-up animation-delay-200"
        style={{ animation: 'fadeUp 0.9s ease 0.25s forwards' }}>
          Like a midnight express roaring through the dark, we tirelessly accelerate learning to illuminate the world's tomorrow
        </p>
        
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/70 animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}