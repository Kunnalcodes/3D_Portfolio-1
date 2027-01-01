import React, { useState } from "react";
import { motion } from "framer-motion";
import { featuredProjects, moreProjects } from "../constants";
import { ArrowUpRight, ExternalLink, Layers, Globe } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";

const SelectedWork = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filterCategories = ["All", "Full-Stack", "AI", "Security", "Data"];

  const filteredFeatured = activeFilter === "All"
    ? featuredProjects
    : featuredProjects.filter((p) => p.category === activeFilter);

  return (
    <section id='work' className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12'
      >
        <div className='max-w-3xl'>
          <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
            Selected Engineering Work
          </p>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
            Things I&apos;ve <span className='text-brand-gradient'>actually built</span>.
          </h2>
          <p className='text-slate-400 text-base sm:text-lg mt-4 leading-relaxed'>
            Live commercial platforms, automated security analyzers, credential verification portals, and distributed AI engines with verifiable links.
          </p>
        </div>

        {/* Category Filters */}
        <div className='flex flex-wrap gap-2'>
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                activeFilter === cat
                  ? "bg-emerald-500 text-black shadow-emerald-sm font-bold"
                  : "bg-[#0D101B] border border-white/10 text-slate-400 hover:text-white hover:border-white/25"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Featured Projects Editorial Chapter Cards */}
      <div className='space-y-8 mb-20'>
        {filteredFeatured.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              type: "spring",
              stiffness: 105,
              damping: 20,
              delay: idx * 0.08,
            }}
            whileHover={{ y: -4 }}
            className='relative p-8 sm:p-10 rounded-3xl obsidian-card border border-white/10 hover:border-emerald-400/50 transition-colors flex flex-col justify-between space-y-6 group overflow-hidden'
          >
            {/* Left chapter accent stripe */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.06 }}
              className='absolute top-6 bottom-6 left-0 w-[3px] bg-gradient-to-b from-emerald-400 to-violet-500 origin-top rounded-r-full'
            />

            {/* Top Tag & Title */}
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
              <div>
                <div className='flex items-center gap-3 mb-1.5 flex-wrap'>
                  <span className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
                    {project.label}
                  </span>
                  {project.liveUrl && (
                    <span className='text-[11px] font-mono text-violet-300 font-semibold'>
                      · Production Live
                    </span>
                  )}
                </div>
                <h3 className='text-2xl sm:text-4xl font-black text-white group-hover:text-emerald-300 transition-colors'>
                  {project.title}
                </h3>
              </div>

              <div className='flex items-center gap-2 flex-wrap'>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-400/50 transition-all'
                    title='GitHub Repository'
                  >
                    <GithubIcon className='w-4 h-4' />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-mono flex items-center gap-1.5 shadow-emerald-sm transition-all'
                    title='Visit Live Deployment'
                  >
                    <Globe className='w-3.5 h-3.5' />
                    <span>Live Site</span>
                    <ArrowUpRight className='w-3.5 h-3.5' />
                  </a>
                )}
                {project.alternateUrl && (
                  <a
                    href={project.alternateUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono flex items-center gap-1 border border-white/10 transition-colors'
                    title='Alternate Domain'
                  >
                    <span>.in Domain</span>
                    <ArrowUpRight className='w-3 h-3 text-slate-400' />
                  </a>
                )}
              </div>
            </div>

            {/* Problem & Role */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'>
              <div className='lg:col-span-8 space-y-3'>
                <p className='text-slate-200 text-sm sm:text-base leading-relaxed'>
                  <strong className='text-white'>Problem: </strong>
                  {project.problem}
                </p>
                {project.overview && (
                  <p className='text-slate-400 text-xs sm:text-sm leading-relaxed'>
                    {project.overview}
                  </p>
                )}
              </div>

              <div className='lg:col-span-4 p-4 rounded-2xl bg-[#070910] border border-white/10 text-xs font-mono space-y-2'>
                <div>
                  <span className='text-slate-500'>Engineering Role:</span>
                  <p className='text-slate-200 font-semibold'>{project.role || "Full-Stack Engineer"}</p>
                </div>
                <div>
                  <span className='text-slate-500'>Implementation Status:</span>
                  <p className='text-emerald-400 font-semibold'>{project.status}</p>
                </div>
                {project.liveUrl && (
                  <div className='pt-1'>
                    <span className='text-slate-500'>Production URL:</span>
                    <a
                      href={project.liveUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-emerald-400 hover:underline block truncate text-[11px]'
                    >
                      {project.liveUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Architecture Strip */}
            {project.architectureText && (
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className='p-3.5 rounded-xl bg-[#06070B] border border-white/10 font-mono text-xs text-slate-300 flex items-center gap-2 overflow-x-auto'
              >
                <span className='text-emerald-400 font-bold shrink-0'>Architecture:</span>
                <span className='text-slate-400 truncate sm:whitespace-normal'>{project.architectureText}</span>
              </motion.div>
            )}

            {/* Bottom Tech Pills & Deep Case Study Button */}
            <div className='pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
              <div className='flex flex-wrap gap-1.5'>
                {project.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className='text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 border border-white/10'
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className='flex items-center gap-3 self-start sm:self-auto'>
                <button
                  onClick={() => setSelectedCaseStudy(project)}
                  className='inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-semibold border border-emerald-500/30 transition-all'
                >
                  <span>Read Engineering Case Study</span>
                  <ArrowUpRight className='w-4 h-4' />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* More Engineering Compact Grid */}
      <div className='mt-20 pt-12 border-t border-white/10'>
        <div className='mb-8'>
          <h3 className='text-2xl font-bold text-white flex items-center gap-2'>
            <Layers className='w-5 h-5 text-emerald-400' /> More Engineering Systems &amp; Tools
          </h3>
          <p className='text-slate-400 text-sm mt-1'>
            Additional software repositories, research tools, analytics suites, and low-level prototypes.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {moreProjects.map((p, idx) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-400/40 transition-colors flex flex-col justify-between space-y-4'
            >
              <div>
                <div className='flex items-center justify-between mb-2'>
                  <span className='text-[11px] font-mono text-emerald-400 uppercase font-semibold'>
                    {p.category} · {p.architecture}
                  </span>
                  <div className='flex items-center gap-2'>
                    {p.live && (
                      <a
                        href={p.live}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-emerald-400 hover:text-emerald-300 transition-colors'
                        title='Visit Live Site'
                      >
                        <ExternalLink className='w-3.5 h-3.5' />
                      </a>
                    )}
                    <a
                      href={p.github}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-slate-400 hover:text-white transition-colors'
                      title='GitHub Repository'
                    >
                      <GithubIcon className='w-4 h-4' />
                    </a>
                  </div>
                </div>
                <h4 className='text-lg font-bold text-white'>{p.name}</h4>
                <p className='text-slate-400 text-xs sm:text-sm leading-relaxed mt-2'>
                  {p.description}
                </p>
              </div>

              <div className='flex flex-wrap gap-1.5 pt-3 border-t border-white/10'>
                {p.tech.map((t) => (
                  <span key={t} className='text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-300 border border-white/5'>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <ProjectCaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </section>
  );
};

export default SelectedWork;
