import React from "react";
import { motion } from "framer-motion";
import { professionalExperience, achievements } from "../constants";
import { Briefcase, CheckCircle2, Calendar, Trophy } from "lucide-react";

const ExperiencePage = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-20'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='max-w-3xl'
        >
          <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
            Professional Journey
          </p>
          <h1 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
            Work Experience &amp; <span className='text-brand-gradient'>Achievements</span>.
          </h1>
          <p className='text-slate-400 text-base sm:text-lg mt-4 leading-relaxed'>
            A track record of shipping full-stack products, integrating cloud and AI services, and academic excellence in computer science.
          </p>
        </motion.div>

        {/* Professional Experience Timeline */}
        <div className='space-y-8'>
          <h2 className='text-2xl font-bold text-white flex items-center gap-2.5'>
            <Briefcase className='w-5 h-5 text-emerald-400' /> Professional Roles &amp; Work
          </h2>

          <div className='relative pl-0 sm:pl-8 space-y-6'>
            {/* Animated Vertical Story Spine */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8 }}
              className='hidden sm:block absolute left-2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-400 to-violet-500 origin-top rounded-full'
            />

            {professionalExperience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: idx * 0.12,
                }}
                whileHover={{ y: -4 }}
                className='relative p-8 rounded-3xl obsidian-card border border-white/10 hover:border-emerald-400/50 transition-colors space-y-6'
              >
                <div className='hidden sm:block absolute -left-[29px] top-9 w-3 h-3 rounded-full bg-[#08090E] border-2 border-emerald-400' />

                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10'>
                  <div>
                    <span className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
                      {exp.type}
                    </span>
                    <h3 className='text-2xl font-bold text-white mt-1'>
                      {exp.role} <span className='text-slate-400 font-normal'>at</span> {exp.company}
                    </h3>
                  </div>
                  <div className='flex items-center gap-2 text-xs font-mono text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg w-fit'>
                    <Calendar className='w-3.5 h-3.5 text-emerald-400' />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className='text-slate-300 text-sm leading-relaxed'>
                  {exp.description}
                </p>

                <div>
                  <h4 className='text-xs font-mono text-slate-400 uppercase tracking-wider mb-3'>
                    Key Engineering Contributions
                  </h4>
                  <ul className='space-y-2.5'>
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className='flex items-start gap-3 text-xs sm:text-sm text-slate-300'>
                        <CheckCircle2 className='w-4 h-4 text-emerald-400 mt-0.5 shrink-0' />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className='space-y-8 pt-8 border-t border-white/10'>
          <h2 className='text-2xl font-bold text-white flex items-center gap-2.5'>
            <Trophy className='w-5 h-5 text-amber-400' /> Honors, Leadership &amp; Certifications
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 18,
                  delay: idx * 0.08,
                }}
                whileHover={{ y: -4 }}
                className={`p-6 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-400/40 transition-colors flex flex-col justify-between space-y-4 ${
                  item.images?.length ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div>
                  <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2'>
                    <span className='text-[11px] font-mono font-semibold text-emerald-400 uppercase tracking-wider'>
                      {item.type}
                    </span>
                    {item.date && (
                      <span className='text-xs font-mono text-slate-400'>{item.date}</span>
                    )}
                  </div>
                  <h3 className='text-base font-bold text-white'>{item.title}</h3>
                  <p className='text-xs font-mono text-violet-400 mt-1'>{item.issuer}</p>
                  <p className='text-xs text-slate-300 mt-3 leading-relaxed'>{item.details}</p>
                </div>
                {item.images?.length > 0 && (
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2'>
                    {item.images.map((img) => (
                      <div
                        key={img.src}
                        className='rounded-xl overflow-hidden border border-white/10 bg-[#06070B] aspect-[16/10]'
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
