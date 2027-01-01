import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";
import { ArrowRight, Code2, Network } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className='relative w-full h-screen min-h-[680px] mx-auto overflow-hidden bg-tech-grid bg-[#08090E]'>
      {/* Luminous atmospheric spotlights */}
      <div className='absolute -top-28 right-[-80px] w-[620px] h-[620px] rounded-full bg-emerald-500/12 blur-[130px] pointer-events-none' />
      <div className='absolute bottom-[-60px] left-[-80px] w-[520px] h-[520px] rounded-full bg-violet-500/12 blur-[130px] pointer-events-none' />

      {/* Subtle top-edge horizon sheen */}
      <div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent pointer-events-none' />

      {/* Editorial Content Overlay */}
      <div className='absolute inset-0 top-[96px] sm:top-[116px] max-w-7xl mx-auto px-6 sm:px-12 flex flex-row items-start gap-5 sm:gap-6 pointer-events-none z-10'>
        {/* Vertical light rail */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className='flex flex-col justify-center items-center mt-3 origin-top pointer-events-auto'
        >
          <div className='w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-[0_0_18px_#10B981]' />
          <div className='w-[2px] sm:h-72 h-36 bg-gradient-to-b from-emerald-400 via-violet-500/70 to-transparent mt-1' />
        </motion.div>

        <div className='pointer-events-auto max-w-2xl'>
          {/* Clean editorial eyebrow */}
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className='text-[11px] sm:text-xs font-mono font-semibold tracking-[0.24em] uppercase text-emerald-400 mb-3'
          >
            {personalInfo.eyebrow}
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className='text-4xl sm:text-6xl lg:text-[64px] font-black text-white tracking-tight leading-[1.06]'
          >
            Hi, I&apos;m <span className='text-brand-gradient drop-shadow-[0_0_28px_rgba(16,185,129,0.28)]'>Kunal</span>.
            <br className='hidden sm:block' /> Building intelligent systems.
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className='text-slate-300 text-sm sm:text-lg mt-4 leading-relaxed max-w-xl'
          >
            {personalInfo.supportingCopy}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className='mt-7 flex flex-wrap items-center gap-3.5'
          >
            <Link
              to='/work'
              className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-emerald-sm hover:scale-[1.03] transition-all'
            >
              <Code2 className='w-4 h-4' />
              <span>Explore My Work</span>
              <ArrowRight className='w-4 h-4' />
            </Link>

            <Link
              to='/engineering'
              className='px-6 py-3 rounded-full bg-[#121524]/90 hover:bg-[#1A1F36] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 border border-white/15 hover:border-violet-400/50 backdrop-blur-md transition-all'
            >
              <Network className='w-4 h-4 text-violet-400' />
              <span>View Engineering</span>
            </Link>

            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-3 rounded-full text-slate-400 hover:text-emerald-300 text-xs sm:text-sm font-mono flex items-center gap-2 transition-colors'
            >
              <GithubIcon className='w-4 h-4' />
              <span>GitHub ↗</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* 3D Animated Traveling Desktop Computer Model */}
      <ComputersCanvas />

      {/* Bottom Scroll Down Indicator */}
      <div className='absolute bottom-7 w-full flex flex-col items-center gap-2 z-10 pointer-events-none'>
        <a href='#gallery' className='pointer-events-auto flex flex-col items-center gap-2 group' aria-label='Scroll down'>
          <div className='w-[26px] h-[46px] rounded-full border-2 border-emerald-400/40 flex justify-center items-start p-1.5 backdrop-blur-sm bg-black/40 group-hover:border-emerald-400 transition-colors'>
            <motion.div
              animate={{
                y: [0, 16, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]'
            />
          </div>
          <span className='text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 group-hover:text-emerald-400 transition-colors'>
            Scroll to explore
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
