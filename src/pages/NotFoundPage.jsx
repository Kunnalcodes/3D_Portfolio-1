import React from "react";
import { Link } from "react-router-dom";
import { StarsCanvas } from "../components";
import { Home, Compass } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen flex items-center justify-center px-6'>
      <StarsCanvas />

      <div className='text-center obsidian-card p-10 sm:p-16 rounded-3xl border border-white/15 max-w-lg mx-auto relative z-10 space-y-6 card-glow'>
        <div className='w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-400 to-violet-500 p-[2px] mx-auto'>
          <div className='w-full h-full bg-[#08090E] rounded-[22px] flex items-center justify-center'>
            <Compass className='w-10 h-10 text-emerald-400 animate-spin' style={{ animationDuration: '8s' }} />
          </div>
        </div>

        <div>
          <h1 className='text-6xl sm:text-8xl font-black text-brand-gradient'>
            404
          </h1>
          <h2 className='text-2xl font-bold text-white mt-2'>Page Not Found</h2>
          <p className='text-slate-400 text-sm sm:text-base mt-2'>
            The page you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className='pt-4 flex flex-wrap items-center justify-center gap-4'>
          <Link
            to='/'
            className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold flex items-center gap-2 shadow-emerald-sm hover:scale-[1.02] transition-all'
          >
            <Home className='w-4 h-4' />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
