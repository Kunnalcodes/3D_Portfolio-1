import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, ShieldCheck, Cpu, Layers, AlertTriangle, ArrowUpRight, HelpCircle } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const ProjectCaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className='fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto'>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className='fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity'
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          className='relative w-full max-w-4xl bg-[#0A0C14] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto'
        >
          {/* Top Header Bar */}
          <div className='p-6 sm:p-8 bg-[#0D0F18] border-b border-white/10 flex items-start justify-between gap-4'>
            <div>
              <div className='flex items-center gap-2 mb-2'>
                <span className='px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold'>
                  {project.label || project.category}
                </span>
                <span className='text-xs font-mono text-gray-500'>
                  Status: {project.status}
                </span>
              </div>
              <h2 className='text-2xl sm:text-4xl font-black text-white tracking-tight'>
                {project.title || project.name}
              </h2>
              {project.role && (
                <p className='text-xs sm:text-sm font-mono text-gray-400 mt-1'>
                  <strong className='text-gray-300'>Engineering Role:</strong> {project.role}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className='w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white flex items-center justify-center hover:bg-white/10 transition-colors shrink-0'
              aria-label='Close case study'
            >
              <X className='w-5 h-5' />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className='p-6 sm:p-8 overflow-y-auto space-y-8'>
            {/* 01 — Context & Problem */}
            <div className='space-y-2'>
              <h3 className='text-sm font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2'>
                <span>01 — Problem & Context</span>
              </h3>
              <p className='text-gray-200 text-sm sm:text-base leading-relaxed'>
                {project.problem}
              </p>
            </div>

            {/* 02 — Overview / Principle */}
            {project.overview && (
              <div className='space-y-2'>
                <h3 className='text-sm font-mono font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2'>
                  <span>02 — Overview & Engineering Scope</span>
                </h3>
                <p className='text-gray-300 text-sm leading-relaxed'>
                  {project.overview}
                </p>
                {project.principle && (
                  <div className='p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-medium italic mt-2'>
                    💡 Principle: "{project.principle}"
                  </div>
                )}
              </div>
            )}

            {/* 03 — Architecture Topology */}
            {project.architectureText && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2'>
                  <span>03 — System Architecture</span>
                </h3>
                <div className='p-4 rounded-xl bg-[#06070B] border border-white/10 font-mono text-xs sm:text-sm text-gray-200 leading-relaxed overflow-x-auto'>
                  {project.architectureText}
                </div>
              </div>
            )}

            {/* Architecture Layers if present (e.g. APIX) */}
            {project.architectureLayers && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2'>
                  <span>03 — Multi-Layer Architecture Breakdown</span>
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                  {project.architectureLayers.map((layer) => (
                    <div key={layer.name} className='p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1.5'>
                      <h4 className='font-bold text-white text-xs'>{layer.name}</h4>
                      <p className='text-emerald-400 font-mono text-[11px]'>{layer.tech}</p>
                      <p className='text-gray-400 text-[11px] leading-relaxed'>{layer.responsibility}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modules / Roles if present (e.g. SECURIN, TSE LMS) */}
            {project.modules && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-blue-400 uppercase tracking-wider'>
                  <span>Active Subsystems & Modules</span>
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                  {project.modules.map((m, idx) => (
                    <div key={idx} className='flex items-center gap-2 p-2.5 rounded-lg bg-white/5 text-xs text-gray-300 font-mono'>
                      <CheckCircle2 className='w-3.5 h-3.5 text-emerald-400 shrink-0' />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 04 — Key Engineering Decisions */}
            {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-emerald-400 uppercase tracking-wider'>
                  <span>04 — Key Engineering Decisions</span>
                </h3>
                <ul className='space-y-2.5'>
                  {project.engineeringDecisions.map((decision, i) => (
                    <li key={i} className='flex items-start gap-3 text-xs sm:text-sm text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5'>
                      <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0'></span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 05 — Security Considerations */}
            {project.securityConsiderations && project.securityConsiderations.length > 0 && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2'>
                  <ShieldCheck className='w-4 h-4' />
                  <span>05 — Security Considerations & Hardening</span>
                </h3>
                <ul className='space-y-2'>
                  {project.securityConsiderations.map((sec, i) => (
                    <li key={i} className='flex items-start gap-2.5 text-xs sm:text-sm text-gray-300'>
                      <ShieldCheck className='w-4 h-4 text-emerald-400 shrink-0 mt-0.5' />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 06 — Outcome */}
            {project.outcome && (
              <div className='p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm space-y-1'>
                <span className='font-mono font-bold text-emerald-400 uppercase tracking-wider'>
                  06 — Concrete Result & Impact:
                </span>
                <p className='text-gray-200 leading-relaxed'>
                  {project.outcome}
                </p>
              </div>
            )}

            {/* 07 — Future Improvements / Planned vs Implemented */}
            {project.futureArchitecture && (
              <div className='p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm space-y-1'>
                <span className='font-mono font-bold text-purple-400 uppercase tracking-wider'>
                  07 — Planned Architecture & Next Steps:
                </span>
                <p className='text-gray-200 leading-relaxed'>
                  {project.futureArchitecture}
                </p>
              </div>
            )}

            {/* Technologies */}
            <div>
              <span className='text-xs font-mono text-gray-500 uppercase tracking-wider block mb-2'>
                Technologies & Tools Used:
              </span>
              <div className='flex flex-wrap gap-2'>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='px-3 py-1 rounded-md bg-[#121522] border border-white/10 text-xs font-mono text-gray-300'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions Bar */}
          <div className='p-4 sm:p-6 bg-[#0D0F18] border-t border-white/10 flex items-center justify-end gap-3'>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs sm:text-sm flex items-center gap-2 border border-white/10 transition-colors'
              >
                <GithubIcon className='w-4 h-4' />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-emerald-sm transition-all'
              >
                <span>Live Deployment</span>
                <ExternalLink className='w-4 h-4' />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectCaseStudyModal;
