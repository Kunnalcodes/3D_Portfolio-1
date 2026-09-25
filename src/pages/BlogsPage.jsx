import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { blogs } from "../constants";
import { BlogCard, StarsCanvas } from "../components";
import { Search, BookOpen, Clock, Calendar, ArrowRight, Sparkles, MessageSquare, Terminal } from "lucide-react";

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
    <div className='relative z-0 bg-primary pt-28 pb-20 min-h-screen'>
      <StarsCanvas />

      <div className='max-w-7xl mx-auto px-6 sm:px-12 relative z-10 space-y-12'>
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10'
        >
          <div>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00cea8]/10 border border-[#00cea8]/20 text-[#00cea8] text-xs font-semibold uppercase tracking-wider mb-2'>
              <BookOpen className='w-3.5 h-3.5' />
              <span>Technical Engineering Insights</span>
            </div>
            <h1 className='text-4xl sm:text-6xl font-black text-white tracking-tight'>
              Blogs & <span className='text-[#915eff]'>Writeups</span>
            </h1>
            <p className='text-secondary text-base sm:text-lg max-w-2xl mt-3 leading-relaxed'>
              Deep dives into full-stack software architecture, data analytics telemetry in Python, zero-overhead memory in C, and interactive 3D WebGL graphics.
            </p>
          </div>

          <div className='p-4 rounded-2xl glassmorphism border border-white/10 text-center sm:text-right shrink-0'>
            <span className='text-3xl font-black text-white'>{blogs.length}</span>
            <p className='text-xs text-secondary mt-0.5'>Technical Articles</p>
          </div>
        </motion.div>

        {/* Featured Blog Highlight Banner (if no active search) */}
        {!searchQuery && activeCategory === "All" && featuredBlog && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='relative rounded-3xl overflow-hidden glassmorphism border border-white/15 p-8 sm:p-12 card-glow'
          >
            <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#915eff]/20 to-transparent blur-3xl pointer-events-none' />

            <div className='max-w-3xl relative z-10 space-y-4'>
              <div className='flex items-center gap-3 flex-wrap'>
                <span className='px-3 py-1 rounded-full text-xs font-bold bg-[#915eff] text-white'>
                  ⭐ Featured Writeup
                </span>
                <span className='text-xs text-secondary flex items-center gap-1'>
                  <Clock className='w-3.5 h-3.5' />
                  {featuredBlog.readTime}
                </span>
                <span className='text-xs text-secondary flex items-center gap-1'>
                  <Calendar className='w-3.5 h-3.5' />
                  {featuredBlog.date}
                </span>
              </div>

              <h2 className='text-2xl sm:text-4xl font-extrabold text-white leading-tight hover:text-[#915eff] transition-colors'>
                <Link to={`/blogs/${featuredBlog.slug}`}>
                  {featuredBlog.title}
                </Link>
              </h2>

              <p className='text-gray-300 text-sm sm:text-base leading-relaxed'>
                {featuredBlog.summary}
              </p>

              <div className='pt-2 flex flex-wrap items-center gap-4'>
                <Link
                  to={`/blogs/${featuredBlog.slug}`}
                  className='px-6 py-3 rounded-full bg-gradient-to-r from-[#915eff] to-[#3b82f6] text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#915eff]/30 hover:scale-105 transition-all'
                >
                  <span>Read Full Article</span>
                  <ArrowRight className='w-4 h-4' />
                </Link>

                <div className='flex items-center gap-2'>
                  {featuredBlog.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className='text-xs text-secondary bg-white/5 px-2.5 py-1 rounded-lg border border-white/5'
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter and Search Bar */}
        <div className='flex flex-col lg:flex-row items-center justify-between gap-4 glassmorphism p-4 rounded-2xl border border-white/10'>
          {/* Category Tabs */}
          <div className='flex flex-wrap items-center gap-2 w-full lg:w-auto'>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#915eff] to-[#3b82f6] text-white shadow-md shadow-[#915eff]/30"
                    : "text-secondary hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className='relative w-full lg:w-72'>
            <Search className='w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2' />
            <input
              type='text'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search writeups...'
              className='w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-secondary text-xs sm:text-sm focus:outline-none focus:border-[#915eff] transition-colors'
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-xs text-secondary hover:text-white'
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
          <div className='text-center py-20 glassmorphism rounded-3xl border border-white/10'>
            <BookOpen className='w-12 h-12 text-secondary mx-auto mb-3 opacity-50' />
            <h3 className='text-xl font-bold text-white'>No Articles Found</h3>
            <p className='text-secondary text-sm mt-1 max-w-md mx-auto'>
              No writeups matched "{searchQuery}". Try selecting another category or resetting the search.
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
        <div className='glassmorphism rounded-3xl p-8 sm:p-10 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='space-y-2 text-center md:text-left'>
            <h3 className='text-xl sm:text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2'>
              <MessageSquare className='w-5 h-5 text-[#915eff]' /> Want to request a writeup or discuss a topic?
            </h3>
            <p className='text-secondary text-sm max-w-xl'>
              I regularly write about full-stack engineering challenges, performance tuning, and 3D web animations. Feel free to connect!
            </p>
          </div>

          <Link
            to='/contact'
            className='px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition-all shrink-0'
          >
            Start Conversation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
