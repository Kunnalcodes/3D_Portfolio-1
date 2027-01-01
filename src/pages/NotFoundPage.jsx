import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className='max-w-3xl mx-auto px-5 sm:px-8 pt-36 pb-24 text-center space-y-5'>
      <p className='text-xs font-mono text-[#10B981] uppercase tracking-widest'>404</p>
      <h1 className='text-3xl sm:text-4xl font-extrabold text-[#FAFAFA]'>Page not found</h1>
      <p className='text-sm text-[#A1A1AA]'>The page you requested does not exist.</p>
      <div>
        <Link
          to='/'
          className='inline-block px-5 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#09090B] font-semibold text-sm transition-colors'
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
