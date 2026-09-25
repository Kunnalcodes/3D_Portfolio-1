import React from "react";
import { motion } from "framer-motion";
import { professionalExperience, achievements } from "../constants";
import { Briefcase, Award, CheckCircle2, Calendar, ShieldCheck, Trophy, Sparkles } from "lucide-react";

const ExperiencePage = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen pt-28 pb-20'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12 space-y-20'>
        {/* Header */}
        <div className='max-w-3xl'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
            <Briefcase className='w-3.5 h-3.5' />
            <span>Professional Journey</span>
          </div>
          <h1 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
            Work Experience & <span className='text-emerald-gradient'>Achievements</span>.
          </h1>
          <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
            A track record of shipping full-stack products, integrating cloud and AI services, and academic excellence in computer science.
          </p>
        </div>

        {/* Professional Experience Cards */}
        <div className='space-y-8'>
          <h2 className='text-2xl font-bold text-white flex items-center gap-2.5'>
            <Briefcase className='w-5 h-5 text-emerald-400' /> Professional Roles & Work
          </h2>

          <div className='space-y-6'>
            {professionalExperience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className='p-8 rounded-3xl obsidian-card border border-white/10 hover:border-emerald-500/40 transition-all space-y-6'
              >
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10'>
                  <div>
                    <span className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
                      {exp.type}
                    </span>
                    <h3 className='text-2xl font-bold text-white mt-1'>
                      {exp.role} <span className='text-gray-400 font-normal'>at</span> {exp.company}
                    </h3>
                  </div>
                  <div className='flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/5 px-3 py-1.5 rounded-lg w-fit'>
                    <Calendar className='w-3.5 h-3.5 text-emerald-400' />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className='text-gray-300 text-sm leading-relaxed'>
                  {exp.description}
                </p>

                <div>
                  <h4 className='text-xs font-mono text-gray-400 uppercase tracking-wider mb-3'>
                    Key Engineering Contributions:
                  </h4>
                  <ul className='space-y-2.5'>
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className='flex items-start gap-3 text-xs sm:text-sm text-gray-300'>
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
            <Trophy className='w-5 h-5 text-amber-400' /> Honors, Leadership & Certifications
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-4'
              >
                <div>
                  <span className='px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-emerald-400 uppercase tracking-wider block w-fit mb-3'>
                    {item.type}
                  </span>
                  <h3 className='text-base font-bold text-white'>{item.title}</h3>
                  <p className='text-xs font-mono text-gray-400 mt-1'>{item.issuer}</p>
                  <p className='text-xs text-gray-300 mt-3 leading-relaxed'>{item.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;
