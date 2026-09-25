import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";
import { CapabilityMap } from "../components";
import { User, Code2, ArrowRight, ShieldCheck, Cpu, Terminal, Compass, Layers } from "lucide-react";

const AboutPage = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-20'>
        {/* Header */}
        <div className='max-w-3xl'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
            <User className='w-3.5 h-3.5' />
            <span>Professional Narrative</span>
          </div>
          <h1 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
            About <span className='text-emerald-gradient'>Kunal Sharma</span>.
          </h1>
          <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
            An AI-Native Software Engineer grounded in full-stack architecture, with growing depth across AI services, cloud infrastructure, and application security.
          </p>
        </div>

        {/* Narrative Progression: Foundation -> Experience -> Expansion -> Direction */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* 01 — Foundation */}
          <div className='p-8 rounded-3xl obsidian-card border border-white/10 space-y-4'>
            <div className='flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold'>
              <span>01 — Foundation</span>
            </div>
            <h3 className='text-xl font-bold text-white'>Computer Science + Full-Stack Systems</h3>
            <p className='text-gray-300 text-sm leading-relaxed'>
              My engineering journey began with low-level systems programming in C and C++, which instilled a deep intuition for memory safety, data structure efficiency, and operating system mechanics. Building database systems from scratch without external abstractions taught me how runtimes truly behave under load.
            </p>
          </div>

          {/* 02 — Experience */}
          <div className='p-8 rounded-3xl obsidian-card border border-white/10 space-y-4'>
            <div className='flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider font-bold'>
              <span>02 — Experience</span>
            </div>
            <h3 className='text-xl font-bold text-white'>Building Real Products & Systems</h3>
            <p className='text-gray-300 text-sm leading-relaxed'>
              As a Full-Stack Developer at Thread Security and through independent engineering projects, I transitioned to building end-to-end web applications, resilient REST/WebSocket APIs, relational and NoSQL databases, and multi-role enterprise systems like TSE LMS and Tracklane.
            </p>
          </div>

          {/* 03 — Expansion */}
          <div className='p-8 rounded-3xl obsidian-card border border-white/10 space-y-4'>
            <div className='flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider font-bold'>
              <span>03 — Expansion</span>
            </div>
            <h3 className='text-xl font-bold text-white'>AI Engineering, Cloud & Security</h3>
            <p className='text-gray-300 text-sm leading-relaxed'>
              Rather than treating AI as a buzzword or novelty, I integrate LLMs, RAG context pipelines, and Model Context Protocol (MCP) tool-calling into decoupled, asynchronous worker systems. Coupled with GCP cloud services, OAuth flows, and evidence-backed vulnerability validation (SECURIN), I approach software as a unified, secure system.
            </p>
          </div>

          {/* 04 — Direction */}
          <div className='p-8 rounded-3xl obsidian-card border border-white/10 space-y-4'>
            <div className='flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold'>
              <span>04 — Direction</span>
            </div>
            <h3 className='text-xl font-bold text-white'>Production-Grade Intelligent Software</h3>
            <p className='text-gray-300 text-sm leading-relaxed'>
              I am focused on building reliable, production-ready software that solves concrete problems for users and organizations. My trajectory is driven by engineering discipline, observable telemetry, continuous learning, and pushing the boundaries of what AI-native development can achieve.
            </p>
          </div>
        </div>

        {/* Technical Capability Map */}
        <CapabilityMap />

        {/* CTA */}
        <div className='p-8 sm:p-12 rounded-3xl bg-[#0D0F18] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6'>
          <div>
            <h3 className='text-2xl font-bold text-white'>Interested in discussing architecture or opportunities?</h3>
            <p className='text-secondary text-sm mt-1'>I'm always open to discussing high-impact engineering problems.</p>
          </div>
          <Link
            to='/contact'
            className='px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs sm:text-sm shadow-emerald-sm transition-all shrink-0'
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
