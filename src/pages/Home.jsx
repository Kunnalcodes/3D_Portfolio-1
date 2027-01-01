import React, { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail, X } from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import CertificateVerifyDemo from "../components/CertificateVerifyDemo";
import {
  personalInfo,
  featuredProjects,
  experience,
  education,
  skillGroups,
  achievements,
} from "../constants";

const HeroScene = lazy(() => import("../components/canvas/HeroScene"));

const revealProps = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.32, ease: "easeOut" },
};

const ProjectCaseModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto'
      role='dialog'
      aria-modal='true'
      aria-labelledby='case-study-title'
      onClick={onClose}
    >
      <div
        className='w-full max-w-2xl bg-[#141217] border border-[#2A2630] rounded-2xl p-6 sm:p-8 space-y-6 my-auto'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-start justify-between gap-4 border-b border-[#2A2630] pb-4'>
          <div>
            <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-wider'>
              {project.category} · {project.status}
            </p>
            <h2 id='case-study-title' className='text-2xl font-bold text-[#F5F3F7] mt-1'>
              {project.name}
            </h2>
          </div>
          <button
            type='button'
            onClick={onClose}
            aria-label='Close case study'
            className='p-2 rounded-lg border border-[#2A2630] text-[#9E96A6] hover:text-[#F5F3F7]'
          >
            <X className='w-4 h-4' />
          </button>
        </div>

        <div className='space-y-4 text-sm text-[#DDD6E3] leading-relaxed'>
          {project.thumbnail && (
            <div className='rounded-xl overflow-hidden border border-[#2A2630] bg-[#0C0B0E] aspect-[16/10]'>
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt || `${project.name} preview`}
                className='w-full h-full object-cover'
              />
            </div>
          )}
          <div>
            <h3 className='text-xs font-mono uppercase tracking-wider text-[#9E96A6] mb-1'>
              Problem
            </h3>
            <p>{project.problem}</p>
          </div>

          <div>
            <h3 className='text-xs font-mono uppercase tracking-wider text-[#9E96A6] mb-1'>
              My Role
            </h3>
            <p>{project.role}</p>
          </div>

          <div>
            <h3 className='text-xs font-mono uppercase tracking-wider text-[#9E96A6] mb-2'>
              Stack
            </h3>
            <div className='flex flex-wrap gap-2'>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className='text-xs font-mono px-2.5 py-1 rounded bg-[#1C1920] border border-[#2A2630] text-[#F5F3F7]'
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className='text-xs font-mono uppercase tracking-wider text-[#9E96A6] mb-2'>
              Architecture Flow
            </h3>
            <div className='flex flex-wrap items-center gap-2'>
              {project.diagram.map((node, i) => (
                <React.Fragment key={node.label}>
                  <div className='px-3 py-2 rounded-lg bg-[#0C0B0E] border border-[#2A2630] text-xs font-mono'>
                    <span className='text-[#F5F3F7] font-semibold block'>{node.label}</span>
                    <span className='text-[#9E96A6] text-[11px]'>{node.detail}</span>
                  </div>
                  {i < project.diagram.length - 1 && (
                    <span className='text-[#D6A8D8] font-mono text-xs'>→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div>
            <h3 className='text-xs font-mono uppercase tracking-wider text-[#9E96A6] mb-1'>
              Results
            </h3>
            <ul className='list-disc pl-5 space-y-1 text-[#DDD6E3]'>
              {project.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className='pt-4 border-t border-[#2A2630] flex flex-wrap items-center gap-3'>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-2 rounded-lg bg-[#D6A8D8] hover:bg-[#E6C6E8] text-[#0C0B0E] font-semibold text-sm inline-flex items-center gap-1.5 transition-colors'
            >
              <span>Live Site</span>
              <ArrowUpRight className='w-4 h-4' />
            </a>
          )}
          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='px-4 py-2 rounded-lg bg-[#1C1920] hover:bg-[#2A2630] text-[#F5F3F7] border border-[#2A2630] font-medium text-sm inline-flex items-center gap-1.5 transition-colors'
            >
              <GithubIcon className='w-4 h-4' />
              <span>Code</span>
            </a>
          ) : (
            <span className='text-xs font-mono text-[#71717A]'>
              Code link pending confirmation
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const Home = ({ initialSection }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!initialSection) return;
    const el = document.getElementById(initialSection);
    if (el) el.scrollIntoView({ behavior: "auto" });
  }, [initialSection]);

  return (
    <div className='bg-[#0C0B0E]'>
      {/* Full-bleed strictly viewport-bounded Hero with 3D model covering the entire section */}
      <section className='relative w-full h-[100svh] min-h-[620px] max-h-[960px] overflow-hidden border-b border-[#2A2630]/60'>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>

        {/* Subtle legibility scrim behind hero text */}
        <div
          className='absolute inset-0 pointer-events-none'
          style={{
            background:
              "linear-gradient(180deg, rgba(12,11,14,0.82) 0%, rgba(12,11,14,0.45) 48%, rgba(12,11,14,0.88) 100%)",
          }}
        />

        <div className='relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pointer-events-none'>
          <div className='max-w-2xl space-y-4 pointer-events-auto'>
            <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest'>
              {personalInfo.location}
            </p>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5F3F7] leading-tight'>
              {personalInfo.name}
            </h1>
            <p className='text-lg sm:text-xl font-medium text-[#DDD6E3]'>
              {personalInfo.roleLine}
            </p>
            <p className='text-sm sm:text-base text-[#9E96A6] max-w-xl leading-relaxed'>
              {personalInfo.summary}
            </p>

            <div className='flex flex-wrap items-center gap-3 pt-2'>
              <a
                href={personalInfo.resumePath}
                target='_blank'
                rel='noopener noreferrer'
                className='px-5 py-2.5 rounded-lg bg-[#D6A8D8] hover:bg-[#E6C6E8] text-[#0C0B0E] font-semibold text-sm inline-flex items-center gap-2 transition-colors'
              >
                <FileText className='w-4 h-4' />
                <span>Resume (PDF)</span>
              </a>

              <a
                href={personalInfo.github}
                target='_blank'
                rel='noopener noreferrer'
                className='px-5 py-2.5 rounded-lg bg-[#141217]/90 hover:bg-[#1C1920] text-[#F5F3F7] border border-[#2A2630] font-medium text-sm inline-flex items-center gap-2 backdrop-blur-sm transition-colors'
              >
                <GithubIcon className='w-4 h-4' />
                <span>GitHub</span>
              </a>

              <Link
                to='/contact'
                className='px-5 py-2.5 rounded-lg bg-[#141217]/90 hover:bg-[#1C1920] text-[#F5F3F7] border border-[#2A2630] font-medium text-sm inline-flex items-center gap-2 backdrop-blur-sm transition-colors'
              >
                <Mail className='w-4 h-4 text-[#D6A8D8]' />
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className='max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-16 space-y-24'>

      {/* Featured Projects (3 only, shown once, plain text cards) */}
      <motion.section id='projects' {...revealProps} className='scroll-mt-24 space-y-8'>
        <div>
          <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest mb-2'>
            Featured Work
          </p>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#F5F3F7] tracking-tight'>
            Selected Projects
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className='card-interactive rounded-2xl p-6 flex flex-col justify-between space-y-5'
            >
              <div className='space-y-3'>
                {project.thumbnail && (
                  <div className='rounded-xl overflow-hidden border border-[#2A2630] bg-[#0C0B0E] aspect-[16/10] mb-4'>
                    <img
                      src={project.thumbnail}
                      alt={project.thumbnailAlt || `${project.name} preview`}
                      loading='lazy'
                      className='w-full h-full object-cover'
                    />
                  </div>
                )}
                <div className='flex items-center justify-between text-xs font-mono'>
                  <span className='text-[#D6A8D8]'>{project.category}</span>
                  <span className='text-[#9E96A6]'>{project.status}</span>
                </div>

                <h3 className='text-xl font-bold text-[#F5F3F7]'>{project.name}</h3>
                <p className='text-sm text-[#9E96A6] leading-relaxed'>{project.summary}</p>

                <div className='flex flex-wrap gap-1.5 pt-1'>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className='text-[11px] font-mono px-2 py-0.5 rounded bg-[#1C1920] border border-[#2A2630] text-[#DDD6E3]'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className='pt-4 border-t border-[#2A2630] flex items-center justify-between gap-3'>
                <button
                  type='button'
                  onClick={() => setSelectedProject(project)}
                  className='text-xs font-mono font-semibold text-[#F5F3F7] hover:text-[#D6A8D8] transition-colors'
                >
                  Case study
                </button>
                <a
                  href={project.liveUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-xs font-mono font-semibold text-[#D6A8D8] hover:text-[#E6C6E8] inline-flex items-center gap-1 transition-colors'
                >
                  <span>Live</span>
                  <ArrowUpRight className='w-3.5 h-3.5' />
                </a>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Signature Interactive Element: Certificate Verify Demo */}
      <motion.section id='verify-demo' {...revealProps} className='scroll-mt-24 space-y-6'>
        <div>
          <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest mb-2'>
            Signature Demo
          </p>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#F5F3F7] tracking-tight'>
            Certificate Verification Flow
          </h2>
        </div>
        <CertificateVerifyDemo />
      </motion.section>

      {/* Experience */}
      <motion.section id='experience' {...revealProps} className='scroll-mt-24 space-y-8'>
        <div>
          <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest mb-2'>
            Career &amp; Education
          </p>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#F5F3F7] tracking-tight'>
            Experience
          </h2>
        </div>

        <div className='space-y-4'>
          {experience.map((item) => (
            <div key={item.company} className='card-surface rounded-2xl p-6 space-y-3'>
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-1'>
                <div>
                  <h3 className='text-lg font-bold text-[#F5F3F7]'>{item.company}</h3>
                  <p className='text-sm text-[#D6A8D8]'>{item.role}</p>
                </div>
                <span className='text-xs font-mono text-[#9E96A6]'>{item.period}</span>
              </div>
              <p className='text-sm text-[#9E96A6] leading-relaxed'>{item.summary}</p>
              {item.highlights.length > 0 && (
                <ul className='list-disc pl-5 space-y-1.5 text-sm text-[#DDD6E3]'>
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className='card-surface rounded-2xl p-6 space-y-1'>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-1'>
              <h3 className='text-base font-bold text-[#F5F3F7]'>{education.degree}</h3>
              <span className='text-xs font-mono text-[#9E96A6]'>{education.period}</span>
            </div>
            <p className='text-sm text-[#D6A8D8]'>{education.institution}</p>
            <p className='text-sm text-[#9E96A6] pt-1'>{education.details}</p>
          </div>
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section id='skills' {...revealProps} className='scroll-mt-24 space-y-8'>
        <div>
          <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest mb-2'>
            Toolkit
          </p>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#F5F3F7] tracking-tight'>
            Skills
          </h2>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
          {skillGroups.map((group) => (
            <div key={group.group} className='card-surface rounded-2xl p-5 space-y-3'>
              <h3 className='text-sm font-semibold text-[#F5F3F7]'>{group.group}</h3>
              <div className='flex flex-wrap gap-1.5'>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className='text-xs font-mono px-2.5 py-1 rounded bg-[#1C1920] border border-[#2A2630] text-[#DDD6E3]'
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section id='achievements' {...revealProps} className='scroll-mt-24 space-y-8'>
        <div>
          <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest mb-2'>
            Recognition
          </p>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#F5F3F7] tracking-tight'>
            Achievements
          </h2>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
          {achievements.map((item) => (
            <div
              key={item.title}
              className={`card-surface rounded-2xl p-5 space-y-3 ${
                item.images?.length ? "sm:col-span-2" : ""
              }`}
            >
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-1'>
                <div>
                  <h3 className='text-base font-bold text-[#F5F3F7]'>{item.title}</h3>
                  <p className='text-xs font-mono text-[#D6A8D8]'>{item.issuer}</p>
                </div>
                {item.date && (
                  <span className='text-xs font-mono text-[#9E96A6]'>{item.date}</span>
                )}
              </div>
              <p className='text-sm text-[#9E96A6] leading-relaxed'>{item.detail}</p>
              {item.images?.length > 0 && (
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2'>
                  {item.images.map((img) => (
                    <div
                      key={img.src}
                      className='rounded-xl overflow-hidden border border-[#2A2630] bg-[#0C0B0E] aspect-[16/10]'
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading='lazy'
                        className='w-full h-full object-cover object-top'
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Contact CTA */}
      <motion.section {...revealProps} className='card-surface rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6'>
        <div className='space-y-2'>
          <h2 className='text-2xl font-bold text-[#F5F3F7]'>Get in touch</h2>
          <p className='text-sm text-[#9E96A6]'>
            Open to full-stack developer roles, engineering collaborations, and product work.
          </p>
        </div>
        <Link
          to='/contact'
          className='px-6 py-3 rounded-lg bg-[#D6A8D8] hover:bg-[#E6C6E8] text-[#0C0B0E] font-semibold text-sm inline-flex items-center gap-2 shrink-0 w-fit transition-colors'
        >
          <Mail className='w-4 h-4' />
          <span>Contact me</span>
        </Link>
      </motion.section>

      <ProjectCaseModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </div>
  );
};

export default Home;
