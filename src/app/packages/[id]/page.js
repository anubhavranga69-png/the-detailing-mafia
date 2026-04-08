"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { PACKAGES_DATA } from "@/data/mafia-content";

export default function PackagePage() {
  const { id } = useParams();
  const pkg = PACKAGES_DATA[id];

  if (!pkg) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white italic">
        <h1 className="text-4xl font-black italic">PACKAGE NOT FOUND</h1>
      </div>
    );
  }

  // Determine crop logic if it's the mafia_group image
  const isGroup = pkg.image.includes("mafia_group");
  const cropSettings = {
    "the-al-capone": "0%",
    "the-wise-guy": "33.33%",
    "the-phantom": "66.66%",
    "the-god-father": "100%"
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-red-600">
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-red-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-zinc-800/20 rounded-full blur-[150px]" />
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 px-10 py-10 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 flex items-center justify-center border border-white/5 rounded-full bg-zinc-900 group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
             <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M19 12H5M12 19l-7-7 7-7" />
             </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 group-hover:text-white transition-colors">The Mafia Home</span>
        </Link>
        <button className="px-8 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-red-600 hover:text-white transition-all">
          Reserve This Package
        </button>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-10 pt-48 pb-32">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* LARGE BEZEL LOGO */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
               animate={{ opacity: 1, scale: 1, rotate: 0 }}
               transition={{ duration: 1, ease: "easeOut" }}
               className="w-full lg:w-[450px] aspect-square relative"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-[4rem] border border-white/10 shadow-inner" />
                <div className="absolute inset-[10%] bg-zinc-950/60 backdrop-blur-3xl rounded-[3rem] border border-white/5 flex items-center justify-center overflow-hidden">
                    {isGroup ? (
                        <div 
                          className="absolute inset-0 invert brightness-150 contrast-125 mix-blend-screen"
                          style={{ 
                            backgroundImage: `url(${pkg.image})`,
                            backgroundSize: '400% auto',
                            backgroundPosition: `${cropSettings[id]} 45%`,
                            transform: 'scale(1.8)'
                          }}
                        />
                    ) : (
                        <img 
                          src={pkg.image} 
                          alt={pkg.title} 
                          className={`w-[80%] h-[80%] object-contain ${id === 'the-iceman' || id === 'the-wolf' || id === 'the-shark' ? 'invert brightness-150 contrast-125 mix-blend-screen' : ''}`} 
                        />
                    )}
                </div>
                
                {/* DECORATIVE RINGS */}
                <div className="absolute -inset-10 border border-white/5 rounded-full opacity-30 animate-[spin_20s_linear_infinite]" />
                <div className="absolute -inset-20 border border-white/5 rounded-full opacity-10 animate-[spin_30s_linear_infinite_reverse]" />
            </motion.div>

            {/* PACKAGE DETAILS */}
            <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                    <span className="text-red-600 text-[11px] font-black uppercase tracking-[0.8em] mb-6 block italic italic">The Elite Arsenal</span>
                    <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter uppercase mb-8 leading-[0.85] text-white">
                        {pkg.title}
                    </h1>
                    <div className="h-1 w-24 bg-red-600 mb-10" />
                    <p className="text-zinc-400 text-xl font-bold leading-relaxed mb-12 max-w-2xl">
                        {pkg.details}
                    </p>

                    <div className="space-y-4 mb-16">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-6">Inclusions / Tactical Specs</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {pkg.includes.map((item, idx) => (
                                <div key={item} className="flex items-center gap-4 group">
                                    <span className="text-red-600 font-black italic">0{idx+1}/</span>
                                    <span className="text-xs font-black uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-1">Membership Tier</span>
                            <span className="text-2xl font-black italic text-white uppercase italic">{pkg.price}</span>
                        </div>
                        <div className="h-12 w-[1px] bg-white/10" />
                        <button className="px-10 py-5 border border-red-600/30 bg-red-600/10 text-red-500 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-red-600 hover:text-white transition-all duration-700">
                            Download Brochure
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
      </main>

      {/* LUXURY STATUS BAR */}
      <div className="fixed bottom-0 w-full z-20 px-10 py-10 flex justify-between items-center pointer-events-none border-t border-white/5 bg-zinc-950/20 backdrop-blur-xl">
         <div className="flex gap-12">
            <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase tracking-widest text-zinc-600 mb-1 italic">Location</span>
                <span className="text-[10px] font-black text-zinc-400 italic">Pan India Presence</span>
            </div>
            <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase tracking-widest text-zinc-600 mb-1 italic">Availability</span>
                <span className="text-[10px] font-black text-zinc-400 italic">24/7 Concierge Support</span>
            </div>
         </div>
         <div className="text-[9px] font-black italic text-red-600 uppercase tracking-[0.4em]">PERFECTION IS IN THE DETAIL</div>
      </div>
    </div>
  );
}
