import { ABOUT_IMAGE } from "../data/constants.js";

export default function About() {
  return (
    /* 1. Added dark:bg-zinc-950 to flip the main container background */
    <section id="about" className="bg-white dark:bg-zinc-950 py-20 px-6 md:px-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Image with play button */}
        {/* 2. Added dark:shadow-none and a dark-friendly border layout */}
        <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden shadow-lg dark:shadow-none border border-transparent dark:border-zinc-800 shrink-0">
          <img src={ABOUT_IMAGE} alt="Students graduating" className="w-full h-105 object-cover" />
         
        </div>
        
        {/* Text */}
        <div className="w-full md:w-1/2">
          {/* 4. Shifted theme branding text color to a lighter blue variant on dark canvas */}
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1a3c8f] dark:text-blue-400 mb-3">
            ABOUT INDIAN RAILWAY
          </p>
          {/* 5. Added dark:text-white */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
            The Unstoppable Midnight Force
          </h2>
          {/* 6. Inverted all paragraph bodies from text-gray-600 to dark:text-zinc-400 */}
          <p className="text-gray-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
            While the surrounding world falls entirely dark and silent, these multi-thousand-ton steel titans awaken to full throttle, transforming isolated rural landscapes into roaring corridors of kinetic energy. 
            Piercing through heavy midnight fog and dark mountain passes with blinding high-beam headlamps
          </p>
          <p className="text-gray-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
          Operating at peak velocity under the cover of darkness requires absolute synchronicity between cutting-edge technology and human vigilance. High-speed night runs push the limits of modern transit engineering,
           relying on high-tension overhead electrification, automated track-side signaling network
          </p>
          <p className="text-gray-600 dark:text-zinc-400 text-sm leading-relaxed">
           Ultimately, these high-speed midnight transits serve as the invisible, pumping pulse that drives the nation forward before dawn even breaks. While millions sleep safely inside their berths or in the quiet towns passing outside the windows, 
           the train charges ahead like an apex predator of the tracks—unyielding, focused, and completely unstoppable
          </p>
        </div>
        
      </div>
    </section>
  );
}