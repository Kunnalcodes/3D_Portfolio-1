import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { featuredProjects, moreProjects } from "../constants";
import { TracklaneWeb, carrent, SchoolManagement, TrackLane } from "../assets";
import { ArrowUpRight, ExternalLink, Globe, Layers, Sparkles, Eye, ShieldCheck, Cpu } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";

// Rich Gallery Items with custom previews
const galleryItems = [
  {
    id: "thread-security",
    title: "Thread Security Platform",
    category: "Live Production",
    badge: "Live Commercial Platform",
    tagline: "React · Node.js · GCP · OAuth · Gemini",
    description: "Digital cybersecurity services platform with OAuth identity verification, automated booking flows, and Gemini AI chatbot support.",
    image: TrackLane,
    liveUrl: "https://threadsecurity.org/",
    alternateUrl: "https://threadsecurity.in/",
    githubUrl: null,
    isLive: true,
    tags: ["React", "GCP", "OAuth 2.0", "Gemini AI", "Express"],
  },
  {
    id: "thread-security-auth",
    title: "Thread Security Authenticity (TS-Auth)",
    category: "Security",
    badge: "Credential Verification",
    tagline: "Cryptographic Security · MongoDB · REST APIs",
    description: "Live verification portal enabling real-time validation of TS-ID credentials and digital certificates against tamper-proof datastore records.",
    image: SchoolManagement,
    liveUrl: "https://authentic.threadsecurity.org/",
    githubUrl: null,
    isLive: true,
    tags: ["Security", "Cryptographic Verification", "React", "MongoDB"],
  },
  {
    id: "whitecabz",
    title: "WhiteCabz — Vehicle & Cab Booking",
    category: "Live Production",
    badge: "Live Fleet Platform",
    tagline: "React · Node.js · Express · Dynamic Routing",
    description: "Production intercity cab and vehicle booking portal with dynamic fare calculations, fleet spec discovery, and responsive checkout workflows.",
    image: carrent,
    liveUrl: "https://whitecabz.com/",
    githubUrl: null,
    isLive: true,
    tags: ["Full-Stack", "React", "Fare Calculator", "Fleet Management"],
  },
  {
    id: "tracklane",
    title: "Tracklane — Live Sporting Analytics",
    category: "Full-Stack",
    badge: "Sports Data Engineering",
    tagline: "Python · Pandas · Node.js · React · WebSockets",
    description: "Unified sports analytics hub aggregating live match streams, tournament telemetry, and player performance charts with sub-100ms response.",
    image: TracklaneWeb,
    liveUrl: "https://tracklane.vercel.app/",
    githubUrl: "https://github.com/Kunalconnects/TrackLane",
    isLive: true,
    tags: ["Python", "Pandas", "React", "MongoDB", "Sports API"],
  },
  {
    id: "securin",
    title: "SECURIN — Evidence-Backed Security Scanner",
    category: "Security",
    badge: "Security Scanner",
    tagline: "10 Probing Modules · TLS · Headers · Risk Engine",
    description: "Automated vulnerability scanner that validates proof before generating conclusions, eliminating speculative false positives.",
    image: SchoolManagement,
    liveUrl: null,
    githubUrl: "https://github.com/Kunalconnects",
    isLive: false,
    tags: ["AppSec", "VAPT", "TLS Probing", "Security Automation"],
  },
  {
    id: "apix",
    title: "APIX — AI Intelligence & Benchmarking",
    category: "AI & Systems",
    badge: "AI Distributed System",
    tagline: "Next.js · BullMQ · Redis · FastAPI · Sentence Transformers",
    description: "Asynchronous LLM evaluation and benchmarking engine comparing token throughput, latency, and semantic drift across model providers.",
    image: TracklaneWeb,
    liveUrl: null,
    githubUrl: "https://github.com/Kunalconnects",
    isLive: false,
    tags: ["Next.js", "Redis", "BullMQ", "FastAPI", "Ollama"],
  },
];

const ProjectGallery = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  const tabs = ["All", "Live Production", "Full-Stack", "AI & Systems", "Security"];

  const filteredItems = activeTab === "All"
    ? galleryItems
    : galleryItems.filter((item) => {
        if (activeTab === "Live Production") return item.isLive;
        return item.category === activeTab;
      });

  const handleOpenCaseStudy = (item) => {
    // Find corresponding item in featuredProjects if available
    const matched = featuredProjects.find((p) => p.id === item.id) || {
      ...item,
      name: item.title,
      problem: item.description,
      status: item.isLive ? "Production Live" : "Implemented System",
      technologies: item.tags,
    };
    setSelectedCaseStudy(matched);
  };

  return (
    <section id='gallery' className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Section Header */}
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12'>
        <div className='max-w-3xl'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
            <Sparkles className='w-3.5 h-3.5' />
            <span>Interactive Showcase</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
            Project <span className='text-emerald-gradient'>Gallery</span>.
          </h2>
          <p className='text-secondary text-base sm:text-lg mt-3 leading-relaxed'>
            Visual showcase of live production platforms, verified deployments, and engineering systems with direct launch links.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className='flex flex-wrap gap-2'>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                activeTab === tab
                  ? "bg-emerald-500 text-black shadow-emerald-sm font-bold"
                  : "bg-[#0D0F18] border border-white/10 text-gray-400 hover:text-white hover:border-white/20"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
      >
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className='h-full'
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                scale={1.02}
                transitionSpeed={400}
                className='p-5 rounded-3xl obsidian-card border border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between h-full group shadow-card'
              >
                <div>
                  {/* Thumbnail Container */}
                  <div className='relative w-full h-[210px] rounded-2xl overflow-hidden bg-[#06070B] border border-white/5'>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100'
                    />

                    {/* Gradient Overlay */}
                    <div className='absolute inset-0 bg-gradient-to-t from-[#0D0F18] via-transparent to-black/30' />

                    {/* Floating Badges */}
                    <div className='absolute top-3 left-3 right-3 flex items-center justify-between'>
                      <span className='px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-gray-200'>
                        {item.badge}
                      </span>

                      {item.isLive && (
                        <span className='px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-semibold flex items-center gap-1.5'>
                          <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse'></span>
                          Live
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className='mt-5 space-y-2'>
                    <span className='text-xs font-mono text-emerald-400 font-semibold block'>
                      {item.tagline}
                    </span>
                    <h3 className='text-xl font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1'>
                      {item.title}
                    </h3>
                    <p className='text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed'>
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Badges & Actions */}
                <div className='mt-5 pt-4 border-t border-white/10 space-y-4'>
                  {/* Tech tags */}
                  <div className='flex flex-wrap gap-1.5'>
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className='text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5'
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className='flex items-center justify-between gap-2 pt-1'>
                    <button
                      onClick={() => handleOpenCaseStudy(item)}
                      className='inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-white transition-colors'
                    >
                      <Eye className='w-3.5 h-3.5 text-emerald-400' />
                      <span>Case Study</span>
                    </button>

                    <div className='flex items-center gap-2'>
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 transition-colors'
                          title='GitHub Code'
                        >
                          <GithubIcon className='w-3.5 h-3.5' />
                        </a>
                      )}

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs font-mono flex items-center gap-1 shadow-emerald-sm transition-all'
                        >
                          <Globe className='w-3 h-3' />
                          <span>Visit Live</span>
                          <ArrowUpRight className='w-3 h-3' />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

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

export default ProjectGallery;
