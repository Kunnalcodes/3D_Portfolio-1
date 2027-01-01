import React from "react";
import { Link } from "react-router-dom";
import { navLinks, personalInfo } from "../constants";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { EarthCanvas } from "./canvas";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className='w-full bg-gradient-to-b from-[#08090E] via-[#07080D] to-[#05060A] border-t border-white/10 pt-16 pb-12 relative z-10 overflow-hidden'>
      {/* Subtle atmospheric glow */}
      <div className='absolute bottom-0 right-10 w-[420px] h-[320px] rounded-full bg-emerald-500/5 blur-[110px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-6 sm:px-12 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-white/10'>
          {/* Left info & Navigation */}
          <div className='lg:col-span-7 space-y-8'>
            <div className='space-y-3'>
              <h3 className='text-2xl font-black text-white tracking-tight'>
                {personalInfo.name}
              </h3>
              <p className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
                {personalInfo.title}
              </p>
              <p className='text-slate-400 text-sm max-w-md leading-relaxed'>
                Full-Stack · AI Engineering · Cloud Services · Application Security
              </p>
              <div className='flex items-center gap-3 pt-2'>
                <a
                  href={personalInfo.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-400/60 hover:text-emerald-400 flex items-center justify-center text-slate-300 transition-colors'
                  aria-label='GitHub'
                >
                  <GithubIcon className='w-4 h-4' />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-violet-400/60 hover:text-violet-400 flex items-center justify-center text-slate-300 transition-colors'
                  aria-label='LinkedIn'
                >
                  <LinkedinIcon className='w-4 h-4' />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <ul className='grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 font-mono text-xs max-w-md'>
                {navLinks.map((link) => (
                  <li key={link.title}>
                    <Link
                      to={link.path}
                      className='text-slate-400 hover:text-emerald-400 transition-colors block py-1 font-medium'
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 3D Model */}
          <div className='lg:col-span-5 flex flex-col items-center'>
            <div className='w-full h-[250px] sm:h-[290px] rounded-3xl obsidian-card border border-white/10 overflow-hidden relative'>
              <EarthCanvas />
            </div>
            <span className='text-[11px] font-mono text-slate-500 mt-2.5'>
              Interactive 3D Globe · Drag to rotate
            </span>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className='pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500'>
          <p className='text-center sm:text-left'>
            Building at the intersection of software, intelligence, cloud and security. · © {new Date().getFullYear()} Kunal Sharma.
          </p>

          <button
            onClick={scrollToTop}
            className='flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 font-semibold transition-colors'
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
