import { TESTIMONIALS } from "../data/constants";
import { useState } from "react";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Show 2 at a time
  const total = TESTIMONIALS.length;
  const prev = () => setIndex((i) => (i - 2 + total) % total);
  const next = () => setIndex((i) => (i + 2) % total);

  const visible = [TESTIMONIALS[index % total], TESTIMONIALS[(index + 1) % total]];

  return (
    /* 1. Added dark:bg-zinc-950 to match section canvases */
    <section id="testimonials" className="bg-white dark:bg-zinc-950 py-20 px-6 md:px-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1a3c8f] dark:text-blue-400 mb-2">
            TESTIMONIALS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            What RailFans Say
          </h2>
        </div>

        {/* Carousel row */}
        <div className="relative flex items-center gap-4">
          {/* Prev arrow */}
          {/* 2. Tuned arrows to use dark-friendly blue hues */}
          <button
            onClick={prev}
            className="shrink-0 w-12 h-12 rounded-full bg-[#1a3c8f] hover:bg-[#152f72] dark:bg-blue-600 dark:hover:bg-blue-700 text-white flex items-center justify-center shadow-md transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Two testimonial cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((t, i) => (
              /* 3. Inverted card background to dark:bg-zinc-900 & border to dark:border-zinc-800 */
              <div key={i} className="bg-gray-50 dark:bg-zinc-900 rounded-2xl p-8 border border-gray-100 dark:border-zinc-800 transition-colors duration-300">
                {/* Avatar + name */}
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    /* 4. Added dark-mode specific avatar border adjustments */
                    className="w-16 h-16 rounded-full object-cover border-4 border-[#1a3c8f]/20 dark:border-blue-500/20"
                  />
                  <div>
                    <div className="font-bold text-gray-900 dark:text-zinc-100 text-base">{t.name}</div>
                    <div className="text-sm text-gray-500 dark:text-zinc-400">{t.location}</div>
                  </div>
                </div>
                {/* Quote */}
                <p className="text-gray-600 dark:text-zinc-300 text-sm leading-relaxed">{t.quote}</p>
              </div>
            ))}
          </div>

          {/* Next arrow */}
          <button
            onClick={next}
            className="shrink-0 w-12 h-12 rounded-full bg-[#1a3c8f] hover:bg-[#152f72] dark:bg-blue-600 dark:hover:bg-blue-700 text-white flex items-center justify-center shadow-md transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: total / 2 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i * 2)}
              /* 5. Conditioned individual dot colors for dark state tracks */
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                index / 2 === i 
                  ? "bg-[#1a3c8f] dark:bg-blue-500" 
                  : "bg-gray-300 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}