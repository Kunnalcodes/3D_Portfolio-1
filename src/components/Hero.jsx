import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";
import { ArrowRight, Code2, Network } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className='relative w-full h-screen mx-auto overflow-hidden bg-tech-grid bg-[#FFFDFD]'>
      {/* Soft atmospheric pink & green ambient wash */}
      <div className='absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-pink-200/30 blur-3xl pointer-events-none' />
      <div className='absolute bottom-10 left-0 w-[420px] h-[420px] rounded-full bg-emerald-100/40 blur-3xl pointer-events-none' />

      {/* Editorial Content Overlay */}
      <div className='absolute inset-0 top-[105px] sm:top-[120px] max-w-7xl mx-auto px-6 sm:px-12 flex flex-row items-start gap-5 pointer-events-none z-10'>
        {/* Editorial accent line */}
        <div className='flex flex-col justify-center items-center mt-4 pointer-events-auto'>
          <div className='w-3.5 h-3.5 rounded-full bg-pink-600 ring-4 ring-pink-100' />
          <div className='w-[2px] sm:h-72 h-36 bg-gradient-to-b from-pink-500 via-emerald-500/60 to-transparent mt-1' />
        </div>

        <div className='pointer-events-auto max-w-2xl'>
          {/* Clean editorial eyebrow without pill badge */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className='text-[11px] sm:text-xs font-mono font-semibold tracking-[0.2em] uppercase text-pink-600 mb-2'
          >
            {personalInfo.eyebrow}
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className='text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]'
          >
            Hi, I&apos;m <span className='text-emerald-gradient'>Kunal</span>. Building intelligent systems.
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className='text-slate-600 text-sm sm:text-lg mt-4 leading-relaxed max-w-xl'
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
              className='px-6 py-3 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-pink-sm hover:scale-[1.02] transition-all'
            >
              <Code2 className='w-4 h-4' />
              <span>Explore My Work</span>
              <ArrowRight className='w-4 h-4' />
            </Link>

            <Link
              to='/engineering'
              className='px-6 py-3 rounded-full bg-white hover:bg-emerald-50 text-slate-800 font-semibold text-xs sm:text-sm flex items-center gap-2 border border-slate-200 hover:border-emerald-300 shadow-sm transition-all'
            >
              <Network className='w-4 h-4 text-emerald-600' />
              <span>View Engineering</span>
            </Link>

            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-3 rounded-full text-slate-600 hover:text-pink-600 text-xs sm:text-sm font-mono flex items-center gap-2 transition-colors'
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
          <div className='w-[28px] h-[50px] rounded-full border-2 border-pink-300 flex justify-center items-start p-1.5 backdrop-blur-sm bg-white/80 hover:border-emerald-500 transition-colors shadow-sm'>
            <motion.div
              animate={{
                y: [0, 18, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-2 h-2 rounded-full bg-pink-600 mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
