"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { OUTLETS_DATA } from "@/data/mafia-content";

export default function OutletsPage() {
  const [search, setSearch] = useState("");
  const filteredOutlets = OUTLETS_DATA.filter(o => 
    o.city.toLowerCase().includes(search.toLowerCase()) || 
    o.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600">
      {/* KINETIC MAPPING VISUAL */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
         <div className="absolute top-[30%] left-[20%] w-2 h-2 bg-red-600 rounded-full animate-ping" />
         <div className="absolute top-[50%] right-[30%] w-2 h-2 bg-red-600 rounded-full animate-ping [animation-delay:1s]" />
         <div className="absolute bottom-[20%] left-[40%] w-2 h-2 bg-red-600 rounded-full animate-ping [animation-delay:2s]" />
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05),transparent_70%)]" />
      </div>

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 px-10 py-10 flex justify-between items-center bg-black/50 backdrop-blur-xl border-b border-white/5">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
             <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M19 12H5M12 19l-7-7 7-7" />
             </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 group-hover:text-white transition-colors">Tactical Overview</span>
        </Link>
        <div className="relative">
             <input 
                type="text" 
                placeholder="Search Territory..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-zinc-900/50 border border-white/10 rounded-full px-8 py-3 text-[10px] font-black uppercase tracking-widest text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-600 transition-all w-64 md:w-80"
             />
             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
             </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-10 pt-44 pb-20">
        <div className="mb-20 text-center">
            <span className="text-red-600 text-[11px] font-black uppercase tracking-[0.8em] mb-4 block italic">Global Network</span>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-4">India Presence</h1>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] italic">150+ Outlets & Counting</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
                {filteredOutlets.map((outlet, i) => (
                    <motion.div
                        key={outlet.city}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.4, delay: i * 0.02 }}
                        className="group p-8 bg-zinc-900/30 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] hover:border-red-600/50 hover:bg-zinc-900 transition-all duration-700"
                    >
                        <div className="flex justify-between items-start mb-12">
                            <span className="text-[14px] font-black italic text-white uppercase group-hover:text-red-600 transition-colors">
                                {outlet.city}
                            </span>
                            <span className="text-[8px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">
                                Region / {outlet.region}
                            </span>
                        </div>
                        
                        <div className="space-y-4">
                            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 leading-relaxed mb-6">
                                {outlet.address}
                            </p>
                            <a 
                              href={`https://www.google.com/maps/search/The+Detailing+Mafia+${outlet.city}`}
                              target="_blank"
                              className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-red-600"
                            >
                                Get Coordinates
                                <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>

        {filteredOutlets.length === 0 && (
            <div className="text-center py-40">
                <h4 className="text-2xl font-black italic uppercase text-zinc-800">No Mafia Hubs in this sector yet.</h4>
                <Link href="/franchise" className="text-red-600 text-[10px] font-black uppercase tracking-widest hover:underline">
                    Bring the mafia to your city →
                </Link>
            </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full z-20 px-10 py-10 flex justify-between items-center pointer-events-none opacity-20">
         <span className="text-[8px] font-black uppercase tracking-[1em] text-zinc-700">THE DETAILING MAFIA NETWORK MAP</span>
         <span className="text-[8px] font-black uppercase tracking-[1em] text-zinc-700 italic">2026 DEPLOYMENT STATE</span>
      </footer>
    </div>
  );
}
