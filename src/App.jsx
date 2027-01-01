import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar, Footer, ScrollToTop } from "./components";

import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import EngineeringPage from "./pages/EngineeringPage";
import ExperiencePage from "./pages/ExperiencePage";
import AboutPage from "./pages/AboutPage";
import BlogsPage from "./pages/BlogsPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className='fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 origin-left z-[60] pointer-events-none'
    />
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollProgressBar />
      <div className='relative z-0 bg-[#FFFDFD] text-slate-900 min-h-screen flex flex-col justify-between selection:bg-pink-200/70 selection:text-pink-900'>
        <Navbar />
        <main className='flex-grow'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/work' element={<WorkPage />} />
            <Route path='/projects' element={<WorkPage />} />
            <Route path='/engineering' element={<EngineeringPage />} />
            <Route path='/experience' element={<ExperiencePage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/blogs' element={<BlogsPage />} />
            <Route path='/blogs/:slug' element={<BlogDetailPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='*' element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
