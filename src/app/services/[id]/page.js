"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { SERVICES_DATA } from "@/data/mafia-content";

export default function ServicePage() {
  const { id } = useParams();
  const router = useRouter();
  const service = SERVICES_DATA[id];

  if (!service) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <h1 className="text-4xl font-black italic">MAFIA INTEL NOT FOUND</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600">
      {/* BACKGROUND GRAPHIC */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-zinc-800/30 rounded-full blur-[120px]" />
      </div>

      {/* TOP NAV */}
      <nav className="fixed top-0 w-full z-50 px-8 py-8 flex justify-between items-center pointer-events-none">
        <Link href="/" className="pointer-events-auto flex items-center gap-4 group">
          <div className="w-10 h-10 flex items-center justify-center bg-zinc-900 border border-white/10 rounded-full group-hover:border-red-600 group-hover:bg-red-600 transition-all duration-500">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 group-hover:text-white transition-colors">Return to Home</span>
        </Link>
        <div className="pointer-events-auto">
          <a href="tel:+918010044000" className="px-6 py-3 bg-red-600 text-[10px] font-black uppercase tracking-widest rounded-full shadow-2xl hover:bg-red-500 transition-all">
            Call the Mafia
          </a>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* CONTENT LEFT */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.6em] mb-4 block italic">Official Service</span>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.9] mb-8">
              {service.title}
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl font-bold leading-relaxed mb-12 max-w-xl">
              {service.details}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
              {service.benefits.map((benefit, i) => (
                <motion.div 
                  key={benefit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-4 p-5 bg-zinc-900/40 border border-white/5 rounded-2xl"
                >
                  <div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_10px_#dc2626]" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-zinc-300">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="px-10 py-5 bg-white text-black text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-red-600 hover:text-white transition-all duration-500">
                Inquire now
              </button>
              <button className="px-10 py-5 bg-transparent border border-white/10 text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:border-red-600 transition-all duration-500">
                View Gallery
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE GRAPHIC / BRANDING */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:pt-20"
          >
            <div className="aspect-square relative flex items-center justify-center">
              <div className="absolute inset-0 bg-zinc-900/20 backdrop-blur-3xl rounded-[4rem] border border-white/5 rotate-3 scale-95" />
              <div className="absolute inset-0 bg-zinc-800/10 backdrop-blur-xl rounded-[4rem] border border-white/5 -rotate-3" />
              
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-[180px] font-black text-white/5 italic select-none">MAFIA</span>
                <div className="absolute inset-0 flex items-center justify-center">
                   <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-widest text-red-600 text-center px-10 leading-tight">
                    {service.tagline}
                   </h3>
                </div>
              </div>

              {/* FLOATING CHROME ACCENTS */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-3xl border border-white/10 shadow-2xl"
              />
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-tr from-red-600/20 to-zinc-900/50 rounded-[2.5rem] border border-red-600/10 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </main>

      {/* FOOTER STRIP */}
      <footer className="fixed bottom-0 w-full z-40 px-8 py-8 flex justify-between items-center pointer-events-none opacity-40">
        <span className="text-[8px] font-medium uppercase tracking-[1em] text-zinc-600 italic">© THE DETAILING MAFIA INTEL</span>
        <span className="text-[8px] font-medium uppercase tracking-[1em] text-zinc-600 italic">PERFECTION IS IN THE DETAIL</span>
      </footer>
    </div>
  );
}
