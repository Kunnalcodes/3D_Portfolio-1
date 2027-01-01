import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Hero,
  WhatIBuild,
  EngineeringEvolution,
  ProjectGallery,
  SelectedWork,
  ArchitectureLab,
  EngineeringPrinciples,
  HowIThink,
  AiNativeWorkflow,
  CapabilityMap,
} from "../components";
import { ArrowRight, Mail } from "lucide-react";

const Home = () => {
  return (
    <div className='relative z-0 bg-[#FFFDFD] min-h-screen text-slate-900'>
      {/* 01. 3D Hero Workstation */}
      <Hero />

      {/* 02. Disciplines & Live System Topology */}
      <div className='bg-gradient-to-b from-[#FFFDFD] via-[#FDF7FA]/75 to-[#FFFDFD] border-t border-pink-100/70'>
        <WhatIBuild />
      </div>

      {/* 03. Visual Project Gallery */}
      <div className='bg-[#FFFDFD]'>
        <ProjectGallery />
      </div>

      {/* 04. Engineering Evolution Timeline */}
      <div className='bg-[#F8F6FF]/85 border-y border-violet-100/80'>
        <EngineeringEvolution />
      </div>

      {/* 05. Selected Engineering Work & Deep Case Studies */}
      <div className='bg-[#FFFDFD]'>
        <SelectedWork />
      </div>

      {/* 06. Interactive Architecture Lab */}
      <div className='bg-[#FDF7FA]/80 border-y border-pink-100/70'>
        <ArchitectureLab />
      </div>

      {/* 07. Engineering Principles */}
      <div className='bg-[#FFFDFD]'>
        <EngineeringPrinciples />
      </div>

      {/* 08. Diagnostic Scenarios */}
      <div className='bg-[#F8F6FF]/85 border-y border-violet-100/80'>
        <HowIThink />
      </div>

      {/* 09. Engineering Lifecycle */}
      <div className='bg-[#FFFDFD]'>
        <AiNativeWorkflow />
      </div>

      {/* 10. Technical Capability Matrix */}
      <div className='bg-[#FDF7FA]/70 border-t border-pink-100/70'>
        <CapabilityMap />
      </div>

      {/* 11. Direct Contact Callout Section */}
      <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className='p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-pink-50/90 via-white to-violet-50/90 border border-pink-200/70 shadow-card relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8'
        >
          <div className='max-w-2xl space-y-4'>
            <p className='text-[11px] font-mono text-violet-700 font-semibold uppercase tracking-[0.2em]'>
              Direct Connection
            </p>
            <h2 className='text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight'>
              Have a problem <span className='text-brand-gradient'>worth building</span>?
            </h2>
            <p className='text-slate-600 text-base sm:text-lg leading-relaxed'>
              I&apos;m interested in software engineering opportunities, intelligent systems, full-stack products and security-conscious engineering.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-4 shrink-0'>
            <Link
              to='/contact'
              className='px-8 py-4 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm flex items-center gap-2 shadow-pink-sm transition-all hover:scale-[1.02]'
            >
              <Mail className='w-4 h-4' />
              <span>Get In Touch</span>
              <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
