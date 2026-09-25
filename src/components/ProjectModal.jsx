import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Layers, Cpu } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const ProjectModal = ({ project, onClose }) => {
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
          className='fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity'
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className='relative w-full max-w-3xl bg-[#100d25] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto'
        >
          {/* Header Image with Gradient Overlay */}
          <div className='relative w-full h-56 sm:h-72 shrink-0 overflow-hidden bg-black/40'>
            <img
              src={project.image}
              alt={project.name}
              className='w-full h-full object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#100d25] via-transparent to-transparent' />

            <button
              onClick={onClose}
              className='absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all'
              aria-label='Close modal'
            >
              <X className='w-5 h-5' />
            </button>

            <div className='absolute bottom-4 left-6 right-6'>
              <span className='px-3 py-1 rounded-full bg-[#915eff]/80 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-md'>
                {project.categoryLabel || project.category}
              </span>
              <h2 className='text-2xl sm:text-3xl font-black text-white mt-2'>
                {project.name}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className='p-6 sm:p-8 overflow-y-auto space-y-6'>
            {/* Description */}
            <div>
              <h3 className='text-lg font-bold text-white flex items-center gap-2 mb-2'>
                <Layers className='w-4 h-4 text-[#915eff]' /> Project Overview
              </h3>
              <p className='text-secondary text-sm sm:text-base leading-relaxed'>
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Key Highlights */}
            {project.keyHighlights && project.keyHighlights.length > 0 && (
              <div>
                <h3 className='text-lg font-bold text-white flex items-center gap-2 mb-3'>
                  <CheckCircle2 className='w-4 h-4 text-[#00cea8]' /> Key Features & Engineering Highlights
                </h3>
                <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                  {project.keyHighlights.map((highlight, i) => (
                    <li
                      key={i}
                      className='flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm text-gray-200'
                    >
                      <CheckCircle2 className='w-4 h-4 text-[#00cea8] shrink-0 mt-0.5' />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            <div>
              <h3 className='text-lg font-bold text-white flex items-center gap-2 mb-2.5'>
                <Cpu className='w-4 h-4 text-[#3b82f6]' /> Tech Stack & Tools
              </h3>
              <div className='flex flex-wrap gap-2'>
                {project.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className={`px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm font-medium ${tag.color}`}
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className='pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3'>
              {project.source_code_link && (
                <a
                  href={project.source_code_link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm flex items-center gap-2 border border-white/10 transition-colors'
                >
                  <GithubIcon className='w-4 h-4' />
                  <span>Source Code</span>
                </a>
              )}
              {project.live_demo_link && (
                <a
                  href={project.live_demo_link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#915eff] to-[#3b82f6] hover:from-[#7e42f5] hover:to-[#2563eb] text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-[#915eff]/30 transition-all'
                >
                  <ExternalLink className='w-4 h-4' />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
