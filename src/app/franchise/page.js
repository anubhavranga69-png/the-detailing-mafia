"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FranchisePage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 overflow-hidden">
      {/* KINETIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] bg-red-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] bg-zinc-800/10 rounded-full blur-[120px]" />
      </div>

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 px-10 py-10 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 flex items-center justify-center border border-white/5 rounded-full bg-zinc-900 group-hover:bg-red-600 transition-all duration-500">
             <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M19 12H5M12 19l-7-7 7-7" />
             </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 group-hover:text-white transition-colors italic">Command Center</span>
        </Link>
        <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 hidden md:block">Priority Enrollment Active</span>
            <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-10 pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* HERO TEXT */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <span className="text-red-600 text-[11px] font-black uppercase tracking-[0.8em] mb-4 block italic">The Mafia Network</span>
                <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.9] mb-8">
                    Build Your <br />
                    <span className="text-zinc-500 underline decoration-red-600/50">Empire.</span>
                </h1>
                <p className="text-zinc-400 text-lg font-bold leading-relaxed mb-12 max-w-lg">
                    Join India's most aggressive and premium detailing franchise. We provide the molecules, the machines, and the mafia mindset to dominate your local market.
                </p>

                <div className="space-y-6 mb-12">
                    {[
                        "Standard Operating Procedures (SOP)",
                        "Global Supply Chain Access",
                        "High-Octane Marketing Engine",
                        "Certified Crew Training"
                    ].map((item, i) => (
                        <div key={item} className="flex items-center gap-4">
                            <div className="w-6 h-[1px] bg-red-600" />
                            <span className="text-xs font-black uppercase tracking-widest text-zinc-300">{item}</span>
                        </div>
                    ))}
                </div>

                <a 
                  href="https://www.thedetailingmafia.com/franchise-with-us" 
                  target="_blank"
                  className="inline-block px-12 py-6 bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-white hover:text-black transition-all duration-700 shadow-[0_20px_40px_rgba(220,38,38,0.2)]"
                >
                    Apply for Territory
                </a>
            </motion.div>

            {/* INTERACTIVE FORM PREVIEW / ACCENT */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
            >
                <div className="aspect-[4/5] bg-zinc-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] p-12 overflow-hidden group">
                     <div className="absolute top-0 right-0 p-8">
                         <h4 className="text-[120px] font-black italic text-white/5 select-none leading-none">JOIN</h4>
                     </div>
                     <div className="relative z-10">
                        <h4 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">Expansion Pack</h4>
                        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-12 italic">Target: Quarter 2, 2026</p>
                        
                        <div className="space-y-8">
                            <div className="h-[1px] w-full bg-white/5" />
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-zinc-600">Established Outlets</span>
                                <span className="text-white">150+ Pan India</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-zinc-600">Profit Margin Projection</span>
                                <span className="text-red-600">High-Performance</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-zinc-600">Training Duration</span>
                                <span className="text-white">Professional Masterclass</span>
                            </div>
                            <div className="h-[1px] w-full bg-white/5" />
                        </div>

                        <div className="mt-20 p-8 border border-red-600/20 bg-red-600/5 rounded-3xl">
                             <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 leading-relaxed text-center italic">
                                "The detailing mafia is not just a business. It's a statement. Join the league that values perfection above all else."
                             </p>
                        </div>
                     </div>
                </div>
                
                {/* FLOATING DECOR */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-600 opacity-10 rounded-full blur-[80px]" />
            </motion.div>
        </div>
      </main>
    </div>
  );
}
