"use client";

import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { BLOGS_DATA } from "@/data/mafia-content";

export default function IntelPage() {
  const { id } = useParams();
  const article = BLOGS_DATA[id];

  if (!article) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white italic">
        <h1 className="text-4xl font-black italic">INTEL FILE NOT FOUND</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600">
      {/* ATMOSPHERIC GRADIENTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-zinc-900/40" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-red-600/5 rounded-full blur-[120px]" />
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 px-10 py-10 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/5">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full group-hover:border-red-600 transition-all duration-500">
             <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M19 12H5M12 19l-7-7 7-7" />
             </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 group-hover:text-white transition-colors">Abort to Base</span>
        </Link>
        <div className="flex items-center gap-4">
             <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Reading: {article.title}</span>
        </div>
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-48 pb-32">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
            <div className="flex items-center gap-4 mb-8">
                <span className="px-3 py-1 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest rounded">{article.tag}</span>
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">{article.date}</span>
                <div className="h-[1px] flex-1 bg-white/5" />
            </div>

            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-10 leading-[0.95]">
                {article.title}
            </h1>

            <p className="text-xl md:text-2xl font-bold text-zinc-400 mb-16 leading-relaxed italic border-l-4 border-red-600 pl-8">
                {article.details}
            </p>

            <div className="space-y-12">
                {article.content.map((paragraph, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="relative group flex gap-8 items-start"
                    >
                        <span className="text-2xl font-black text-red-600/20 group-hover:text-red-600 transition-colors">0{i+1}</span>
                        <p className="text-lg text-zinc-300 font-bold leading-relaxed pt-2">
                            {paragraph}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* CALL TO ACTION BOX */}
            <div className="mt-24 p-12 bg-zinc-900/60 backdrop-blur-3xl border border-white/5 rounded-[3rem] text-center">
                 <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-4">Ready for your Transformation?</h4>
                 <p className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-8 max-w-sm mx-auto">
                    Put our insights into practice. Book a professional session today.
                 </p>
                 <a href="tel:+918010044000" className="inline-block px-10 py-5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-xl">
                    Call Command Center
                 </a>
            </div>
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className="fixed bottom-0 w-full z-20 px-10 py-10 flex justify-center opacity-20 hover:opacity-100 transition-opacity">
         <span className="text-[8px] font-black uppercase tracking-[1em] text-zinc-700">THE DETAILING MAFIA INTEL ARTICLES</span>
      </footer>
    </div>
  );
}
