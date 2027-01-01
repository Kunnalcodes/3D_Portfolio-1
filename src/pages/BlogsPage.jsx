import React from "react";
import { Link } from "react-router-dom";
import { blogs } from "../constants";
import { ArrowRight } from "lucide-react";

const BlogsPage = () => {
  return (
    <div className='max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-10'>
      <div className='space-y-2'>
        <p className='text-xs font-mono text-[#10B981] uppercase tracking-widest'>Notes</p>
        <h1 className='text-3xl sm:text-4xl font-extrabold text-[#FAFAFA] tracking-tight'>
          Engineering Notes
        </h1>
        <p className='text-base text-[#A1A1AA]'>
          Short writeups on web engineering and application security.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {blogs.map((blog) => (
          <article
            key={blog.slug}
            className='card-interactive rounded-2xl p-6 flex flex-col justify-between space-y-4'
          >
            <div className='space-y-2'>
              <p className='text-xs font-mono text-[#10B981]'>
                {blog.category} · {blog.readTime} · {blog.date}
              </p>
              <h2 className='text-xl font-bold text-[#FAFAFA]'>
                <Link to={`/blogs/${blog.slug}`} className='hover:text-[#10B981] transition-colors'>
                  {blog.title}
                </Link>
              </h2>
              <p className='text-sm text-[#A1A1AA] leading-relaxed'>{blog.summary}</p>
            </div>

            <Link
              to={`/blogs/${blog.slug}`}
              className='text-xs font-mono font-semibold text-[#10B981] inline-flex items-center gap-1'
            >
              <span>Read note</span>
              <ArrowRight className='w-3.5 h-3.5' />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
