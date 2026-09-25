import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { projects } from "../constants";
import { github } from "../assets";
import { ProjectModal, StarsCanvas } from "../components";
import { Search, ExternalLink, Eye, Code2, Sparkles, Filter, Layers } from "lucide-react";

const categories = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Full Stack / MERN" },
  { key: "python", label: "Data & Python" },
  { key: "systems", label: "Systems & C/C++" },
  { key: "frontend", label: "Frontend & UI" },
];

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.name.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className='relative z-0 bg-primary pt-28 pb-20 min-h-screen'>
      <StarsCanvas />

      <div className='max-w-7xl mx-auto px-6 sm:px-12 relative z-10 space-y-12'>
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10'
        >
          <div>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#915eff]/10 border border-[#915eff]/20 text-[#c084fc] text-xs font-semibold uppercase tracking-wider mb-2'>
              <Code2 className='w-3.5 h-3.5' />
              <span>Full Portfolio Catalog</span>
            </div>
            <h1 className='text-4xl sm:text-6xl font-black text-white tracking-tight'>
              Featured <span className='text-[#915eff]'>Projects</span>
            </h1>
            <p className='text-secondary text-base sm:text-lg max-w-2xl mt-3 leading-relaxed'>
              Explore real-world software applications spanning Full Stack MERN systems, Python data science analytics, C/C++ memory-managed software, and interactive React interfaces.
            </p>
          </div>

          <div className='p-4 rounded-2xl glassmorphism border border-white/10 text-center sm:text-right shrink-0'>
            <span className='text-3xl font-black text-white'>{projects.length}+</span>
            <p className='text-xs text-secondary mt-0.5'>Total Projects Cataloged</p>
          </div>
        </motion.div>

        {/* Filter and Search Bar */}
        <div className='flex flex-col lg:flex-row items-center justify-between gap-4 glassmorphism p-4 rounded-2xl border border-white/10'>
          {/* Category Tabs */}
          <div className='flex flex-wrap items-center gap-2 w-full lg:w-auto'>
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                  activeCategory === cat.key
                    ? "bg-gradient-to-r from-[#915eff] to-[#3b82f6] text-white shadow-md shadow-[#915eff]/30"
                    : "text-secondary hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className='relative w-full lg:w-72'>
            <Search className='w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2' />
            <input
              type='text'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search by name or tech...'
              className='w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-secondary text-xs sm:text-sm focus:outline-none focus:border-[#915eff] transition-colors'
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-xs text-secondary hover:text-white'
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Project Results Counter */}
        <div className='flex items-center justify-between text-xs sm:text-sm text-secondary px-2'>
          <span>
            Showing <strong className='text-white'>{filteredProjects.length}</strong> of {projects.length} projects
          </span>
          {activeCategory !== "all" && (
            <button
              onClick={() => setActiveCategory("all")}
              className='text-[#915eff] hover:underline font-medium'
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id || project.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Tilt
                    tiltMaxAngleX={12}
                    tiltMaxAngleY={12}
                    scale={1.02}
                    transitionSpeed={400}
                    className='bg-[#151030] p-5 rounded-3xl border border-white/10 hover:border-[#915eff]/40 transition-all duration-300 card-glow flex flex-col justify-between h-full'
                  >
                    <div>
                      {/* Image Thumbnail */}
                      <div className='relative w-full h-[220px] rounded-2xl overflow-hidden group'>
                        <img
                          src={project.image}
                          alt={project.name}
                          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                        />

                        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between'>
                          <div className='flex justify-between items-center'>
                            <span className='px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold backdrop-blur-md'>
                              {project.categoryLabel}
                            </span>

                            <div className='flex items-center gap-2'>
                              {project.source_code_link && (
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(project.source_code_link, "_blank");
                                  }}
                                  className='bg-black/70 hover:bg-[#915eff] w-9 h-9 rounded-full flex justify-center items-center cursor-pointer transition-colors shadow-lg'
                                  title='Source Code'
                                >
                                  <img
                                    src={github}
                                    alt='source code'
                                    className='w-1/2 h-1/2 object-contain'
                                  />
                                </div>
                              )}

                              {project.live_demo_link && (
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(project.live_demo_link, "_blank");
                                  }}
                                  className='bg-black/70 hover:bg-[#3b82f6] w-9 h-9 rounded-full flex justify-center items-center cursor-pointer transition-colors shadow-lg text-white'
                                  title='Live Demo'
                                >
                                  <ExternalLink className='w-4 h-4' />
                                </div>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => setSelectedProject(project)}
                            className='w-full py-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors'
                          >
                            <Eye className='w-3.5 h-3.5' />
                            <span>Quick View Case Study</span>
                          </button>
                        </div>
                      </div>

                      {/* Info */}
                      <div className='mt-5'>
                        <h3
                          onClick={() => setSelectedProject(project)}
                          className='text-white font-bold text-xl hover:text-[#915eff] transition-colors cursor-pointer line-clamp-1'
                        >
                          {project.name}
                        </h3>
                        <p className='mt-2 text-secondary text-sm line-clamp-3 leading-relaxed'>
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className='mt-5 pt-3 border-t border-white/5 flex flex-wrap gap-2'>
                      {project.tags.map((tag) => (
                        <span
                          key={`${project.name}-${tag.name}`}
                          className={`text-xs font-medium ${tag.color}`}
                        >
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className='text-center py-20 glassmorphism rounded-3xl border border-white/10'>
            <Layers className='w-12 h-12 text-secondary mx-auto mb-3 opacity-50' />
            <h3 className='text-xl font-bold text-white'>No Projects Found</h3>
            <p className='text-secondary text-sm mt-1 max-w-md mx-auto'>
              No projects matched "{searchQuery}" in this category. Try adjusting your search query or selecting "All Projects".
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className='mt-4 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors'
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
