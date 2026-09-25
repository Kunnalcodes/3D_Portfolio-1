import React from "react";
import { Link } from "react-router-dom";
import { StarsCanvas } from "../components";
import { Home, ArrowLeft, Compass } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className='relative z-0 bg-primary min-h-screen flex items-center justify-center px-6'>
      <StarsCanvas />

      <div className='text-center glassmorphism p-10 sm:p-16 rounded-3xl border border-white/15 max-w-lg mx-auto relative z-10 space-y-6 card-glow'>
        <div className='w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#915eff] to-[#ff5ed1] p-[2px] mx-auto'>
          <div className='w-full h-full bg-[#050816] rounded-[22px] flex items-center justify-center text-white'>
            <Compass className='w-10 h-10 text-[#915eff] animate-spin' style={{ animationDuration: '8s' }} />
          </div>
        </div>

        <div>
          <h1 className='text-6xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#915eff] via-[#ff5ed1] to-[#3b82f6]'>
            404
          </h1>
          <h2 className='text-2xl font-bold text-white mt-2'>Lost in Cyberspace</h2>
          <p className='text-secondary text-sm sm:text-base mt-2'>
            The coordinate or page you are trying to access does not exist in this galaxy.
          </p>
        </div>

        <div className='pt-4 flex flex-wrap items-center justify-center gap-4'>
          <Link
            to='/'
            className='px-6 py-3 rounded-full bg-gradient-to-r from-[#915eff] to-[#3b82f6] text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#915eff]/30 hover:scale-105 transition-all'
          >
            <Home className='w-4 h-4' />
            <span>Return to Orbit (Home)</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
