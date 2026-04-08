"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FranchiseModal({ isOpen, onClose }) {
  return (

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-10 pointer-events-auto"
            onClick={(e) => { e.stopPropagation(); onClose(); }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-950 border border-zinc-800 w-full max-w-4xl rounded-3xl p-8 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors cursor-pointer z-10"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              <div className="mb-8">
                <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter">Franchise <span className="text-red-600">With Us</span></h2>
                <p className="text-zinc-400 text-sm mt-2 max-w-2xl font-bold leading-relaxed">
                  Thank you for considering us. Let's get your details to set up your car detailing business! Fill up the form below, and we will get back to you shortly.
                </p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Name</label>
                    <input type="text" placeholder="Your Name" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Email Id</label>
                    <input type="email" placeholder="email@domain.com" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Mobile Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Alternate Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Location Preference For Franchise</label>
                    <input type="text" placeholder="Preferred location area" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">How did you hear about us?</label>
                    <input type="text" placeholder="Social media, Search, etc." className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Country</label>
                    <input type="text" value="India" readOnly className="w-full bg-zinc-900/50 border border-zinc-800 text-zinc-500 rounded-xl p-4 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Select State</label>
                    <select defaultValue="" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                      <option value="" disabled>Select State</option>
                      {["Maharashtra", "Delhi", "Karnataka", "Gujarat", "Haryana", "Uttar Pradesh", "Telangana", "Kerala", "Tamil Nadu"].map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">City Name</label>
                    <input type="text" placeholder="City" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Zipcode</label>
                    <input type="text" placeholder="Postal Code" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Current Profession</label>
                    <input type="text" placeholder="Your current role" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Tell us about your business</label>
                  <textarea rows="2" placeholder="Brief description of your background..." className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 resize-none"></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Select Capital</label>
                    <select defaultValue="" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                      <option value="" disabled>Investment</option>
                      <option value="Under 20L">Under 20 Lakhs</option>
                      <option value="20L-50L">20 - 50 Lakhs</option>
                      <option value="50L-1Cr">50 Lakhs - 1 Cr</option>
                      <option value="Above 1Cr">Above 1 Cr</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Ready To Start</label>
                    <select defaultValue="" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                      <option value="" disabled>Timeframe</option>
                      <option value="Immediately">Immediately</option>
                      <option value="1 Month">Within 1 Month</option>
                      <option value="1-3 Months">1-3 Months</option>
                      <option value="3+ Months">More than 3 Months</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Select Preference</label>
                    <select defaultValue="" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                      <option value="" disabled>Setup Type</option>
                      <option value="Studio">Studio Setup</option>
                      <option value="Mobile">Mobile Setup</option>
                      <option value="Not Sure">Not Sure Yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Message (if any)</label>
                  <textarea rows="2" placeholder="Any additional queries..." className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600 resize-none"></textarea>
                </div>

                <div className="pt-4 border-t border-zinc-900">
                  <button type="submit" className="w-full bg-white hover:bg-zinc-200 text-black font-black italic uppercase tracking-widest py-4 rounded-xl transition-colors cursor-pointer">
                    Apply For Franchise
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
  );
}
