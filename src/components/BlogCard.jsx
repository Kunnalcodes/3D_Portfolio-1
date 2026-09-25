import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";

const BlogCard = ({ blog, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className='group relative rounded-3xl glassmorphism border border-white/10 hover:border-[#915eff]/40 p-6 sm:p-7 flex flex-col justify-between card-glow transition-all duration-300'
    >
      <div>
        {/* Top Badges */}
        <div className='flex items-center justify-between gap-2 mb-4 flex-wrap'>
          <span className='px-3 py-1 rounded-full text-xs font-semibold bg-[#915eff]/20 text-[#c084fc] border border-[#915eff]/30 flex items-center gap-1.5'>
            <BookOpen className='w-3 h-3' />
            {blog.category}
          </span>
          <div className='flex items-center gap-3 text-secondary text-xs'>
            <span className='flex items-center gap-1'>
              <Clock className='w-3.5 h-3.5' />
              {blog.readTime}
            </span>
            <span>•</span>
            <span className='flex items-center gap-1'>
              <Calendar className='w-3.5 h-3.5' />
              {blog.date}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className='text-white font-bold text-lg sm:text-xl group-hover:text-[#915eff] transition-colors line-clamp-2 leading-snug'>
          <Link to={`/blogs/${blog.slug}`}>
            {blog.title}
          </Link>
        </h3>

        {/* Summary */}
        <p className='text-secondary text-sm mt-3 line-clamp-3 leading-relaxed'>
          {blog.summary}
        </p>
      </div>

      {/* Footer Tags & Link */}
      <div className='mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4'>
        <div className='flex flex-wrap gap-1.5 max-w-[70%]'>
          {blog.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className='text-[11px] font-medium text-secondary bg-white/5 px-2 py-0.5 rounded-md'
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          to={`/blogs/${blog.slug}`}
          className='flex items-center gap-1 text-sm font-semibold text-[#915eff] group-hover:text-[#ff5ed1] group-hover:translate-x-1 transition-all'
        >
          <span>Read</span>
          <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </motion.article>
  );
};

export default BlogCard;
