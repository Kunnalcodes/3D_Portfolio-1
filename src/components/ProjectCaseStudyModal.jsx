import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, ShieldCheck } from "lucide-react";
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
          className='fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity'
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          className='relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto'
        >
          {/* Top Header Bar */}
          <div className='p-6 sm:p-8 bg-gradient-to-r from-pink-50/80 via-white to-emerald-50/80 border-b border-slate-200 flex items-start justify-between gap-4'>
            <div>
              <div className='flex items-center gap-3 mb-2'>
                <span className='text-xs font-mono font-semibold text-pink-600 uppercase tracking-wider'>
                  {project.label || project.category}
                </span>
                <span className='text-xs font-mono text-slate-500'>
                  · {project.status}
                </span>
              </div>
              <h2 className='text-2xl sm:text-4xl font-black text-slate-900 tracking-tight'>
                {project.title || project.name}
              </h2>
              {project.role && (
                <p className='text-xs sm:text-sm font-mono text-slate-600 mt-1'>
                  <strong className='text-slate-800'>Engineering Role:</strong> {project.role}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className='w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center hover:bg-pink-50 transition-colors shrink-0'
              aria-label='Close case study'
            >
              <X className='w-5 h-5' />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className='p-6 sm:p-8 overflow-y-auto space-y-8'>
            {/* 01. Context & Problem */}
            <div className='space-y-2'>
              <h3 className='text-sm font-mono font-bold text-pink-600 uppercase tracking-wider'>
                01. Problem &amp; Context
              </h3>
              <p className='text-slate-700 text-sm sm:text-base leading-relaxed'>
                {project.problem}
              </p>
            </div>

            {/* 02. Overview / Principle */}
            {project.overview && (
              <div className='space-y-2'>
                <h3 className='text-sm font-mono font-bold text-emerald-700 uppercase tracking-wider'>
                  02. Overview &amp; Engineering Scope
                </h3>
                <p className='text-slate-600 text-sm leading-relaxed'>
                  {project.overview}
                </p>
                {project.principle && (
                  <div className='p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-medium italic mt-2'>
                    Principle: &ldquo;{project.principle}&rdquo;
                  </div>
                )}
              </div>
            )}

            {/* 03. Architecture Topology */}
            {project.architectureText && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-pink-600 uppercase tracking-wider'>
                  03. System Architecture
                </h3>
                <div className='p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed overflow-x-auto'>
                  {project.architectureText}
                </div>
              </div>
            )}

            {/* Architecture Layers if present */}
            {project.architectureLayers && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-pink-600 uppercase tracking-wider'>
                  03. Multi-Layer Architecture Breakdown
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                  {project.architectureLayers.map((layer) => (
                    <div key={layer.name} className='p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5'>
                      <h4 className='font-bold text-slate-900 text-xs'>{layer.name}</h4>
                      <p className='text-emerald-700 font-mono text-[11px]'>{layer.tech}</p>
                      <p className='text-slate-600 text-[11px] leading-relaxed'>{layer.responsibility}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modules / Roles if present */}
            {project.modules && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-emerald-700 uppercase tracking-wider'>
                  Active Subsystems &amp; Modules
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                  {project.modules.map((m, idx) => (
                    <div key={idx} className='flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-xs text-slate-700 font-mono'>
                      <CheckCircle2 className='w-3.5 h-3.5 text-emerald-600 shrink-0' />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 04. Key Engineering Decisions */}
            {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-emerald-700 uppercase tracking-wider'>
                  04. Key Engineering Decisions
                </h3>
                <ul className='space-y-2.5'>
                  {project.engineeringDecisions.map((decision, i) => (
                    <li key={i} className='flex items-start gap-3 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200/70'>
                      <span className='w-1.5 h-1.5 rounded-full bg-pink-500 mt-2 shrink-0'></span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 05. Security Considerations */}
            {project.securityConsiderations && project.securityConsiderations.length > 0 && (
              <div className='space-y-3'>
                <h3 className='text-sm font-mono font-bold text-pink-600 uppercase tracking-wider flex items-center gap-2'>
                  <ShieldCheck className='w-4 h-4' />
                  <span>05. Security Considerations &amp; Hardening</span>
                </h3>
                <ul className='space-y-2'>
                  {project.securityConsiderations.map((sec, i) => (
                    <li key={i} className='flex items-start gap-2.5 text-xs sm:text-sm text-slate-700'>
                      <ShieldCheck className='w-4 h-4 text-emerald-600 shrink-0 mt-0.5' />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 06. Outcome */}
            {project.outcome && (
              <div className='p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm space-y-1'>
                <span className='font-mono font-bold text-emerald-800 uppercase tracking-wider'>
                  06. Concrete Result &amp; Impact
                </span>
                <p className='text-slate-700 leading-relaxed'>
                  {project.outcome}
                </p>
              </div>
            )}

            {/* 07. Future Improvements */}
            {project.futureArchitecture && (
              <div className='p-4 rounded-2xl bg-pink-50 border border-pink-200 text-xs sm:text-sm space-y-1'>
                <span className='font-mono font-bold text-pink-700 uppercase tracking-wider'>
                  07. Planned Architecture &amp; Next Steps
                </span>
                <p className='text-slate-700 leading-relaxed'>
                  {project.futureArchitecture}
                </p>
              </div>
            )}

            {/* Technologies */}
            <div>
              <span className='text-xs font-mono text-slate-500 uppercase tracking-wider block mb-2'>
                Technologies &amp; Tools Used
              </span>
              <div className='flex flex-wrap gap-2'>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='px-3 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions Bar */}
          <div className='p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3'>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='px-5 py-2.5 rounded-xl bg-white hover:bg-pink-50 text-slate-800 font-medium text-xs sm:text-sm flex items-center gap-2 border border-slate-200 transition-colors'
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
                className='px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-emerald-sm transition-all'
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
