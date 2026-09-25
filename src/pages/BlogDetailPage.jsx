import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs, personalInfo } from "../constants";
import { StarsCanvas, BlogCard } from "../components";
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  Share2,
  Copy,
  Check,
  BookOpen,
  ChevronRight,
  Terminal,
  Sparkles,
} from "lucide-react";

const CodeBlock = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='my-6 rounded-2xl overflow-hidden border border-white/15 bg-[#08051a] shadow-xl'>
      <div className='flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/10 text-xs font-mono text-secondary'>
        <div className='flex items-center gap-2'>
          <span className='w-3 h-3 rounded-full bg-red-500/80 inline-block'></span>
          <span className='w-3 h-3 rounded-full bg-yellow-500/80 inline-block'></span>
          <span className='w-3 h-3 rounded-full bg-green-500/80 inline-block'></span>
          <span className='ml-2 text-gray-400 font-semibold uppercase'>{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className='flex items-center gap-1 text-xs hover:text-white transition-colors'
        >
          {copied ? (
            <>
              <Check className='w-3.5 h-3.5 text-emerald-400' />
              <span className='text-emerald-400'>Copied!</span>
            </>
          ) : (
            <>
              <Copy className='w-3.5 h-3.5' />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className='p-4 text-xs sm:text-sm font-mono text-gray-200 overflow-x-auto leading-relaxed'>
        <code>{code}</code>
      </pre>
    </div>
  );
};

const BlogDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [linkCopied, setLinkCopied] = useState(false);

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className='relative z-0 bg-primary min-h-screen pt-32 pb-20 flex items-center justify-center'>
        <StarsCanvas />
        <div className='text-center p-8 glassmorphism rounded-3xl border border-white/10 max-w-md mx-4 relative z-10'>
          <BookOpen className='w-12 h-12 text-[#915eff] mx-auto mb-4' />
          <h2 className='text-2xl font-bold text-white'>Article Not Found</h2>
          <p className='text-secondary text-sm mt-2'>
            The blog post you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to='/blogs'
            className='mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#915eff] text-white text-sm font-semibold'
          >
            <ArrowLeft className='w-4 h-4' />
            <span>Back to All Blogs</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedBlogs = blogs.filter((b) => b.slug !== slug).slice(0, 2);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    }
  };

  return (
    <div className='relative z-0 bg-primary pt-28 pb-20 min-h-screen'>
      <StarsCanvas />

      <div className='max-w-4xl mx-auto px-6 sm:px-10 relative z-10 space-y-10'>
        {/* Navigation Breadcrumb */}
        <div className='flex items-center justify-between gap-4'>
          <button
            onClick={() => navigate("/blogs")}
            className='inline-flex items-center gap-2 text-secondary hover:text-white text-xs sm:text-sm font-medium transition-colors'
          >
            <ArrowLeft className='w-4 h-4' />
            <span>Back to Blogs</span>
          </button>

          <button
            onClick={handleShare}
            className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#915eff] hover:bg-[#915eff]/10 text-xs sm:text-sm text-secondary hover:text-white transition-all'
          >
            {linkCopied ? (
              <>
                <Check className='w-3.5 h-3.5 text-emerald-400' />
                <span className='text-emerald-400'>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className='w-3.5 h-3.5' />
                <span>Share Writeup</span>
              </>
            )}
          </button>
        </div>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='space-y-4 pb-8 border-b border-white/10'
        >
          <div className='flex items-center gap-3 flex-wrap'>
            <span className='px-3.5 py-1 rounded-full text-xs font-bold bg-[#915eff]/20 text-[#c084fc] border border-[#915eff]/40'>
              {blog.category}
            </span>
            <span className='text-xs text-secondary flex items-center gap-1'>
              <Clock className='w-3.5 h-3.5' />
              {blog.readTime}
            </span>
            <span>•</span>
            <span className='text-xs text-secondary flex items-center gap-1'>
              <Calendar className='w-3.5 h-3.5' />
              {blog.date}
            </span>
          </div>

          <h1 className='text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight'>
            {blog.title}
          </h1>

          {/* Author info pill */}
          <div className='flex items-center gap-3 pt-2'>
            <div className='w-10 h-10 rounded-full bg-gradient-to-tr from-[#915eff] to-[#ff5ed1] p-[2px]'>
              <div className='w-full h-full bg-[#100d25] rounded-full flex items-center justify-center text-white font-bold text-sm'>
                KS
              </div>
            </div>
            <div>
              <p className='text-sm font-semibold text-white'>{blog.author}</p>
              <p className='text-xs text-secondary'>Computer Science & Full Stack Developer</p>
            </div>
          </div>
        </motion.header>

        {/* Summary Callout */}
        <div className='p-6 rounded-2xl glassmorphism border-l-4 border-l-[#915eff] border-y border-r border-white/10'>
          <p className='text-base sm:text-lg text-gray-200 italic font-medium leading-relaxed'>
            "{blog.summary}"
          </p>
        </div>

        {/* Article Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='space-y-6 text-gray-300 leading-relaxed text-base sm:text-lg'
        >
          {blog.content.map((block, idx) => {
            if (block.type === "paragraph") {
              return (
                <p key={idx} className='leading-relaxed text-gray-300'>
                  {block.text}
                </p>
              );
            }
            if (block.type === "heading") {
              return (
                <h2
                  key={idx}
                  className='text-2xl sm:text-3xl font-bold text-white pt-6 pb-2 text-[#915eff]'
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "code") {
              return (
                <CodeBlock
                  key={idx}
                  language={block.language || "javascript"}
                  code={block.code}
                />
              );
            }
            if (block.type === "list") {
              return (
                <ul key={idx} className='space-y-2.5 my-4 pl-2'>
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className='flex items-start gap-3 text-base text-gray-200'>
                      <span className='w-2 h-2 rounded-full bg-[#915eff] mt-2 shrink-0'></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </motion.div>

        {/* Tags */}
        <div className='pt-8 border-t border-white/10 flex items-center gap-2 flex-wrap'>
          <span className='text-xs text-secondary font-semibold uppercase tracking-wider mr-2'>
            Topics:
          </span>
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className='px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-secondary font-medium'
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author Bio Card */}
        <div className='glassmorphism rounded-3xl p-6 sm:p-8 border border-white/15 flex flex-col sm:flex-row items-center sm:items-start gap-5'>
          <div className='w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#915eff] to-[#3b82f6] p-[2px] shrink-0'>
            <div className='w-full h-full bg-[#050816] rounded-[14px] flex items-center justify-center text-white font-black text-xl'>
              KS
            </div>
          </div>
          <div className='space-y-2 text-center sm:text-left'>
            <h3 className='text-white font-bold text-lg'>Written by Kunal Sharma</h3>
            <p className='text-secondary text-xs sm:text-sm leading-relaxed'>
              Computer Science student at GNA University. Building full-stack web products, performance-engineered APIs, and interactive 3D graphics.
            </p>
            <div className='pt-2 flex items-center justify-center sm:justify-start gap-3'>
              <a
                href={personalInfo.github}
                target='_blank'
                rel='noopener noreferrer'
                className='text-xs text-[#915eff] hover:underline font-semibold'
              >
                GitHub Profile →
              </a>
              <a
                href={personalInfo.linkedin}
                target='_blank'
                rel='noopener noreferrer'
                className='text-xs text-[#3b82f6] hover:underline font-semibold'
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>

        {/* Related Writeups */}
        {relatedBlogs.length > 0 && (
          <div className='pt-10 space-y-6'>
            <h3 className='text-2xl font-bold text-white flex items-center gap-2'>
              <Sparkles className='w-5 h-5 text-[#915eff]' /> More Engineering Writeups
            </h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {relatedBlogs.map((b, i) => (
                <BlogCard key={b.slug} blog={b} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetailPage;
