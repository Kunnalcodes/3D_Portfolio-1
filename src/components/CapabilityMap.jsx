import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { technicalCapabilityMap } from "../constants";
import { Search } from "lucide-react";

const CapabilityMap = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const categories = Object.keys(technicalCapabilityMap);

  const filteredMap = useMemo(() => {
    if (!searchQuery.trim()) return technicalCapabilityMap;
    const q = searchQuery.toLowerCase().trim();
    const result = {};

    categories.forEach((cat) => {
      const matches = technicalCapabilityMap[cat].filter((item) =>
        item.toLowerCase().includes(q)
      );
      if (matches.length > 0) {
        result[cat] = matches;
      }
    });
    return result;
  }, [searchQuery, categories]);

  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12'
      >
        <div>
          <p className='text-[11px] font-mono text-violet-700 font-semibold uppercase tracking-[0.2em] mb-2.5'>
            Technical Capabilities
          </p>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
            Complete capability <span className='text-brand-gradient'>map</span>.
          </h2>
          <p className='text-slate-600 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed'>
            A comprehensive overview of production tooling, runtime languages, cloud infrastructure, AI models, and security protocols I actively engineer with.
          </p>
        </div>

        {/* Live Search */}
        <div className='relative w-full md:w-72 shrink-0'>
          <Search className='w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2' />
          <input
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search tools (e.g. Next.js, GCP)...'
            className='w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-pink-400 transition-colors shadow-sm'
          />
        </div>
      </motion.div>

      {/* Categories Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {Object.keys(filteredMap).map((category, idx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 115,
              damping: 18,
              delay: idx * 0.06,
            }}
            whileHover={{ y: -4 }}
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-colors flex flex-col justify-between'
          >
            <div>
              <h3 className='text-base font-bold text-slate-900 mb-4 pb-2.5 border-b border-slate-100 flex items-center justify-between'>
                <span>{category}</span>
                <span className='text-[11px] font-mono text-pink-600 font-semibold'>
                  {filteredMap[category].length}
                </span>
              </h3>

              <div className='flex flex-wrap gap-2'>
                {filteredMap[category].map((skill) => (
                  <span
                    key={skill}
                    className='text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-slate-700 hover:text-violet-700 hover:border-violet-200 transition-colors'
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CapabilityMap;
