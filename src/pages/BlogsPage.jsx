import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { blogs } from "../constants";
import { BlogCard, StarsCanvas } from "../components";
import { Search, BookOpen, Clock, Calendar, ArrowRight, MessageSquare } from "lucide-react";

const blogCategories = [
  "All",
  "Web Development",
  "Data Science",
  "Systems Programming",
  "3D & WebGL",
];

const BlogsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" || blog.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        blog.title.toLowerCase().includes(query) ||
        blog.summary.toLowerCase().includes(query) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredBlog = blogs[0];

  return (
    <div className='relative z-0 bg-[#08090E] pt-28 pb-20 min-h-screen'>
      <StarsCanvas />

      <div className='max-w-7xl mx-auto px-6 sm:px-12 relative z-10 space-y-12'>
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10'
        >
          <div>
            <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2'>
              Technical Engineering Insights
            </p>
            <h1 className='text-4xl sm:text-6xl font-black text-white tracking-tight'>
              Blogs &amp; <span className='text-brand-gradient'>Writeups</span>
            </h1>
            <p className='text-slate-400 text-base sm:text-lg max-w-2xl mt-3 leading-relaxed'>
              Deep dives into full-stack software architecture, data analytics telemetry in Python, zero-overhead memory in C, and interactive 3D WebGL graphics.
            </p>
          </div>

          <div className='p-4 rounded-2xl obsidian-card border border-white/10 text-center sm:text-right shrink-0'>
            <span className='text-3xl font-black text-white'>{blogs.length}</span>
            <p className='text-xs text-slate-400 mt-0.5'>Technical Articles</p>
          </div>
        </motion.div>

        {/* Featured Blog Highlight Banner */}
        {!searchQuery && activeCategory === "All" && featuredBlog && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='relative rounded-3xl overflow-hidden obsidian-card border border-white/15 p-8 sm:p-12 card-glow'
          >
            <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-violet-500/15 to-transparent blur-3xl pointer-events-none' />

            <div className='max-w-3xl relative z-10 space-y-4'>
              <div className='flex items-center gap-3 flex-wrap'>
                <span className='text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider'>
                  Featured Writeup
                </span>
                <span className='text-xs text-slate-400 flex items-center gap-1'>
                  <Clock className='w-3.5 h-3.5' />
                  {featuredBlog.readTime}
                </span>
                <span className='text-xs text-slate-400 flex items-center gap-1'>
                  <Calendar className='w-3.5 h-3.5' />
                  {featuredBlog.date}
                </span>
              </div>

              <h2 className='text-2xl sm:text-4xl font-extrabold text-white leading-tight hover:text-emerald-300 transition-colors'>
                <Link to={`/blogs/${featuredBlog.slug}`}>
                  {featuredBlog.title}
                </Link>
              </h2>

              <p className='text-slate-300 text-sm sm:text-base leading-relaxed'>
                {featuredBlog.summary}
              </p>

              <div className='pt-2 flex flex-wrap items-center gap-4'>
                <Link
                  to={`/blogs/${featuredBlog.slug}`}
                  className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold flex items-center gap-2 shadow-emerald-sm hover:scale-[1.02] transition-all'
                >
                  <span>Read Full Article</span>
                  <ArrowRight className='w-4 h-4' />
                </Link>

                <div className='flex items-center gap-2'>
                  {featuredBlog.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className='text-xs text-violet-300 bg-violet-500/10 px-2.5 py-1 rounded-lg border border-violet-500/20 font-mono'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter and Search Bar */}
        <div className='flex flex-col lg:flex-row items-center justify-between gap-4 obsidian-card p-4 rounded-2xl border border-white/10'>
          <div className='flex flex-wrap items-center gap-2 w-full lg:w-auto'>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-emerald-500 text-black shadow-emerald-sm font-bold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className='relative w-full lg:w-72'>
            <Search className='w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2' />
            <input
              type='text'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search writeups...'
              className='w-full pl-10 pr-4 py-2 rounded-xl bg-[#06070B] border border-white/10 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors'
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white'
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Blog Results Grid */}
        {filteredBlogs.length > 0 ? (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {filteredBlogs.map((blog, index) => (
              <BlogCard key={blog.slug} blog={blog} index={index} />
            ))}
          </div>
        ) : (
          <div className='text-center py-20 obsidian-card rounded-3xl border border-white/10'>
            <BookOpen className='w-12 h-12 text-slate-500 mx-auto mb-3' />
            <h3 className='text-xl font-bold text-white'>No Articles Found</h3>
            <p className='text-slate-400 text-sm mt-1 max-w-md mx-auto'>
              No writeups matched &ldquo;{searchQuery}&rdquo;. Try selecting another category or resetting the search.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className='mt-4 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors'
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Interactive Discussion Prompt */}
        <div className='obsidian-card rounded-3xl p-8 sm:p-10 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='space-y-2 text-center md:text-left'>
            <h3 className='text-xl sm:text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2'>
              <MessageSquare className='w-5 h-5 text-emerald-400' /> Want to request a writeup or discuss a topic?
            </h3>
            <p className='text-slate-400 text-sm max-w-xl'>
              I regularly write about full-stack engineering challenges, performance tuning, and 3D web animations. Feel free to connect!
            </p>
          </div>

          <Link
            to='/contact'
            className='px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold shadow-emerald-sm transition-all shrink-0'
          >
            Start Conversation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
