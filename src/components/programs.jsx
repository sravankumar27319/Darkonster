import { useState } from "react";
// Import your constants correctly here
import { PROGRAM_IMAGES } from "../data/constants.js";

const PROGRAMS_DATA = [
  {
    title: "Undergraduate",
    desc: "Igniting the coal fire of foundational knowledge. We engineer classic technical roots and critical thinking, setting your raw engineering journey on the absolute right track.",
    hiddenContent: "Our comprehensive 4-year undergraduate tracks deep-dive into mechanical foundations, heavy machinery manufacturing principles, and structural thermodynamics inspired by the timeless engineering of vintage steam infrastructure.",
    image: PROGRAM_IMAGES[0] // Steam Locomotive Image
  },
  {
    title: "Postgraduate",
    desc: "Breaking through dark tunnels and complex barriers. Advanced heavy-traction research designed to fuel your specialized trajectory and power you into industrial leadership.",
    hiddenContent: "Collaborate directly with active locomotive test-beds. Our postgraduate scholars specialize in high-capacity diesel propulsion systems, mechanical fluid dynamics, and terrain-adaptive infrastructure mapping.",
    image: PROGRAM_IMAGES[1] // Twin Diesel Tunnel Image
  },
  {
    title: "Professional",
    desc: "High-voltage execution for real-world dominance. Next-generation electrical grid skills tailored for modern experts who demand rapid acceleration and peak performance.",
    hiddenContent: "Flexible, fast-track technical bootcamps focusing on high-tension overhead lines (OHE), automated pantograph tracking mechanics, and massive power-grid distribution engineering utilizing WAP-7 class electric frameworks.",
    image: PROGRAM_IMAGES[2] // Electric WAP-7 Train Image
  }
];

export default function Programs() {
  return (
    <section id="Generations" className="bg-white dark:bg-zinc-950 py-20 px-6 md:px-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1a3c8f] dark:text-blue-400 mb-2">
            OUR GENERATIONS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            What We Observed
          </h2>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PROGRAMS_DATA.map((prog, index) => (
            /* We render the isolated component here */
            <ProgramCard key={index} prog={prog} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* 
  CRITICAL FIX: This separate component runs its own useState hook. 
  Each card instance will open and close completely independently now.
*/
function ProgramCard({ prog }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-50 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
      <div className="h-64 overflow-hidden">
        <img 
          src={prog.image} 
          alt={prog.title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
        />
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
            {prog.title}
          </h3>
          <p className="text-gray-700 dark:text-zinc-300 text-sm leading-relaxed mb-4 font-medium">
            {prog.desc}
          </p>

          {/* Smooth height expansion block */}
          <div 
            className={`transition-all duration-300 overflow-hidden text-xs text-gray-500 dark:text-zinc-400 border-l-2 border-[#1a3c8f] dark:border-blue-500 pl-3 leading-relaxed mb-4 ${
              isOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            {prog.hiddenContent}
          </div>
        </div>

        {/* Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#1a3c8f] dark:text-blue-400 text-sm font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer w-fit self-start mt-2"
        >
          {isOpen ? "Show less ↑" : "Learn more →"}
        </button>
      </div>
    </div>
  );
}