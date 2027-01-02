import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  ArrowUpRight,
  Film,
  ShieldCheck,
  Activity,
  ScanSearch,
  Car,
} from "lucide-react";

const videoSnapshots = [
  {
    id: "thread-security-main",
    index: "01",
    title: "Thread Security Platform",
    shortTitle: "Thread Security Main",
    category: "Live Production · Cybersecurity",
    urlLabel: "threadsecurity.org",
    liveUrl: "https://threadsecurity.org/",
    src: "/Thread%20Security%20Main.mp4",
    poster: "/TSE%20Design.svg",
    icon: "shield",
    accent: "emerald",
    description:
      "Primary platform walkthrough featuring cybersecurity service flows, OAuth 2.0 identity verification, automated scheduling, and Gemini-powered support.",
    tags: ["React", "Node.js", "GCP", "OAuth 2.0", "Gemini AI"],
  },
  {
    id: "tracklane",
    index: "02",
    title: "Tracklane: Live Sporting Analytics",
    shortTitle: "Tracklane",
    category: "Full-Stack · Sports Analytics",
    urlLabel: "tracklane · local walkthrough",
    liveUrl: null,
    src: "/Tracklane.mp4",
    poster: null,
    icon: "activity",
    accent: "violet",
    description:
      "Screen walkthrough of the unified sports analytics hub spanning Cricket, Football, and F1 with real-time data feeds, dynamic stat views, and smart insights.",
    tags: ["React", "Node.js", "Python", "Pandas", "Analytics"],
  },
  {
    id: "webvitals",
    index: "03",
    title: "WebVitals: Evidence-Backed Security Scanner",
    shortTitle: "WebVitals",
    category: "Security · Audit Platform",
    urlLabel: "webvitals.kunnalcodes.com",
    liveUrl: "https://webvitals.kunnalcodes.com/",
    src: "/WebVitals.mp4",
    poster: "/projects/webvitals.png",
    icon: "scan",
    accent: "emerald",
    description:
      "Live walkthrough of the evidence-backed website security scanner auditing HTTP, TLS, headers, DNS, SEO, and technology stacks without speculative noise.",
    tags: ["AppSec", "TLS Probing", "VAPT", "Node.js", "React"],
  },
  {
    id: "whitecabz",
    index: "04",
    title: "WhiteCabz: Vehicle & Cab Booking",
    shortTitle: "WhiteCabz",
    category: "Live Production · Fleet Platform",
    urlLabel: "whitecabz.com",
    liveUrl: "https://whitecabz.com/",
    src: "/Whitecabz.mp4",
    poster: null,
    icon: "car",
    accent: "violet",
    description:
      "End-to-end walkthrough of the intercity cab and vehicle booking portal featuring route fare calculation, fleet discovery, and responsive booking flows.",
    tags: ["React", "Node.js", "Express", "Fleet UI", "Booking"],
  },
];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const getIcon = (type) => {
  switch (type) {
    case "shield":
      return <ShieldCheck className='w-4 h-4 text-emerald-400' />;
    case "activity":
      return <Activity className='w-4 h-4 text-violet-400' />;
    case "scan":
      return <ScanSearch className='w-4 h-4 text-emerald-400' />;
    case "car":
      return <Car className='w-4 h-4 text-violet-400' />;
    default:
      return <Film className='w-4 h-4 text-emerald-400' />;
  }
};

const WorkVideoShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(null);

  const activeItem = videoSnapshots[activeIndex];
  const isViolet = activeItem.accent === "violet";
  const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  // Reset playback state when switching snapshots
  useEffect(() => {
    setCurrentTime(0);
    setDuration(0);
    setIsLoaded(false);
    setIsPlaying(false);
  }, [activeIndex]);

  // Auto-pause video when scrolled out of view to keep performance smooth
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const handleRestart = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    try {
      await video.play();
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const handleFullscreen = useCallback(() => {
    const target = containerRef.current || videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      target.requestFullscreen?.();
    }
  }, []);

  const handleSeek = useCallback(
    (e) => {
      const bar = progressRef.current;
      const video = videoRef.current;
      if (!bar || !video || !duration) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const newTime = ratio * duration;
      video.currentTime = newTime;
      setCurrentTime(newTime);
    },
    [duration]
  );

  const handleSelectSnapshot = (idx) => {
    if (idx === activeIndex) {
      togglePlay();
      return;
    }
    setActiveIndex(idx);
  };

  return (
    <div ref={sectionRef} className='mt-14 relative'>
      {/* Header Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6'
      >
        <div>
          <p className='text-[11px] font-mono text-violet-400 uppercase tracking-[0.22em] font-semibold mb-2 flex items-center gap-2'>
            <Film className='w-3.5 h-3.5 text-emerald-400' />
            <span>Landscape Video Snapshots</span>
          </p>
          <h3 className='text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight'>
            Work in <span className='text-brand-gradient'>motion</span>.
          </h3>
        </div>
        <p className='text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed'>
          Full-width widescreen recordings captured directly from live deployments and local builds. Select a snapshot below to play.
        </p>
      </motion.div>

      {/* Main Obsidian Browser-Framed Landscape Stage */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className='rounded-3xl obsidian-card border border-white/10 overflow-hidden relative shadow-[0_24px_80px_-20px_rgba(0,0,0,0.8)]'
      >
        {/* Ambient Accent Glow */}
        <div
          className={`pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full blur-[110px] opacity-25 transition-colors duration-700 ${
            isViolet ? "bg-violet-500" : "bg-emerald-500"
          }`}
        />
        <div
          className={`pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full blur-[110px] opacity-20 transition-colors duration-700 ${
            isViolet ? "bg-emerald-500" : "bg-violet-500"
          }`}
        />

        {/* Top Browser Chrome Bar */}
        <div className='relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#070911]/90 backdrop-blur-md'>
          <div className='flex items-center gap-2 shrink-0'>
            <span className='w-2.5 h-2.5 rounded-full bg-rose-500/80' />
            <span className='w-2.5 h-2.5 rounded-full bg-amber-400/80' />
            <span className='w-2.5 h-2.5 rounded-full bg-emerald-400/80' />
          </div>

          <div className='flex-1 max-w-md mx-auto flex items-center justify-center gap-2 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300 truncate'>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isPlaying
                  ? "bg-emerald-400 animate-pulse"
                  : isViolet
                  ? "bg-violet-400"
                  : "bg-emerald-400"
              }`}
            />
            <span className='truncate'>{activeItem.urlLabel}</span>
          </div>

          <div className='flex items-center gap-2 shrink-0'>
            <span className='hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest text-slate-400'>
              {activeItem.index} / 0{videoSnapshots.length}
            </span>
            {activeItem.liveUrl && (
              <a
                href={activeItem.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-[11px] font-mono text-slate-200 hover:text-emerald-300 transition-colors'
                aria-label={`Open ${activeItem.title} live site`}
              >
                <span className='hidden sm:inline'>Live</span>
                <ArrowUpRight className='w-3.5 h-3.5' />
              </a>
            )}
          </div>
        </div>

        {/* 16:9 Landscape Cinema Viewport */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className='relative w-full aspect-video bg-[#040508] overflow-hidden group select-none'
        >
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeItem.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='w-full h-full relative'
            >
              <video
                ref={videoRef}
                src={activeItem.src}
                poster={activeItem.poster || undefined}
                preload='metadata'
                muted={isMuted}
                loop
                playsInline
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => {
                  setDuration(e.currentTarget.duration || 0);
                  setIsLoaded(true);
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                className='w-full h-full object-contain bg-[#040508] cursor-pointer'
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Top/Bottom Vignette for Legible Controls */}
          <div className='pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-opacity duration-300 ${
              !isPlaying || isHovering ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Center Play Button Overlay when Paused */}
          <AnimatePresence>
            {!isPlaying && (
              <motion.button
                type='button'
                onClick={togglePlay}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.2 }}
                aria-label={`Play ${activeItem.title} video snapshot`}
                className='absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/30 hover:bg-black/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
              >
                <span
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border backdrop-blur-md transition-transform duration-300 hover:scale-105 shadow-[0_0_40px_rgba(16,185,129,0.28)] ${
                    isViolet
                      ? "bg-violet-500/20 border-violet-400/60 text-white"
                      : "bg-emerald-500/20 border-emerald-400/60 text-white"
                  }`}
                >
                  <Play className='w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1' />
                </span>
                <span className='px-3.5 py-1 rounded-full bg-black/65 border border-white/15 backdrop-blur-md text-[11px] font-mono text-slate-200 tracking-wider uppercase'>
                  Play Walkthrough {isLoaded && duration > 0 ? `· ${formatTime(duration)}` : ""}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Bottom Custom Transport Bar */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-4 sm:px-6 pb-4 pt-2 transition-opacity duration-300 ${
              !isPlaying || isHovering ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Interactive Progress Bar */}
            <div
              ref={progressRef}
              onClick={handleSeek}
              role='slider'
              tabIndex={0}
              aria-label='Video playback progress'
              aria-valuemin={0}
              aria-valuemax={Math.round(duration || 0)}
              aria-valuenow={Math.round(currentTime || 0)}
              onKeyDown={(e) => {
                const video = videoRef.current;
                if (!video || !duration) return;
                if (e.key === "ArrowRight") video.currentTime = Math.min(duration, video.currentTime + 5);
                if (e.key === "ArrowLeft") video.currentTime = Math.max(0, video.currentTime - 5);
              }}
              className='w-full h-1.5 rounded-full bg-white/15 hover:h-2 transition-all cursor-pointer mb-3 overflow-hidden'
            >
              <div
                className={`h-full rounded-full transition-[width] duration-100 ${
                  isViolet
                    ? "bg-gradient-to-r from-violet-400 to-emerald-400"
                    : "bg-gradient-to-r from-emerald-400 to-violet-400"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className='flex items-center justify-between gap-3'>
              <div className='flex items-center gap-2 sm:gap-3'>
                <button
                  type='button'
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className='w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
                >
                  {isPlaying ? <Pause className='w-4 h-4' /> : <Play className='w-4 h-4 ml-0.5' />}
                </button>
                <button
                  type='button'
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className='w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
                >
                  {isMuted ? <VolumeX className='w-4 h-4' /> : <Volume2 className='w-4 h-4' />}
                </button>
                <button
                  type='button'
                  onClick={handleRestart}
                  aria-label='Restart video'
                  className='w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
                >
                  <RotateCcw className='w-3.5 h-3.5' />
                </button>
                <span className='text-[11px] font-mono text-slate-300 tabular-nums'>
                  {formatTime(currentTime)} <span className='text-slate-500'>/</span> {formatTime(duration)}
                </span>
              </div>

              <button
                type='button'
                onClick={handleFullscreen}
                aria-label='Toggle fullscreen'
                className='w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
              >
                <Maximize2 className='w-3.5 h-3.5' />
              </button>
            </div>
          </div>
        </div>

        {/* Active Snapshot Metadata Strip */}
        <div className='relative z-10 p-6 sm:p-8 border-t border-white/10 bg-[#080A12]/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6'>
          <div className='space-y-2 max-w-2xl'>
            <div className='flex flex-wrap items-center gap-2.5'>
              <span
                className={`text-[11px] font-mono font-semibold uppercase tracking-[0.2em] ${
                  isViolet ? "text-violet-400" : "text-emerald-400"
                }`}
              >
                {activeItem.category}
              </span>
            </div>
            <h4 className='text-xl sm:text-2xl font-bold text-white tracking-tight'>
              {activeItem.title}
            </h4>
            <p className='text-slate-400 text-xs sm:text-sm leading-relaxed'>
              {activeItem.description}
            </p>
          </div>

          <div className='flex flex-col sm:items-end gap-4 shrink-0'>
            <div className='flex flex-wrap gap-1.5 lg:justify-end'>
              {activeItem.tags.map((tag) => (
                <span
                  key={tag}
                  className='text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300'
                >
                  {tag}
                </span>
              ))}
            </div>
            {activeItem.liveUrl && (
              <a
                href={activeItem.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-mono shadow-emerald-sm transition-all w-fit'
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className='w-3.5 h-3.5' />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* Selector Strip for the Landscape Snapshots */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5'>
        {videoSnapshots.map((item, idx) => {
          const isActive = idx === activeIndex;
          const itemIsViolet = item.accent === "violet";
          return (
            <button
              key={item.id}
              type='button'
              onClick={() => handleSelectSnapshot(idx)}
              className={`relative text-left p-5 rounded-2xl border transition-all duration-300 overflow-hidden group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                isActive
                  ? itemIsViolet
                    ? "bg-[#0E1120] border-violet-400/60 shadow-[0_12px_36px_-18px_rgba(139,92,246,0.55)]"
                    : "bg-[#0D1418] border-emerald-400/60 shadow-[0_12px_36px_-18px_rgba(16,185,129,0.5)]"
                  : "obsidian-card border-white/10 hover:border-white/25"
              }`}
            >
              {/* Active Top Indicator */}
              {isActive && (
                <motion.div
                  layoutId='activeVideoIndicator'
                  className={`absolute top-0 left-0 right-0 h-[2.5px] ${
                    itemIsViolet
                      ? "bg-gradient-to-r from-violet-400 to-emerald-400"
                      : "bg-gradient-to-r from-emerald-400 to-violet-400"
                  }`}
                />
              )}

              <div className='flex items-start justify-between gap-3'>
                <div className='flex items-center gap-3 min-w-0'>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                      itemIsViolet
                        ? "bg-violet-500/10 border-violet-500/25"
                        : "bg-emerald-500/10 border-emerald-500/25"
                    }`}
                  >
                    {getIcon(item.icon)}
                  </div>
                  <div className='min-w-0'>
                    <span className='block text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400'>
                      Snapshot {item.index}
                    </span>
                    <p
                      className={`text-sm font-bold truncate transition-colors ${
                        isActive ? "text-white" : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {item.shortTitle}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    isActive
                      ? itemIsViolet
                        ? "bg-violet-500/20 border-violet-400/50 text-violet-300"
                        : "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                      : "bg-white/[0.04] border-white/10 text-slate-400 group-hover:text-white"
                  }`}
                >
                  {isActive && isPlaying ? (
                    <Pause className='w-3 h-3' />
                  ) : (
                    <Play className='w-3 h-3 ml-0.5' />
                  )}
                </span>
              </div>

              <p className='text-[11px] font-mono text-slate-400 mt-3 truncate'>
                {item.category}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default WorkVideoShowcase;
