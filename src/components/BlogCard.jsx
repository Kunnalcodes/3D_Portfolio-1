import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Calendar, ArrowRight } from "lucide-react";

const BlogCard = ({ blog, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 115,
        damping: 18,
        delay: index * 0.09,
      }}
      whileHover={{ y: -5 }}
      className='group relative rounded-3xl obsidian-card border border-slate-200/80 hover:border-pink-300 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300'
    >
      <div>
        {/* Top Metadata */}
        <div className='flex items-center justify-between gap-2 mb-4 flex-wrap'>
          <span className='text-xs font-mono font-semibold text-pink-600 uppercase tracking-wider'>
            {blog.category}
          </span>
          <div className='flex items-center gap-3 text-slate-500 text-xs'>
            <span className='flex items-center gap-1'>
              <Clock className='w-3.5 h-3.5' />
              {blog.readTime}
            </span>
            <span>·</span>
            <span className='flex items-center gap-1'>
              <Calendar className='w-3.5 h-3.5' />
              {blog.date}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className='text-slate-900 font-bold text-lg sm:text-xl group-hover:text-pink-600 transition-colors line-clamp-2 leading-snug'>
          <Link to={`/blogs/${blog.slug}`}>
            {blog.title}
          </Link>
        </h3>

        {/* Summary */}
        <p className='text-slate-600 text-sm mt-3 line-clamp-3 leading-relaxed'>
          {blog.summary}
        </p>
      </div>

      {/* Footer Tags & Link */}
      <div className='mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4'>
        <div className='flex flex-wrap gap-1.5 max-w-[70%]'>
          {blog.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className='text-[11px] font-mono text-violet-800 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-md'
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={`/blogs/${blog.slug}`}
          className='flex items-center gap-1 text-sm font-semibold text-pink-600 group-hover:text-violet-700 group-hover:translate-x-1 transition-all'
        >
          <span>Read</span>
          <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </motion.article>
  );
};

export default BlogCard;
