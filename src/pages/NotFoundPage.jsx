import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className='max-w-3xl mx-auto px-5 sm:px-8 pt-36 pb-24 text-center space-y-5'>
      <p className='text-xs font-mono text-[#D6A8D8] uppercase tracking-widest'>404</p>
      <h1 className='text-3xl sm:text-4xl font-extrabold text-[#F5F3F7]'>Page not found</h1>
      <p className='text-sm text-[#9E96A6]'>The page you requested does not exist.</p>
      <div>
        <Link
          to='/'
          className='inline-block px-5 py-2.5 rounded-lg bg-[#D6A8D8] hover:bg-[#E6C6E8] text-[#0C0B0E] font-semibold text-sm transition-colors'
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
