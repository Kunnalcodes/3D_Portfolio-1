import React, { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { ExternalLink, ArrowRight, Eye, Sparkles } from "lucide-react";
import ProjectModal from "./ProjectModal";

const ProjectCard = ({
  index,
  project,
  onSelectProject,
}) => {
  const { name, description, tags, image, source_code_link, live_demo_link, categoryLabel } = project;

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.3, 0.75)}>
      <Tilt
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.02}
        transitionSpeed={450}
        className='bg-[#151030] p-5 rounded-3xl sm:w-[360px] w-full border border-white/10 hover:border-[#915eff]/40 transition-all duration-300 card-glow flex flex-col justify-between h-full'
      >
        <div>
          {/* Card Image */}
          <div className='relative w-full h-[230px] rounded-2xl overflow-hidden group'>
            <img
              src={image}
              alt={name}
              className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
            />

            {/* Floating Action Buttons */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between'>
              <div className='flex justify-between items-center'>
                <span className='px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold backdrop-blur-md'>
                  {categoryLabel}
                </span>

                <div className='flex items-center gap-2'>
                  {source_code_link && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(source_code_link, "_blank");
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

                  {live_demo_link && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(live_demo_link, "_blank");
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
                onClick={() => onSelectProject(project)}
                className='w-full py-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors'
              >
                <Eye className='w-3.5 h-3.5' />
                <span>Quick View Case Study</span>
              </button>
            </div>
          </div>

          {/* Card Info */}
          <div className='mt-5'>
            <h3
              onClick={() => onSelectProject(project)}
              className='text-white font-bold text-[22px] hover:text-[#915eff] transition-colors cursor-pointer line-clamp-1'
            >
              {name}
            </h3>
            <p className='mt-2 text-secondary text-[14px] line-clamp-3 leading-relaxed'>
              {description}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className='mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[12px] font-medium ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Show top 3 featured projects on Home page
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Featured Projects.</h2>
      </motion.div>

      <div className='w-full flex flex-col md:flex-row md:items-end justify-between gap-4'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Explore a curated selection of full-stack applications, real-time analytics suites, and systems engineering projects with live repositories and case studies.
        </motion.p>

        <Link
          to='/projects'
          className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#915eff] hover:bg-[#915eff]/10 text-white text-sm font-semibold transition-all duration-300 w-fit shrink-0'
        >
          <Sparkles className='w-4 h-4 text-[#915eff]' />
          <span>View All Projects</span>
          <ArrowRight className='w-4 h-4 text-secondary' />
        </Link>
      </div>

      <div className='mt-16 flex flex-wrap gap-7 justify-center lg:justify-start'>
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            project={project}
            onSelectProject={setSelectedProject}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default SectionWrapper(Works, "");
