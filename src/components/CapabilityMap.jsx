import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { technicalCapabilityMap, technologies } from "../constants";
import { TechBallsCanvas } from "./canvas/Ball";
import { Search, X } from "lucide-react";

const CapabilityMap = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = Object.keys(technicalCapabilityMap);

  const filteredMap = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const result = {};

    categories.forEach((cat) => {
      if (activeCategory !== "All" && activeCategory !== cat) return;
      if (!q) {
        result[cat] = technicalCapabilityMap[cat];
        return;
      }
      const catMatches = cat.toLowerCase().includes(q);
      const matches = catMatches
        ? technicalCapabilityMap[cat]
        : technicalCapabilityMap[cat].filter((item) =>
            item.toLowerCase().includes(q)
          );
      if (matches.length > 0) {
        result[cat] = matches;
      }
    });
    return result;
  }, [searchQuery, activeCategory, categories]);

  const totalMatchingTools = useMemo(
    () =>
      Object.values(filteredMap).reduce((sum, list) => sum + list.length, 0),
    [filteredMap]
  );

  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10'
      >
        <div>
          <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
            Technical Capabilities
          </p>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
            Complete capability <span className='text-brand-gradient'>map</span>.
          </h2>
          <p className='text-slate-400 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed'>
            Interactive 3D language models alongside a searchable overview of production tooling, cloud infrastructure, AI models, and security protocols.
          </p>
        </div>

        {/* Live Search */}
        <div className='relative w-full md:w-80 shrink-0'>
          <Search className='w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2' />
          <input
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search tools or category (e.g. React, AI)...'
            className='w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0D101B] border border-white/10 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors'
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              aria-label='Clear search'
              className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors'
            >
              <X className='w-4 h-4' />
            </button>
          )}
        </div>
      </motion.div>

      {/* Rotating 3D Tech Ball Models Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className='mb-12 rounded-3xl obsidian-card border border-white/10 p-4 sm:p-6 relative overflow-hidden'
      >
        <div className='flex items-center justify-between px-2 mb-2'>
          <span className='text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold'>
            Interactive 3D Tech Stack
          </span>
          <span className='text-[11px] font-mono text-slate-500'>
            Drag to rotate · {technologies.length} core technologies
          </span>
        </div>
        <div className='w-full h-[260px] sm:h-[300px]'>
          <TechBallsCanvas items={technologies} />
        </div>
        <div className='flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-3 border-t border-white/10'>
          {technologies.map((tech) => (
            <span
              key={tech.name}
              className='text-[11px] font-mono text-slate-400 hover:text-emerald-300 transition-colors'
            >
              {tech.name}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Category Filter Row */}
      <div className='flex flex-wrap items-center justify-between gap-4 mb-8'>
        <div className='flex flex-wrap gap-2'>
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-emerald-500 text-black shadow-emerald-sm font-bold"
                  : "bg-[#0D101B] border border-white/10 text-slate-400 hover:text-white hover:border-white/25"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className='text-xs font-mono text-slate-400'>
          Showing <strong className='text-emerald-400'>{totalMatchingTools}</strong> capabilities across{" "}
          <strong className='text-white'>{Object.keys(filteredMap).length}</strong> domains
        </span>
      </div>

      {/* Categories Grid */}
      {Object.keys(filteredMap).length > 0 ? (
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
              className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-400/40 transition-colors flex flex-col justify-between'
            >
              <div>
                <h3 className='text-base font-bold text-white mb-4 pb-2.5 border-b border-white/10 flex items-center justify-between'>
                  <span>{category}</span>
                  <span className='text-[11px] font-mono text-emerald-400 font-semibold'>
                    {filteredMap[category].length}
                  </span>
                </h3>

                <div className='flex flex-wrap gap-2'>
                  {filteredMap[category].map((skill) => (
                    <span
                      key={skill}
                      className='text-xs font-mono px-2.5 py-1 rounded-md bg-[#121626] border border-white/10 text-slate-300 hover:text-white hover:border-emerald-400/40 transition-colors'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className='text-center py-14 rounded-2xl obsidian-card border border-white/10 space-y-3'>
          <p className='text-slate-300 text-sm font-semibold'>
            No capabilities matched &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            className='px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-semibold hover:bg-emerald-500/25 transition-colors'
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};

export default CapabilityMap;
