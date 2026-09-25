import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";
import { ArrowRight, Code2, Sparkles, Network } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className='relative w-full h-screen mx-auto overflow-hidden bg-tech-grid'>
      {/* Editorial Content Overlay */}
      <div
        className='absolute inset-0 top-[105px] sm:top-[120px] max-w-7xl mx-auto px-6 sm:px-12 flex flex-row items-start gap-5 pointer-events-none z-10'
      >
        {/* Glowing visual indicator line */}
        <div className='flex flex-col justify-center items-center mt-5 pointer-events-auto'>
          <div className='w-5 h-5 rounded-full bg-emerald-400 shadow-[0_0_15px_#10B981]' />
          <div className='w-1 sm:h-80 h-40 bg-gradient-to-b from-emerald-400 via-purple-500/50 to-transparent' />
        </div>

        <div className='pointer-events-auto max-w-2xl'>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3 backdrop-blur-md'
          >
            <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse'></span>
            <span>{personalInfo.eyebrow}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]'
          >
            Hi, I'm <span className='text-emerald-gradient drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]'>Kunal</span> — Building intelligent systems.
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-secondary text-sm sm:text-lg mt-3 leading-relaxed max-w-xl'
          >
            {personalInfo.supportingCopy}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className='mt-6 flex flex-wrap items-center gap-3.5'
          >
            <Link
              to='/work'
              className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-emerald-sm hover:scale-105 transition-all'
            >
              <Code2 className='w-4 h-4' />
              <span>Explore My Work</span>
              <ArrowRight className='w-4 h-4' />
            </Link>

            <Link
              to='/engineering'
              className='px-6 py-3 rounded-full bg-[#121522]/90 hover:bg-[#1A1E30] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 border border-white/10 hover:border-emerald-500/40 backdrop-blur-md transition-all'
            >
              <Network className='w-4 h-4 text-emerald-400' />
              <span>View Engineering</span>
            </Link>

            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-3 rounded-full text-gray-400 hover:text-white text-xs sm:text-sm font-mono flex items-center gap-2 transition-colors'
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
        <a href='#work' className='pointer-events-auto' aria-label='Scroll to work'>
          <div className='w-[30px] h-[54px] rounded-2xl border-2 border-emerald-500/40 flex justify-center items-start p-1.5 backdrop-blur-sm bg-black/40 hover:border-emerald-400 transition-colors'>
            <motion.div
              animate={{
                y: [0, 20, 0],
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
