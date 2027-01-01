import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "../constants";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const handleLink = (e, path) => {
    setOpen(false);
    if (path.startsWith("/#")) {
      const id = path.slice(2);
      if (location.pathname === "/") {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      } else {
        e.preventDefault();
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "auto" });
        }, 60);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#0C0B0E]/92 backdrop-blur-md border-b border-[#2A2630]"
          : "bg-[#0C0B0E]/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className='max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4'>
        <Link
          to='/'
          onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          className='font-bold text-[#F5F3F7] tracking-tight text-base hover:text-[#D6A8D8] transition-colors'
        >
          {personalInfo.name}
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label='Primary'
          className='hidden md:flex items-center gap-1 p-1 rounded-full bg-[#141217]/90 border border-[#2A2630]'
        >
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              onClick={(e) => handleLink(e, link.path)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                location.pathname === link.path
                  ? "pill-active"
                  : "text-[#9E96A6] hover:text-[#F5F3F7]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          type='button'
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className='md:hidden p-2 rounded-lg text-[#F5F3F7] border border-[#2A2630] bg-[#141217]'
        >
          {open ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label='Mobile'
          className='md:hidden bg-[#141217] border-b border-[#2A2630] px-5 py-4 space-y-2'
        >
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              onClick={(e) => handleLink(e, link.path)}
              className='block py-2 text-sm font-medium text-[#DDD6E3] hover:text-[#D6A8D8] transition-colors'
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
