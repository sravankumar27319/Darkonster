import { useState } from "react";

export default function Contacts() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    /* 1. Shifting background canvas to deep grey/black layout */
    <section id="contact" className="bg-gray-50 dark:bg-zinc-950 py-20 px-6 md:px-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1a3c8f] dark:text-blue-400 mb-2">
            Share Ur Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Get in Touch
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Left: send us a message */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Send us a message 📩
            </h3>
            <p className="text-gray-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">
              Have insights on a recent midnight transit run, infrastructure project suggestions, or network routing inquiries? We want to hear from you. 
              Fill out the form and our technical desk will review your logs and respond within 24 hours.
            </p>
            {/* Contact info info rows */}
            <div className="space-y-4">
              {[
                { icon: "📍", label: "****** *** " },
                { icon: "📞", label: "+91 123 456 789" },
                { icon: "✉️", label: "rail@fans.in" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{icon}</span>
                  <span className="text-gray-600 dark:text-zinc-300 text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="md:w-2/3">
            {submitted && (
              /* 2. Tuned alert banner colors for accessibility on dark backdrops */
              <div className="mb-6 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 text-green-700 dark:text-green-400 text-sm rounded-xl px-4 py-3">
                ✅ Message sent! We'll get back to you soon.
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1">
                  Your name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  /* 3. Input element adaptations: dark:bg-zinc-900, border toggles, and focus rings adjusted */
                  className="w-full border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c8f]/30 dark:focus:ring-blue-500/30 bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
                />
              </div>
              
              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1">
                  Phone number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  className="w-full border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c8f]/30 dark:focus:ring-blue-500/30 bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
                />
              </div>
              
              {/* Email Field */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c8f]/30 dark:focus:ring-blue-500/30 bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
                />
              </div>
              
              {/* Message Field */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1">
                  Your opinion
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Share ur experience..."
                  className="w-full border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c8f]/30 dark:focus:ring-blue-500/30 bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <button
                  onClick={handleSubmit}
                  /* 4. Applied dark:bg-blue-600 interactive layers for consistent dark theme branding */
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#1a3c8f] hover:bg-[#152f72] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold text-base px-10 py-3.5 rounded-full transition-colors shadow-md"
                >
                  Submit now
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}