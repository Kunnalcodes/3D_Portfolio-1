import React from "react";
import { Link } from "react-router-dom";
import { CapabilityMap } from "../components";

const AboutPage = () => {
  return (
    <div className='relative z-0 bg-[#FFFDFD] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-20'>
        {/* Header */}
        <div className='max-w-3xl'>
          <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
            Professional Narrative
          </p>
          <h1 className='text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight'>
            About <span className='text-emerald-gradient'>Kunal Sharma</span>.
          </h1>
          <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
            A software engineer grounded in full-stack architecture, with growing depth across AI services, cloud infrastructure, and application security.
          </p>
        </div>

        {/* Narrative Progression */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div className='p-8 rounded-3xl obsidian-card border border-slate-200/80 space-y-4'>
            <span className='text-xs font-mono text-emerald-700 uppercase tracking-wider font-bold block'>
              01. Foundation
            </span>
            <h3 className='text-xl font-bold text-slate-900'>Computer Science &amp; Full-Stack Systems</h3>
            <p className='text-slate-600 text-sm leading-relaxed'>
              My engineering journey began with low-level systems programming in C and C++, which instilled a deep intuition for memory safety, data structure efficiency, and operating system mechanics. Building database systems from scratch without external abstractions taught me how runtimes truly behave under load.
            </p>
          </div>

          <div className='p-8 rounded-3xl obsidian-card border border-slate-200/80 space-y-4'>
            <span className='text-xs font-mono text-pink-600 uppercase tracking-wider font-bold block'>
              02. Experience
            </span>
            <h3 className='text-xl font-bold text-slate-900'>Building Real Products &amp; Systems</h3>
            <p className='text-slate-600 text-sm leading-relaxed'>
              As a Full-Stack Developer at Thread Security and through independent engineering projects, I transitioned to building end-to-end web applications, resilient REST/WebSocket APIs, relational and NoSQL databases, and multi-role enterprise systems like TSE LMS and Tracklane.
            </p>
          </div>

          <div className='p-8 rounded-3xl obsidian-card border border-slate-200/80 space-y-4'>
            <span className='text-xs font-mono text-pink-600 uppercase tracking-wider font-bold block'>
              03. Expansion
            </span>
            <h3 className='text-xl font-bold text-slate-900'>AI Engineering, Cloud &amp; Security</h3>
            <p className='text-slate-600 text-sm leading-relaxed'>
              Rather than treating AI as a buzzword or novelty, I integrate LLMs, RAG context pipelines, and Model Context Protocol (MCP) tool-calling into decoupled, asynchronous worker systems. Coupled with GCP cloud services, OAuth flows, and evidence-backed vulnerability validation (WEBVITALS), I approach software as a unified, secure system.
            </p>
          </div>

          <div className='p-8 rounded-3xl obsidian-card border border-slate-200/80 space-y-4'>
            <span className='text-xs font-mono text-emerald-700 uppercase tracking-wider font-bold block'>
              04. Direction
            </span>
            <h3 className='text-xl font-bold text-slate-900'>Production-Grade Intelligent Software</h3>
            <p className='text-slate-600 text-sm leading-relaxed'>
              I am focused on building reliable, production-ready software that solves concrete problems for users and organizations. My trajectory is driven by engineering discipline, observable telemetry, continuous learning, and building resilient systems.
            </p>
          </div>
        </div>

        {/* Technical Capability Map */}
        <CapabilityMap />

        {/* CTA */}
        <div className='p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-pink-50/80 via-white to-emerald-50/80 border border-pink-200/70 shadow-card flex flex-col md:flex-row items-center justify-between gap-6'>
          <div>
            <h3 className='text-2xl font-bold text-slate-900'>Interested in discussing architecture or opportunities?</h3>
            <p className='text-slate-600 text-sm mt-1'>I&apos;m always open to discussing high-impact engineering problems.</p>
          </div>
          <Link
            to='/contact'
            className='px-6 py-3.5 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-semibold text-xs sm:text-sm shadow-pink-sm transition-all shrink-0'
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
