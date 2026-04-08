"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const AboutPage = () => {
  const brands = [
    "labocosmetica", "opti coat", "ultrashieldX", "ultrashieldX Glass Flim",
    "lakecountry", "clarity coat", "zentool", "detail factory", 
    "buff brite", "grit guard"
  ];

  const whyChooseUs = [
    { 
      title: "Pedigree", 
      desc: "With 37 years of experience, our ISO 9001:2008 compliant firm specializes in Automobile Detailing.",
      icon: "📜" 
    },
    { 
      title: "Specialization", 
      desc: "We use world-class and imported detailing products specifically designed for protection.",
      icon: "💎" 
    },
    { 
      title: "Exclusivity", 
      desc: "Manmachine is the exclusive distributor. These premium products are reserved solely for Mafia Studios.",
      icon: "🔒" 
    },
    { 
      title: "Skilled Staff", 
      desc: "Our Staff is provided with periodic training on new and improved ways to protect vehicles.",
      icon: "👷" 
    },
    { 
      title: "World Class Products", 
      desc: "We Import International standards like #Labocosmetica and Clarity Coat to the Indian market.",
      icon: "🌍" 
    },
    { 
      title: "Large Portfolio", 
      desc: "Ceramic Coating, Denting Painting, PPF, Peel-able paint, and much more under one roof.",
      icon: "📂" 
    }
  ];

  const benefits = [
    { title: "Quality Brands", desc: "Aims for 3 A's - Affordable, Accessible, and Advanced car care services." },
    { title: "Professional Staff", desc: "Certified Trained Professional Staff with 16 years of experience." },
    { title: "Wide Range", desc: "Ceramic Wash, PPF, Spray on PPF, and more under one umbrella." },
    { title: "World Class Equipments", desc: "Top-of-the-line machines to get the best results in detailing jobs." },
    { title: "Loyalty Program", desc: "Value Card Services—guaranteed Discount on every card service." },
    { title: "Infrastructure", desc: "Dust-free, well-lit spaces, paint and wash booths in expertly designed studios." }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white font-sans overflow-x-hidden">
      {/* Navbar Overlay */}
      <nav className="fixed top-8 left-8 right-8 z-50 flex justify-between items-center bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-full px-8 py-4">
        <Link href="/" className="text-xl font-black italic tracking-tighter uppercase group">
          <span className="text-white">The Detailing</span> <span className="text-red-600 group-hover:text-red-500 transition-colors">Mafia</span>
        </Link>
        <div className="flex gap-6 items-center">
            <Link href="/" className="text-[10px] uppercase tracking-[0.3em] font-black hover:text-red-600 transition-colors">Back to Experience</Link>
            <a href="tel:+918010044000" className="px-5 py-2 bg-red-600 rounded-full text-[10px] uppercase tracking-widest font-black hover:bg-red-500 transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)]">Call Mafia</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-10 max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex flex-col gap-4 text-center md:text-left"
        >
            <h2 className="text-red-600 text-sm font-black uppercase tracking-[0.5em]">Live The Dream With</h2>
            <h1 className="text-5xl md:text-8xl font-black italic uppercase leading-[0.9] tracking-tighter">Manmachine <br /> Car Care</h1>
            <p className="max-w-2xl text-zinc-400 text-lg md:text-xl font-bold leading-relaxed italic border-l-4 border-red-600 pl-6 mt-8">
                As a 37-years old company, we have evolved into a unified player across different sectors, primarily Automotive Detailing Services.
            </p>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-32 px-10 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-square bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 flex items-center justify-center p-20"
            >
                <div className="text-center">
                    <span className="text-9xl font-black text-red-600/20 italic absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">ESTD</span>
                    <h3 className="text-[120px] font-black italic tracking-tighter leading-none text-white relative">1987</h3>
                    <p className="text-red-600 font-black uppercase tracking-widest text-sm mt-4 italic">The Legacy Begins</p>
                </div>
            </motion.div>

            <div className="space-y-10">
                <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-tight tracking-tighter">Unprecedented <span className="text-red-600">Heights.</span></h2>
                <div className="space-y-6 text-zinc-400 leading-relaxed font-medium text-lg">
                    <p>Our visionary CEO, <span className="text-white font-bold italic underline decoration-red-600 underline-offset-4">Mr. Kunal Sethi</span>, continued the legacy. Through his efforts, The Detailing Mafia has reached unprecedented heights.</p>
                    <div className="p-8 bg-zinc-900/50 rounded-2xl border border-white/5 inline-block">
                        <span className="text-4xl font-black text-white italic">220+</span>
                        <p className="text-[10px] uppercase font-black tracking-widest text-red-600 mt-2">Franchises Pan India</p>
                    </div>
                    <p>We are focused on creating platforms that announce the booming of the Detailing industry in the Indian market whilst creating endless opportunities and realizing true potential.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="py-32 px-10 max-w-7xl mx-auto">
        <div className="mb-20 text-center">
            <h2 className="text-sm font-black text-red-600 uppercase tracking-[0.5em] mb-4">Why The Mafia?</h2>
            <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">Advanced guard <span className="text-red-600">Pedigree</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
                <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-zinc-900/30 border border-zinc-900 rounded-3xl hover:border-red-600 transition-all group"
                >
                    <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all underline decoration-red-600 underline-offset-8 decoration-2">{item.icon}</div>
                    <h4 className="text-xl font-black uppercase tracking-widest text-white mb-4 italic group-hover:text-red-600">{item.title}</h4>
                    <p className="text-sm text-zinc-500 font-bold leading-relaxed">{item.desc}</p>
                </motion.div>
            ))}
        </div>
      </section>

      {/* Brands Ticker Area */}
      <section className="py-32 px-10 bg-white text-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
            <h3 className="text-center text-[10px] font-black uppercase tracking-[0.8em] text-zinc-400 mb-12 italic">Our Top Exclusive Brands</h3>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-90">
                {brands.map((brand) => (
                    <span key={brand} className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter hover:text-red-600 transition-colors cursor-default">
                        {brand}
                    </span>
                ))}
            </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="py-32 px-10 max-w-7xl mx-auto">
        <div className="mb-20">
            <h2 className="text-sm font-black text-red-600 uppercase tracking-[0.5em] mb-4 text-center">Key Benefits</h2>
            <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-center">Redefining <span className="text-red-700">Detailing</span></h3>
            <p className="max-w-2xl mx-auto text-zinc-500 text-center font-bold mt-6">We value both your car and your hard earned money. With our services we are giving a new definition to automotive detailing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((item, i) => (
                <div key={item.title} className="p-10 bg-zinc-950 border border-zinc-900 rounded-3xl hover:bg-zinc-900 transition-colors">
                    <h4 className="text-lg font-black uppercase tracking-[0.2em] text-red-600 mb-4">{item.title}</h4>
                    <p className="text-sm text-zinc-400 font-bold leading-relaxed italic uppercase tracking-tighter">"{item.desc}"</p>
                </div>
            ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-10 bg-red-600 text-center">
        <h2 className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter text-white mb-10 leading-none">AWE-INSPIRING <br /> RESULTS</h2>
        <p className="max-w-2xl mx-auto text-red-100 text-xl font-bold italic mb-12">Striving harder to bring the best services that car owners and enthusiasts can be proud of.</p>
        <button className="px-12 py-6 bg-black text-white text-xl font-black uppercase tracking-widest rounded-xl hover:bg-zinc-900 transition-all transform active:scale-95 shadow-2xl">
            Join the Mafia Family
        </button>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 bg-black border-t border-zinc-900 text-center">
        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Manmachine Car Care — ESTD. 1987 — ISO 9001:2008 Compliant</p>
        <div className="mt-8 text-zinc-700 text-[10px]">
          © {new Date().getFullYear()} The Detailing Mafia. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
