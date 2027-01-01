import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import ContactPage from "./pages/ContactPage";
import BlogsPage from "./pages/BlogsPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <BrowserRouter>
        <ScrollToTop />
        <div className='min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA]'>
          <Navbar />
          <main className='flex-grow'>
            <Routes>
              <Route path='/' element={<Home />} />
              {/* Ensure direct visits & reloads to former top-level routes always resolve */}
              <Route path='/work' element={<Home initialSection='projects' />} />
              <Route path='/projects' element={<Home initialSection='projects' />} />
              <Route path='/engineering' element={<Home initialSection='verify-demo' />} />
              <Route path='/experience' element={<Home initialSection='experience' />} />
              <Route path='/about' element={<Home initialSection='skills' />} />
              <Route path='/blogs' element={<BlogsPage />} />
              <Route path='/blogs/:slug' element={<BlogDetailPage />} />
              <Route path='/contact' element={<ContactPage />} />
              <Route path='*' element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
