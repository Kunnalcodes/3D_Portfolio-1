import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";
import { ArrowRight, Code2, Network } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className='relative w-full h-screen mx-auto overflow-hidden bg-tech-grid bg-[#08090E]'>
      {/* Luminous atmospheric spotlights */}
      <div className='absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none' />
      <div className='absolute bottom-0 left-0 w-[480px] h-[480px] rounded-full bg-violet-500/10 blur-[120px] pointer-events-none' />

      {/* Editorial Content Overlay */}
      <div className='absolute inset-0 top-[105px] sm:top-[120px] max-w-7xl mx-auto px-6 sm:px-12 flex flex-row items-start gap-5 pointer-events-none z-10'>
        {/* Accent indicator line */}
        <div className='flex flex-col justify-center items-center mt-4 pointer-events-auto'>
          <div className='w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-[0_0_16px_#10B981]' />
          <div className='w-[2px] sm:h-72 h-36 bg-gradient-to-b from-emerald-400 via-violet-500/60 to-transparent mt-1' />
        </div>

        <div className='pointer-events-auto max-w-2xl'>
          {/* Clean editorial eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className='text-[11px] sm:text-xs font-mono font-semibold tracking-[0.22em] uppercase text-emerald-400 mb-2.5'
          >
            {personalInfo.eyebrow}
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className='text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]'
          >
            Hi, I&apos;m <span className='text-brand-gradient drop-shadow-[0_0_24px_rgba(16,185,129,0.25)]'>Kunal</span>. Building intelligent systems.
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className='text-slate-300 text-sm sm:text-lg mt-4 leading-relaxed max-w-xl'
          >
            {personalInfo.supportingCopy}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className='mt-7 flex flex-wrap items-center gap-3.5'
          >
            <Link
              to='/work'
              className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-emerald-sm hover:scale-[1.02] transition-all'
            >
              <Code2 className='w-4 h-4' />
              <span>Explore My Work</span>
              <ArrowRight className='w-4 h-4' />
            </Link>

            <Link
              to='/engineering'
              className='px-6 py-3 rounded-full bg-[#121524]/90 hover:bg-[#191E33] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 border border-white/15 hover:border-violet-400/50 backdrop-blur-md transition-all'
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

      {/* 3D Interactive Desktop Computer Model */}
      <ComputersCanvas />

      {/* Scroll Down Indicator */}
      <div className='absolute xs:bottom-8 bottom-24 w-full flex justify-center items-center z-10 pointer-events-none'>
        <a href='#gallery' className='pointer-events-auto' aria-label='Scroll down'>
          <div className='w-[28px] h-[50px] rounded-full border-2 border-emerald-400/40 flex justify-center items-start p-1.5 backdrop-blur-sm bg-black/40 hover:border-emerald-400 transition-colors'>
            <motion.div
              animate={{
                y: [0, 18, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
