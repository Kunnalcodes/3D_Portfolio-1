import React from "react";
import { Link } from "react-router-dom";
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
import { personalInfo } from "../constants";
import { ArrowRight, Mail, Sparkles, Code2, Globe } from "lucide-react";

const Home = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen text-[#F1F5F9]'>
      {/* 01 — 3D Hero Workstation & AI-Native Positioning */}
      <Hero />

      {/* 02 — Disciplines & Live System Topology */}
      <WhatIBuild />

      {/* 03 — Visual Project Gallery */}
      <ProjectGallery />

      {/* 04 — Engineering Evolution Timeline */}
      <EngineeringEvolution />

      {/* 05 — Selected Engineering Work & Deep Case Studies */}
      <SelectedWork />

      {/* 06 — Interactive Architecture Lab */}
      <ArchitectureLab />

      {/* 07 — Engineering Principles ("Things I Optimize For") */}
      <EngineeringPrinciples />

      {/* 08 — "How I Think" Diagnostic Scenarios */}
      <HowIThink />

      {/* 09 — AI-Native Engineering Lifecycle */}
      <AiNativeWorkflow />

      {/* 10 — Technical Capability Matrix */}
      <CapabilityMap />

      {/* 11 — Direct Contact Callout Section */}
      <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
        <div className='p-8 sm:p-14 rounded-3xl bg-[#0D0F18] border border-white/15 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8'>
          <div className='max-w-2xl space-y-4'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider'>
              <span>Direct Connection</span>
            </div>
            <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
              Have a problem <span className='text-emerald-gradient'>worth building</span>?
            </h2>
            <p className='text-secondary text-base sm:text-lg leading-relaxed'>
              I'm interested in software engineering opportunities, intelligent systems, full-stack products and security-conscious engineering.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-4 shrink-0'>
            <Link
              to='/contact'
              className='px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-sm flex items-center gap-2 shadow-emerald-sm transition-all hover:scale-105'
            >
              <Mail className='w-4 h-4' />
              <span>Get In Touch</span>
              <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
