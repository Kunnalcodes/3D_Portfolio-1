import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { featuredProjects } from "../constants";
import { TracklaneWeb, carrent, SchoolManagement, TrackLane } from "../assets";
import { ArrowUpRight, Globe, Eye } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";

const galleryItems = [
  {
    id: "thread-security",
    title: "Thread Security Platform",
    category: "Live Production",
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
    title: "WhiteCabz: Vehicle & Cab Booking",
    category: "Live Production",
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
    title: "Tracklane: Live Sporting Analytics",
    category: "Full-Stack",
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
    title: "Webvitals: Evidence-Backed Security Scanner",
    category: "Security",
    tagline: "10 Probing Modules · TLS · Headers · Risk Engine",
    description: "Automated vulnerability scanner that validates proof before generating conclusions, eliminating speculative false positives.",
    image: SchoolManagement,
    liveUrl: null,
    githubUrl: "https://github.com/Kunalconnects",
    isLive: false,
    tags: ["AppSec", "VAPT", "TLS Probing", "Security Automation"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 115,
      damping: 18,
    },
  },
};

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
    <section id='gallery' className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12'
      >
        <div className='max-w-3xl'>
          <p className='text-[11px] font-mono text-violet-700 font-semibold uppercase tracking-[0.2em] mb-2.5'>
            Interactive Showcase
          </p>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
            Project <span className='text-brand-gradient'>Gallery</span>.
          </h2>
          <p className='text-slate-600 text-base sm:text-lg mt-3 leading-relaxed'>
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
                  ? "bg-pink-600 text-white shadow-pink-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-pink-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Grid: Sequential Cascade */}
      <motion.div
        layout
        variants={containerVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: "-60px" }}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
      >
        <AnimatePresence mode='popLayout'>
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              variants={cardVariants}
              initial='hidden'
              animate='visible'
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className='h-full'
            >
              <Tilt
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.015}
                transitionSpeed={400}
                className='p-5 rounded-3xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-all duration-300 flex flex-col justify-between h-full group'
              >
                <div>
                  {/* Thumbnail Container */}
                  <div className='relative w-full h-[210px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70'>
                    <motion.img
                      initial={{ scale: 1.08 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: index * 0.08 }}
                      src={item.image}
                      alt={item.title}
                      className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent' />
                  </div>

                  {/* Card Content */}
                  <div className='mt-5 space-y-2'>
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-xs font-mono text-violet-700 font-semibold block truncate'>
                        {item.tagline}
                      </span>
                      {item.isLive && (
                        <span className='text-[11px] font-mono text-pink-600 font-semibold shrink-0'>
                          Live
                        </span>
                      )}
                    </div>
                    <h3 className='text-xl font-bold text-slate-900 group-hover:text-pink-600 transition-colors line-clamp-1'>
                      {item.title}
                    </h3>
                    <p className='text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed'>
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Tags & Actions */}
                <div className='mt-5 pt-4 border-t border-slate-100 space-y-4'>
                  <div className='flex flex-wrap gap-1.5'>
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className='text-[11px] font-mono px-2.5 py-0.5 rounded bg-pink-50/70 text-slate-700 border border-pink-100'
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className='flex items-center justify-between gap-2 pt-1'>
                    <button
                      onClick={() => handleOpenCaseStudy(item)}
                      className='inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 hover:text-pink-600 font-semibold transition-colors'
                    >
                      <Eye className='w-3.5 h-3.5 text-violet-600' />
                      <span>Case Study</span>
                    </button>

                    <div className='flex items-center gap-2'>
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='p-2 rounded-lg bg-slate-50 hover:bg-pink-50 text-slate-600 hover:text-pink-600 border border-slate-200 transition-colors'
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
                          className='px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs font-mono flex items-center gap-1 shadow-violet-sm transition-all'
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
