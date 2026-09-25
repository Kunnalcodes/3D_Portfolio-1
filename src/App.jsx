import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className='relative z-0 bg-[#08090E] min-h-screen flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-300'>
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
