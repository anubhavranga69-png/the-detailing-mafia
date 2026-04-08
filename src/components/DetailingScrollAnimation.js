"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useScroll, useTransform, motion, useSpring, useVelocity, useAnimationFrame, AnimatePresence } from "framer-motion";

import FranchiseModal from "./FranchiseButton"; 

const TOTAL_SCROLL_HEIGHT = 1200; 

const SEQUENCES = [
  { folder: "scrolling1", prefix: "ezgif-frame-", start: 1, end: 198, pad: 3 },
  { folder: "scrolling2", prefix: "ezgif-frame-", start: 5, end: 241, pad: 3 },
];

const FRAME_STEP = 2; 

const ALL_FRAMES = SEQUENCES.flatMap((seq) => {
  const frames = [];
  for (let i = seq.start; i <= seq.end; i += FRAME_STEP) {
    frames.push({
      url: `/${seq.folder}/${seq.prefix}${String(i).padStart(seq.pad, "0")}.jpg`,
    });
  }
  return frames;
});

const TOTAL_FRAMES = ALL_FRAMES.length;
const BATCH_SIZE = 40; 

const BrandIcons = {
  Instagram: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  ),
  YouTube: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.94C18.88 4 12 4 12 4s-6.88 0-8.6.48a2.78 2.78 0 0 0-1.94 1.94C1 8.13 1 12 1 12s0 3.87.46 5.58a2.78 2.78 0 0 0 1.94 1.94c1.72.48 8.6.48 8.6.48s6.88 0 8.6-.48a2.78 2.78 0 0 0 1.94-1.94C23 15.87 23 12 23 12s0-3.87-.46-5.58z"></path>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"></polygon>
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  ),
  X: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>
  ),
  WhatsApp: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
    </svg>
  ),
};

const SOCIAL_LINKS = [
  { name: "Instagram", icon: <BrandIcons.Instagram />, href: "https://www.instagram.com/thedetailingmafia/" },
  { name: "Facebook", icon: <BrandIcons.Facebook />, href: "https://www.facebook.com/thedetailingmafia/" },
  { name: "YouTube", icon: <BrandIcons.YouTube />, href: "https://www.youtube.com/@thedetailingmafia" },
  { name: "LinkedIn", icon: <BrandIcons.LinkedIn />, href: "https://www.linkedin.com/company/thedetailingmafia/" },
  { name: "X", icon: <BrandIcons.X />, href: "https://twitter.com/DetailingMafia" },
  { name: "WhatsApp", icon: <BrandIcons.WhatsApp />, href: "https://wa.me/918010044000" },
];

const PackageIcons = {
  AlCapone: () => (
    <svg viewBox="0 0 24 24" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
      <defs>
        <linearGradient id="caponeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#333" />
          <stop offset="100%" stopColor="#000" />
        </linearGradient>
      </defs>
      <path d="M21 17c-1.5-1-4-1.5-6-1.5V11c0-3-2-5-5-5s-5 2-5 5v4.5c-2 0-4.5.5-6 1.5-1 1 0 2 1 2h18c1 0 2-1 1-2z" fill="url(#caponeGrad)" />
      <rect x="5" y="14" width="14" height="1.5" fill="#dc2626" rx="0.5" />
    </svg>
  ),
  WiseGuy: () => (
    <svg viewBox="0 0 24 24" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
      <defs>
        <linearGradient id="wiseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#111" />
          <stop offset="100%" stopColor="#333" />
        </linearGradient>
      </defs>
      <path d="M12 2L3 7v3h18V7l-9-5z" fill="url(#wiseGrad)" />
      <path d="M12 22l5-10H7l5 10z" fill="white" />
      <rect x="11.5" y="10" width="1" height="12" fill="#dc2626" />
    </svg>
  ),
  Phantom: () => (
    <svg viewBox="0 0 24 24" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
      <defs>
        <radialGradient id="phantomGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#2e1065" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#phantomGrad)" opacity="0.15" />
      <path d="M12 4c-4.4 0-8 3.6-8 8 0 2 .7 3.8 2 5.2L12 11l6 6.2c1.3-1.4 2-3.2 2-5.2 0-4.4-3.6-8-8-8z" fill="url(#phantomGrad)" />
      <circle cx="9" cy="11" r="1" fill="white" opacity="0.8" />
      <circle cx="15" cy="11" r="1" fill="white" opacity="0.8" />
    </svg>
  ),
  GodFather: () => (
    <svg viewBox="0 0 24 24" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(220,38,38,0.5)]">
      <defs>
        <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      <path d="M12 3c-2 0-4 1-4 4 0 2 1.5 4 4 6 2.5-2 4-4 4-6 0-3-2-4-4-4z" fill="url(#roseGrad)" />
      <path d="M12 13v8" stroke="#065f46" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 16c-1 0-2 .5-2 1s1 1 2 1M12 18c1 0 2 .5 2 1s-1 1-2 1" stroke="#065f46" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  )
};

export default function DetailingScrollAnimation() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const audioBufferRef = useRef(null);   // decoded drift-sound.mp3
  const audioSourceRef = useRef(null);   // currently playing BufferSourceNode
  const driftGainRef = useRef(null);     // volume control
  const masterGainRef = useRef(null);    // mute control
  const imagesRef = useRef([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isAudioInitialized, setIsAudioInitialized] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isFranchiseOpen, setIsFranchiseOpen] = useState(false);
  const whineOscRef = useRef(null); // kept for compatibility, unused

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 50, mass: 1.0, restDelta: 0.0001 });
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Audio — load the real drift sound from /drift-sound.mp3
  const initAudio = async () => {
    if (typeof window === "undefined" || isAudioInitialized) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      // Master gain: mute/unmute control
      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : 1;
      masterGainRef.current = masterGain;

      // Drift gain: scroll-controlled volume (starts at 0)
      const driftGain = ctx.createGain();
      driftGain.gain.value = 0;
      driftGainRef.current = driftGain;

      driftGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Fetch and decode the actual drift audio file
      const response = await fetch('/drift-sound.mp3');
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
      audioBufferRef.current = audioBuffer;

      // Use only the second half of the audio file, looped
      const mid = audioBuffer.duration / 2;
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.loop = true;
      source.loopStart = mid;             // loop begins at midpoint
      source.loopEnd = audioBuffer.duration; // loop ends at file end
      source.connect(driftGain);
      source.start(0, mid);              // jump straight to second half
      audioSourceRef.current = source;

      if (ctx.state === 'suspended') ctx.resume();
      setIsAudioInitialized(true);
    } catch (e) { console.error('Drift audio failed:', e); }
  };

  useEffect(() => {
    let loadedCount = 0;
    const loadBatch = async (startIndex, customBatchSize = BATCH_SIZE) => {
      const endIndex = Math.min(startIndex + customBatchSize, TOTAL_FRAMES);
      const promises = [];
      for (let i = startIndex; i < endIndex; i++) {
        promises.push(new Promise((resolve) => {
          const img = new Image();
          img.src = ALL_FRAMES[i].url;
          img.onload = () => {
            imagesRef.current[i] = img;
            loadedCount++;
            setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            resolve();
          };
          img.onerror = () => {
            loadedCount++;
            setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            resolve();
          };
        }));
      }
      await Promise.all(promises);
    };

    const startPreload = async () => {
      const INITIAL_THRESHOLD = 50;
      await loadBatch(0, INITIAL_THRESHOLD);
      setIsLoading(false);
      for (let i = INITIAL_THRESHOLD; i < TOTAL_FRAMES; i += BATCH_SIZE) {
        await loadBatch(i);
      }
    };
    startPreload();
  }, []);

  useAnimationFrame(() => {
    if (!isAudioInitialized || !driftGainRef.current || !audioCtxRef.current) return;
    if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume();

    const currentProgress = scrollYProgress.get();
    const velocity = Math.abs(scrollVelocity.get());
    const now = audioCtxRef.current.currentTime;

    // Gate 1: animation frame window
    // Total frames = 217. 0-98 is scrolling1 (intro), 99-216 is scrolling2 (drift).
    const currentFrameIdx = frameIndex.get();
    
    // Silence until car starts moving out (approx frame 105)
    // Heavy drift sound from frame 140 onwards
    const driftWindow = currentFrameIdx >= 105 && currentFrameIdx <= 215;

    const isScrolling = velocity > 0.005;

    if (!driftWindow || !isScrolling) {
      driftGainRef.current.gain.setTargetAtTime(0, now, 0.1);
      return;
    }

    // Drift Intensity: rev up from 105 to 140, then full power
    const intensity = currentFrameIdx < 140 
      ? (currentFrameIdx - 105) / 35 
      : 1.0;

    // Velocity shapes volume
    const velVol = Math.min(1.0, velocity * 90);

    // Dynamic Pitch Shifting: Makes engine feel alive based on scroll speed
    if (audioSourceRef.current) {
      const targetPlaybackRate = 0.85 + (velVol * 0.35); // From idling to high rev
      audioSourceRef.current.playbackRate.setTargetAtTime(targetPlaybackRate, now, 0.1);
    }

    driftGainRef.current.gain.setTargetAtTime(intensity * velVol, now, 0.1);
  });

  useEffect(() => {
    if (audioCtxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 1, audioCtxRef.current.currentTime, 0.1);
    }
  }, [isMuted]);

  useEffect(() => {
    if (isLoading || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d", { alpha: false });
    let requestId;
    const render = () => {
      const sProgress = smoothProgress.get();
      const floatIdx = frameIndex.get();
      const idx1 = Math.floor(floatIdx);
      const idx2 = Math.min(idx1 + 1, TOTAL_FRAMES - 1);
      const progress = floatIdx % 1;
      
      let img1 = imagesRef.current[idx1];
      let img2 = imagesRef.current[idx2];

      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
      if (!img1 || !img1.complete) {
        for (let i = idx1; i >= 0; i--) {
          if (imagesRef.current[i] && imagesRef.current[i].complete) {
            img1 = imagesRef.current[i];
            break;
          }
        }
      }
      if (!img2 || !img2.complete) img2 = img1;

      if (canvasRef.current && img1 && ctx && img1.complete && img1.naturalWidth > 0) {
        const canvasW = canvasRef.current.width;
        const canvasH = canvasRef.current.height;
        const canvasAspect = canvasW / canvasH;

        // Transition from 'contain' to 'cover' over the first 5% of scroll
        // This ensures the logo fits at the start, then expands to fill as you scroll.
        const fitMix = Math.min(1, sProgress / 0.05); 

        const drawFrame = (img, alpha) => {
          if (!img || !img.complete || img.naturalWidth === 0) return;
          ctx.filter = "contrast(1.05) saturate(1.1)";
          ctx.globalAlpha = alpha;
          
          const imgAspect = img.naturalWidth / img.naturalHeight;
          
          // Cover coordinates
          let dW_cov, dH_cov, oX_cov, oY_cov;
          if (canvasAspect > imgAspect) {
            dW_cov = canvasW; dH_cov = canvasW / imgAspect;
            oX_cov = 0; oY_cov = (canvasH - dH_cov) / 2;
          } else {
            dH_cov = canvasH; dW_cov = canvasH * imgAspect;
            oX_cov = (canvasW - dW_cov) / 2; oY_cov = 0;
          }

          // Contain coordinates
          let dW_con, dH_con, oX_con, oY_con;
          if (canvasAspect > imgAspect) {
            dH_con = canvasH; dW_con = canvasH * imgAspect;
            oX_con = (canvasW - dW_con) / 2; oY_con = 0;
          } else {
            dW_con = canvasW; dH_con = canvasW / imgAspect;
            oX_con = 0; oY_con = (canvasH - dH_con) / 2;
          }

          // At start (fitMix=0), we use contain. As we scroll (fitMix->1), we use cover.
          // For the logo, we add 15% extra padding to contain at the very start for "fit".
          const padding = 0.85; 
          const dW = (dW_con * padding) * (1 - fitMix) + dW_cov * fitMix;
          const dH = (dH_con * padding) * (1 - fitMix) + dH_cov * fitMix;
          const oX = (canvasW - dW) / 2;
          const oY = (canvasH - dH) / 2;

          ctx.drawImage(img, oX, oY, dW, dH);
        };

        // Clear canvas first to avoid contain artifacts
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvasW, canvasH);

        drawFrame(img1, 1);
        if (img2 && img2 !== img1 && img2.complete && img2.naturalWidth > 0 && progress > 0.01) {
          drawFrame(img2, progress);
        }
      }
      requestId = requestAnimationFrame(render);
    };
    requestId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(requestId);
  }, [isLoading, frameIndex]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-black selection:bg-red-600 selection:text-white" style={{ height: `${TOTAL_SCROLL_HEIGHT}vh` }} onClick={initAudio}>
      {/* TOP NAVIGATION / QUICK ACTIONS */}
      <motion.div 
        style={{ 
          opacity: useTransform(smoothProgress, [0.05, 0.10], [0, 1]),
          y: useTransform(smoothProgress, [0.05, 0.10], [-20, 0]),
          pointerEvents: useTransform(smoothProgress, (p) => p > 0.05 ? "auto" : "none")
        }}
        className="fixed top-8 left-8 z-[70] flex items-center gap-2 md:gap-4 px-6 py-3 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-full shadow-2xl"
      >
        <a 
          href="tel:+918010044000" 
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors group"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-600 group-hover:scale-110 transition-transform">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span className="hidden sm:inline">80-100-44000</span>
        </a>

        <div className="w-[1px] h-4 bg-white/10" />

        <a 
          href="/franchise"
          onClick={(e) => e.stopPropagation()}
          className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white bg-red-600 hover:bg-red-500 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all active:scale-95"
        >
          Join Franchise
        </a>

        <a 
          href="/outlets"
          onClick={(e) => e.stopPropagation()}
          className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-300 hover:text-white border border-white/10 hover:border-red-600 rounded-full transition-all"
        >
          Locate Us
        </a>
      </motion.div>

      <div className="fixed top-8 right-8 z-[60] flex flex-col gap-6 items-end">
        {/* EXECUTIVE AUDIO TOGGLE */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            if (!isAudioInitialized) initAudio();
            setIsMuted(!isMuted); 
          }}
          className="group relative flex items-center gap-4 py-2 pl-6 pr-2 bg-zinc-950/20 backdrop-blur-3xl border border-white/5 rounded-full hover:border-red-600/30 transition-all duration-700"
        >
          <div className="flex flex-col items-end pointer-events-none">
            <span className="text-[7px] font-black uppercase tracking-[0.6em] text-zinc-500 mb-0.5 italic">Experience</span>
            <div className="flex items-center gap-2">
              <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-700 ${isMuted ? 'text-zinc-600' : 'text-white'}`}>
                {isMuted ? 'Acoustics Off' : 'Active Audio'}
              </span>
              <div className={`w-1 h-1 rounded-full transition-all duration-1000 shadow-sm ${isMuted ? 'bg-zinc-800' : 'bg-red-600 shadow-[0_0_8px_#dc2626]'}`} />
            </div>
          </div>

          <div className={`
            w-10 h-10 flex items-center justify-center rounded-full transition-all duration-700
            ${isMuted 
              ? 'bg-zinc-900/40 text-zinc-600 border-white/5' 
              : 'bg-white/5 text-white border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]'
            }
            border overflow-hidden group-hover:scale-105 active:scale-95
          `}>
             {isMuted ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
              </svg>
            )}
          </div>
        </button>

        <div className="flex flex-col gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" 
              className="w-10 h-10 flex items-center justify-center bg-zinc-950/20 backdrop-blur-2xl border border-white/5 rounded-full text-zinc-600 hover:text-white hover:border-red-600/30 transition-all group overflow-hidden">
               <div className="group-hover:scale-110 transition-transform scale-75 opacity-50 group-hover:opacity-100">{social.icon}</div>
            </a>
          ))}
        </div>
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-[100] bg-black text-white">
            <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden mb-4">
                <motion.div className="h-full bg-red-600" animate={{ width: `${loadingProgress}%` }} transition={{ type: "spring", stiffness: 50 }} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Priming Mafia Engine: {loadingProgress}%</p>
          </div>
        )}

        <canvas ref={canvasRef} className="w-full h-full object-cover" />

        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center text-center px-6">
          <motion.div 
            className="absolute max-w-4xl"
            style={{ 
              opacity: useTransform(smoothProgress, [0.00, 0.05, 0.12, 0.16], [0, 1, 1, 0]),
              y: useTransform(smoothProgress, [0.00, 0.05], [50, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => (p > 0.00 && p < 0.16) ? "auto" : "none")
            }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-red-600 mb-6 font-primary">The King of the Detailing World</h2>
            <h3 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-none mb-10 text-white">"PERFECTION IS IN <span className="text-red-700">THE DETAIL"</span></h3>
            <p className="text-lg md:text-2xl text-zinc-400 font-bold leading-relaxed max-w-3xl mx-auto italic uppercase tracking-tighter">THE ONE-STOP SOLUTION TO ALL YOUR CAR CARE PROBLEMS. FROM DELHI TO DUBAI, WE STRIVE TO IMPRESS.</p>
            <Link 
              href="/about" 
              onClick={(e) => e.stopPropagation()}
              className="mt-10 inline-block px-10 py-4 bg-zinc-900 border border-zinc-800 text-[10px] font-black uppercase tracking-[0.3em] text-white hover:border-red-600 hover:bg-zinc-950 transition-all rounded-full"
            >
              Learn More About Our Journey
            </Link>
          </motion.div>

          <motion.div 
            className="absolute max-w-5xl"
            style={{ 
              opacity: useTransform(smoothProgress, [0.16, 0.21, 0.28, 0.33], [0, 1, 1, 0]),
              y: useTransform(smoothProgress, [0.16, 0.21], [50, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => (p > 0.16 && p < 0.33) ? "auto" : "none")
            }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-zinc-500 mb-6">Established 1987 — 37 Years of Excellence</h2>
            <h3 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter text-white mb-10 leading-tight">220+ FRANCHISES. <br /> <span className="text-red-700">PAN INDIA LEGACY.</span></h3>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="px-8 py-5 border border-white/10 bg-zinc-950/50 backdrop-blur-md transform -skew-x-12">
                <span className="block transform skew-x-12 text-white font-black uppercase text-lg tracking-widest italic leading-none underline decoration-red-600 underline-offset-8">CEO Mr. Kunal Sethi</span>
              </div>
              <p className="max-w-md text-xs font-black uppercase tracking-widest text-zinc-500 leading-relaxed italic">Accessible. Affordable. Advanced. We are the market leader in Detailing, creating endless opportunities across the subcontinent.</p>
            </div>
          </motion.div>

          <motion.div 
            className="absolute inset-0 flex items-center justify-center px-6 md:px-10 py-20"
            style={{ 
              opacity: useTransform(smoothProgress, [0.33, 0.38, 0.45, 0.50], [0, 1, 1, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => (p > 0.33 && p < 0.50) ? "auto" : "none")
            }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 w-full max-w-7xl h-full max-h-[85vh] overflow-y-auto pr-2 no-scrollbar">
              {[
                { t: "CERAMIC COATING", id: "ceramic-coating", d: "Ultimate 9H hydrophobic shield for long-term gloss." },
                { t: "LABOCOSMETICA", id: "labocosmetica", d: "Elite Italian nanotechnology for surface perfection." },
                { t: "OPTI-COAT", id: "opti-coat", d: "The world's most advanced ceramic technology suite." },
                { t: "PAINT PROTECTION FILM", id: "paint-protection-film", d: "Self-healing TPU shield against chips and scratches." },
                { t: "PPF PROTECTION COATING", id: "ppf-protection-coating", d: "Advanced top-coat for non-yellowing PPF brilliance." },
                { t: "GLASS FILM", id: "window-films", d: "NASA-grade heat rejection and UV protection tech." },
                { t: "BIKE DETAILING", id: "bike-detailing", d: "Precision treatment to expose the machine's character." },
                { t: "CERAMIC WASH", id: "ceramic-wash", d: "Silica-infused maintenance for deep rejuvenation." },
                { t: "STEAM WASH", id: "steam-wash", d: "Non-contact chemical-free deep decontamination." },
                { t: "MAINTENANCE WASH", id: "maintenance-wash", d: "Professional safe-wash for weekly luxury upkeep." },
                { t: "SPRAY-ON PPF / PEELABLE PAINT", id: "clarity-coat", d: "Seamless sprayable protection for total coverage." },
                { t: "DENTING & PAINTING", id: "car-denting-painting", d: "Factory-fresh surface restoration and color matching." },
                { t: "WINDSHIELD PROTECTION", id: "windshield-protection", d: "Optically clear shield against road debris and cracks." }
              ].map((s, i) => (
                <Link 
                    key={s.t}
                    href={`/services/${s.id}`}
                    className="group"
                >
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="bg-zinc-950/60 backdrop-blur-2xl border border-zinc-900 p-4 md:p-6 rounded-2xl flex flex-col justify-center text-left hover:border-red-600 transition-all duration-500 h-full"
                  >
                      <span className="text-[8px] font-black text-red-600/50 mb-2">0{i+1}</span>
                      <h4 className="text-lg md:text-xl font-black italic uppercase tracking-tighter text-white group-hover:text-red-600 mb-2 md:mb-3 transition-colors">{s.t}</h4>
                      <p className="text-[9px] md:text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">{s.d}</p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="absolute w-full max-w-7xl px-4 md:px-10"
            style={{ 
              opacity: useTransform(smoothProgress, [0.50, 0.55, 0.61, 0.66], [0, 1, 1, 0]),
              y: useTransform(smoothProgress, [0.50, 0.55], [50, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => (p > 0.50 && p < 0.66) ? "auto" : "none")
            }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.6em] text-zinc-500 mb-8 md:mb-12 text-center italic">The Elite Arsenal</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
              {[
                { name: "THE BULL MAFIA", id: "the-bull", img: "/packages/bull.png", invert: false },
                { name: "THE ICEMAN MAFIA", id: "the-iceman", img: "/packages/iceman.png", invert: true },
                { name: "THE VIPER MAFIA", id: "the-viper", img: "/packages/viper.png", invert: false },
                { name: "THE WOLF MAFIA", id: "the-wolf", img: "/packages/wolf.png", invert: true },
                { name: "THE SHARK MAFIA", id: "the-shark", img: "/packages/shark.png", invert: true },
                { name: "THE AL CAPONE MAFIA", id: "the-al-capone", img: "/packages/mafia_group.png", crop: "0%" },
                { name: "THE WISE GUY MAFIA", id: "the-wise-guy", img: "/packages/mafia_group.png", crop: "33.33%" },
                { name: "THE PHANTOM MAFIA", id: "the-phantom", img: "/packages/mafia_group.png", crop: "66.66%" },
                { name: "THE GOD FATHER MAFIA", id: "the-god-father", img: "/packages/mafia_group.png", crop: "100%" }
              ].map((pkg) => (
                <Link key={pkg.name} href={`/packages/${pkg.id}`} className="group">
                  <div className="relative flex flex-col items-center justify-center p-6 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[2rem] hover:border-red-600/40 transition-all duration-700 hover:bg-zinc-900/40 min-h-[200px] shadow-2xl">
                    {/* Package Logo Bezel */}
                    <div className="w-20 h-20 md:w-28 md:h-28 mb-6 relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-full border border-white/10 group-hover:border-red-600/30 transition-colors duration-700 shadow-inner" />
                        
                        <div className="relative w-[70%] h-[70%] flex items-center justify-center overflow-hidden">
                          {pkg.crop !== undefined ? (
                            <div 
                              className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-1000 invert brightness-150 contrast-125 mix-blend-screen"
                              style={{ 
                                backgroundImage: `url(${pkg.img})`,
                                backgroundSize: '400% auto',
                                backgroundPosition: `${pkg.crop} 45%`,
                                transform: 'scale(1.4)'
                              }}
                            />
                          ) : (
                            <div className={`w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 ${pkg.invert ? 'invert brightness-150 contrast-125 mix-blend-screen' : ''}`}>
                              <img src={pkg.img} alt={pkg.name} className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-1000" />
                            </div>
                          )}
                        </div>
                    </div>

                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 group-hover:text-white text-center transition-all duration-700 leading-tight italic">
                        {pkg.name}
                    </span>

                    {/* Underline Accent */}
                    <motion.div 
                        className="h-[1px] bg-red-600 mt-3" 
                        initial={{ width: 0 }} 
                        whileHover={{ width: "40%" }} 
                        transition={{ duration: 0.5 }}
                    />

                    {/* Luxury Status Glow */}
                    <div className="absolute -inset-px bg-gradient-to-b from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 rounded-[2rem] transition-opacity duration-1000 pointer-events-none" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* BLOG SECTION — MAFIA INTEL */}
          <motion.div 
            className="absolute w-full max-w-7xl px-10"
            style={{ 
              opacity: useTransform(smoothProgress, [0.66, 0.71, 0.78, 0.83], [0, 1, 1, 0]),
              y: useTransform(smoothProgress, [0.66, 0.71], [50, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => (p > 0.66 && p < 0.83) ? "auto" : "none")
            }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-red-600 mb-4 text-center">The Mafia Intel</h2>
            <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-16 text-center">Expert Tips & <span className="text-zinc-500 underline decoration-red-600 decoration-4">Insights</span></h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  t: "The Detailing Mafia PPF Review", 
                  id: "ppf-review-2026",
                  d: "Complete analysis of pricing and benefits for your vehicle protection in 2026.",
                  tag: "ANALYSIS"
                },
                { 
                  t: "How to Save Fuel With Smart Driving", 
                  id: "fuel-efficiency-guide",
                  d: "A professional's guide on optimizing your eco-footprint and maximizing mileage.",
                  tag: "GUIDE"
                },
                { 
                  t: "Unfiltered Review of The Mafia", 
                  id: "mafia-unfiltered",
                  d: "Why average detailing is no longer sufficient in the rapidly moving era of 2026.",
                  tag: "REVIEW"
                }
              ].map((blog, i) => (
                <Link key={blog.t} href={`/intel/${blog.id}`} className="group">
                  <div className="p-8 bg-zinc-950/50 backdrop-blur-3xl border border-zinc-900 rounded-2xl hover:border-red-600 transition-all h-full">
                     <span className="text-[8px] font-black tracking-widest text-red-600 border border-red-600/30 px-2 py-1 rounded mb-4 inline-block">{blog.tag}</span>
                     <h4 className="text-xl font-black italic uppercase tracking-tighter text-white group-hover:text-red-600 transition-colors mb-4">{blog.t}</h4>
                     <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-relaxed mb-8">{blog.d}</p>
                     
                     <div className="flex items-center gap-2">
                        <span className="text-[8px] font-black uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Read Intel</span>
                        <div className="h-[1px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-red-600 transition-all" />
                     </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="absolute flex flex-col items-center"
            style={{ 
              opacity: useTransform(smoothProgress, [0.83, 0.92, 1], [0, 1, 1]),
              y: useTransform(smoothProgress, [0.83, 0.92], [100, 0]),
              pointerEvents: useTransform(smoothProgress, (p) => p > 0.83 ? "auto" : "none")
            }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-red-600 uppercase italic tracking-tighter shadow-2xl mb-12 leading-none">JOIN THE MAFIA</h2>
            
            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-2xl px-6">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsBookingOpen(true); }}
                className="w-full text-xl text-white font-black uppercase tracking-widest px-12 py-6 bg-red-600 hover:bg-red-500 rounded-xl transition-all cursor-pointer transform active:scale-95"
              >
                Book Your Session
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setIsFranchiseOpen(true); }}
                className="w-full text-xl text-white font-black uppercase tracking-widest px-12 py-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all cursor-pointer"
              >
                Apply For Franchise
              </button>
            </div>
          </motion.div>
        </div>

        {/* INTERACTIVE TIMELINE: Milestone Navigation */}
        <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-50 hidden sm:flex flex-col items-center gap-6 pointer-events-auto">
            <div className="h-80 w-[2px] bg-zinc-900/50 relative">
                <motion.div 
                    className="absolute top-0 w-full bg-red-600 shadow-[0_0_15px_#dc2626]" 
                    style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }} 
                />
                {[
                  { m: 0.08, label: "Mission" }, 
                  { m: 0.25, label: "About" }, 
                  { m: 0.41, label: "Services" }, 
                  { m: 0.58, label: "Arsenal" }, 
                  { m: 0.75, label: "Blog" },
                  { m: 0.92, label: "Join" }
                ].map((item) => (
                    <motion.div 
                        key={item.m} 
                        onClick={() => {
                          if (containerRef.current) {
                            const totalHeight = containerRef.current.scrollHeight;
                            const targetTop = item.m * (totalHeight - window.innerHeight);
                            window.scrollTo({ top: targetTop, behavior: "smooth" });
                          }
                        }}
                        whileHover={{ scale: 2 }}
                        className="absolute w-2 h-2 bg-zinc-800 hover:bg-red-600 rounded-full -left-[3px] cursor-pointer transition-colors group"
                        style={{ top: `${item.m * 100}%` }}
                    >
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-md px-2 py-1 rounded border border-zinc-800 pointer-events-none">
                        <span className="text-[8px] font-black uppercase tracking-widest text-white whitespace-nowrap">{item.label}</span>
                      </div>
                    </motion.div>
                ))}
            </div>
            <div className="[writing-mode:vertical-lr] rotate-180 text-[8px] font-black uppercase tracking-[0.5em] text-zinc-600 italic">Timeline</div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
      </div>

      <AnimatePresence>
        {isBookingOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-10 pointer-events-auto"
            onClick={(e) => { e.stopPropagation(); setIsBookingOpen(false); }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-950 border border-zinc-800 w-full max-w-2xl rounded-3xl p-8 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()} 
            >
              <button 
                onClick={(e) => { e.stopPropagation(); setIsBookingOpen(false); }}
                className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              <div className="mb-8 p-1">
                <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter">Book a Service <span className="text-red-600">Now</span></h2>
                <div className="mt-4 space-y-2 opacity-60">
                  <p className="text-[10px] uppercase tracking-widest font-bold">Head Office: D-120, SECTOR-63, Noida, UP</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold">Email: info@thedetailingmafia.com</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold">Helpline: +91 80-100-44000</p>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Name" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                <input type="tel" placeholder="Contact No" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600" />
                <select className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl p-4 focus:outline-none focus:border-red-600">
                    <option value="" disabled selected>Select State</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                </select>
                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black italic uppercase tracking-widest py-4 rounded-xl transition-colors mt-6 cursor-pointer">
                  Confirm Booking
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FranchiseModal isOpen={isFranchiseOpen} onClose={() => setIsFranchiseOpen(false)} />
    </div>
  );
}
