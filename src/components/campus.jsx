import { CAMPUS_IMAGES } from "../data/constants";

export default function Campus() {
  return (
    /* 1. Added dark:bg-zinc-950 to match the background of your other sections */
    <section id="Gallery" className="bg-gray-50 dark:bg-zinc-950 py-20 px-6 md:px-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          {/* 2. Tuned gallery label to look great on dark themes */}
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1a3c8f] dark:text-blue-400 mb-2">
            GALLERY
          </p>
          {/* 3. Added dark:text-white */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Campus Photos
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CAMPUS_IMAGES.map((src, i) => (
            /* 4. Optional styling: Added a transparent border that sharpens into a zinc edge on dark background */
            <div key={i} className="rounded-2xl overflow-hidden border border-transparent dark:border-zinc-800/50 group">
              <img src={src} alt={`Campus ${i + 1}`} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}