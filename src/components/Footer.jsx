import React from "react";
import { Link } from "react-router-dom";
import { personalInfo } from "../constants";

const Footer = () => {
  return (
    <footer className='border-t border-[#2A2630] bg-[#0C0B0E] py-10 mt-16'>
      <div className='max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#9E96A6]'>
        <div>
          <p className='text-[#F5F3F7] font-semibold'>{personalInfo.name}</p>
          <p className='text-xs font-mono mt-0.5'>{personalInfo.roleLine}</p>
        </div>

        <div className='flex flex-wrap items-center gap-5 text-xs font-mono'>
          <a
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#D6A8D8] transition-colors'
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#D6A8D8] transition-colors'
          >
            LinkedIn
          </a>
          <Link to='/contact' className='hover:text-[#D6A8D8] transition-colors'>
            Contact
          </Link>
          <Link to='/blogs' className='hover:text-[#D6A8D8] transition-colors'>
            Notes
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
