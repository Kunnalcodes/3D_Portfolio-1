import React from "react";
import { Link } from "react-router-dom";
import { navLinks, personalInfo } from "../constants";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className='w-full bg-[#06070B] border-t border-white/10 pt-16 pb-12 relative z-10'>
      <div className='max-w-7xl mx-auto px-6 sm:px-12'>
        <div className='flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-white/10'>
          {/* Left info */}
          <div className='space-y-3'>
            <h3 className='text-xl font-bold text-white tracking-tight'>
              {personalInfo.name}
            </h3>
            <p className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
              {personalInfo.title}
            </p>
            <p className='text-secondary text-xs sm:text-sm max-w-md leading-relaxed'>
              Full-Stack · AI Engineering · Cloud Services · Application Security
            </p>
            <div className='flex items-center gap-3 pt-2'>
              <a
                href={personalInfo.github}
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center text-gray-400 transition-colors'
                aria-label='GitHub'
              >
                <GithubIcon className='w-4 h-4' />
              </a>
              <a
                href={personalInfo.linkedin}
                target='_blank'
                rel='noopener noreferrer'
                className='w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center text-gray-400 transition-colors'
                aria-label='LinkedIn'
              >
                <LinkedinIcon className='w-4 h-4' />
              </a>
            </div>
          </div>

          {/* Right Navigation */}
          <div className='flex flex-col sm:flex-row gap-8 sm:gap-12'>
            <ul className='grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs'>
              {navLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    to={link.path}
                    className='text-gray-400 hover:text-white transition-colors block py-1'
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className='pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500'>
          <p className='text-center sm:text-left'>
            Building at the intersection of software, intelligence, cloud and security. · © {new Date().getFullYear()} Kunal Sharma.
          </p>

          <button
            onClick={scrollToTop}
            className='flex items-center gap-1.5 text-gray-400 hover:text-emerald-400 transition-colors'
            aria-label='Back to Top'
          >
            <span>Back to top</span>
            <ArrowUp className='w-3.5 h-3.5' />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
