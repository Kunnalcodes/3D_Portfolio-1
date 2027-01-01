import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CapabilityMap } from "../components";

const narrativeChapters = [
  {
    step: "01. Foundation",
    title: "Computer Science & Full-Stack Systems",
    accent: "violet",
    body: "My engineering journey began with low-level systems programming in C and C++, which instilled a deep intuition for memory safety, data structure efficiency, and operating system mechanics. Building database systems from scratch without external abstractions taught me how runtimes truly behave under load.",
  },
  {
    step: "02. Experience",
    title: "Building Real Products & Systems",
    accent: "pink",
    body: "As a Full-Stack Developer at Thread Security and through independent engineering projects, I transitioned to building end-to-end web applications, resilient REST/WebSocket APIs, relational and NoSQL databases, and multi-role enterprise systems like TSE LMS and Tracklane.",
  },
  {
    step: "03. Expansion",
    title: "AI Engineering, Cloud & Security",
    accent: "pink",
    body: "Rather than treating AI as a buzzword or novelty, I integrate LLMs, RAG context pipelines, and Model Context Protocol (MCP) tool-calling into decoupled, asynchronous worker systems. Coupled with GCP cloud services, OAuth flows, and evidence-backed vulnerability validation (SECURIN), I approach software as a unified, secure system.",
  },
  {
    step: "04. Direction",
    title: "Production-Grade Intelligent Software",
    accent: "violet",
    body: "I am focused on building reliable, production-ready software that solves concrete problems for users and organizations. My trajectory is driven by engineering discipline, observable telemetry, continuous learning, and building resilient systems.",
  },
];

const AboutPage = () => {
  return (
    <div className='relative z-0 bg-[#FFFDFD] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-20'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='max-w-3xl'
        >
          <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
            Professional Narrative
          </p>
          <h1 className='text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight'>
            About <span className='text-brand-gradient'>Kunal Sharma</span>.
          </h1>
          <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
            A software engineer grounded in full-stack architecture, with growing depth across AI services, cloud infrastructure, and application security.
          </p>
        </motion.div>

        {/* Sequential Narrative Progression */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {narrativeChapters.map((chapter, idx) => {
            const isPink = chapter.accent === "pink";
            return (
              <motion.div
                key={chapter.step}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: idx * 0.1,
                }}
                whileHover={{ y: -4 }}
                className='relative p-8 rounded-3xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-colors space-y-4 overflow-hidden'
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.15 + idx * 0.1 }}
                  className={`absolute top-0 left-0 right-0 h-[3px] origin-left ${
                    isPink
                      ? "bg-gradient-to-r from-pink-500 to-violet-500"
                      : "bg-gradient-to-r from-violet-600 to-pink-500"
                  }`}
                />
                <span className={`text-xs font-mono uppercase tracking-wider font-bold block ${isPink ? "text-pink-600" : "text-violet-700"}`}>
                  {chapter.step}
                </span>
                <h3 className='text-xl font-bold text-slate-900'>{chapter.title}</h3>
                <p className='text-slate-600 text-sm leading-relaxed'>
                  {chapter.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Technical Capability Map */}
        <CapabilityMap />

        {/* CTA */}
        <div className='p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-pink-50/80 via-white to-violet-50/80 border border-pink-200/70 shadow-card flex flex-col md:flex-row items-center justify-between gap-6'>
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
