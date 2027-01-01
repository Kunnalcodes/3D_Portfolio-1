import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../constants";
import { ArrowLeft } from "lucide-react";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className='max-w-3xl mx-auto px-5 sm:px-8 pt-32 pb-16 space-y-4'>
        <h1 className='text-2xl font-bold text-[#F5F3F7]'>Note not found</h1>
        <Link to='/blogs' className='text-sm font-mono text-[#D6A8D8] inline-flex items-center gap-1.5'>
          <ArrowLeft className='w-4 h-4' /> Back to notes
        </Link>
      </div>
    );
  }

  return (
    <article className='max-w-3xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8'>
      <Link to='/blogs' className='text-xs font-mono text-[#9E96A6] hover:text-[#D6A8D8] inline-flex items-center gap-1.5'>
        <ArrowLeft className='w-4 h-4' /> Back to notes
      </Link>

      <header className='space-y-3 border-b border-[#2A2630] pb-6'>
        <p className='text-xs font-mono text-[#D6A8D8]'>
          {blog.category} · {blog.readTime} · {blog.date}
        </p>
        <h1 className='text-3xl sm:text-4xl font-extrabold text-[#F5F3F7] tracking-tight'>
          {blog.title}
        </h1>
        <p className='text-base text-[#9E96A6] leading-relaxed'>{blog.summary}</p>
      </header>

      <div className='space-y-5 text-base text-[#DDD6E3] leading-relaxed'>
        {blog.content.map((block, i) => {
          if (block.type === "heading") {
            return (
              <h2 key={i} className='text-xl font-bold text-[#F5F3F7] pt-3'>
                {block.text}
              </h2>
            );
          }
          return <p key={i}>{block.text}</p>;
        })}
      </div>
    </article>
  );
};

export default BlogDetailPage;
