import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";
import { ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState("/");
  const location = useLocation();

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 24);

      if (location.pathname !== "/") return;

      if (y < 220) {
        setActiveHomeSection("/");
        return;
      }

      const sectionMap = [
        { id: "contact-cta", path: "/contact" },
        { id: "engineering", path: "/engineering" },
        { id: "work", path: "/work" },
        { id: "evolution", path: "/experience" },
        { id: "gallery", path: "/work" },
      ];

      for (const sec of sectionMap) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveHomeSection(sec.path);
            return;
          }
        }
      }

      setActiveHomeSection("/");
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [location.pathname]);

  useEffect(() => {
    setToggle(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (location.pathname === "/") {
      return activeHomeSection === path;
    }
    if (path === "/") return false;
    return location.pathname.startsWith(path);
  };

  const handleNavClick = (path) => {
    setToggle(false);
    if (path === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3.5 ${
        scrolled
          ? "glass-nav shadow-[0_12px_36px_-12px_rgba(0,0,0,0.85)]"
          : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto px-6 sm:px-12'>
        {/* Brand */}
        <Link
          to='/'
          className='flex items-center gap-3 group shrink-0'
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className='relative w-9 h-9 rounded-xl p-[1px] bg-gradient-to-tr from-emerald-400 to-violet-500 group-hover:scale-105 transition-transform'>
            <div className='w-full h-full bg-[#08090E] rounded-[11px] flex items-center justify-center'>
              <img src={logo} alt='logo' className='w-5 h-5 object-contain' />
            </div>
          </div>
          <div className='flex flex-col'>
            <p className='text-white text-[16px] font-bold tracking-tight'>
              Kunal Sharma
            </p>
            <span className='text-[10px] font-mono text-slate-400 tracking-wider uppercase hidden sm:block'>
              Full-Stack &amp; Systems Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label='Primary Navigation'
          className={`hidden md:flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "bg-[#0D101B]/95 border-white/15 shadow-[0_8px_24px_-8px_rgba(16,185,129,0.2)]"
              : "bg-[#0D0F18]/80 border-white/10"
          }`}
        >
          {navLinks.map((nav) => {
            const active = isActive(nav.path);
            return (
              <Link
                key={nav.title}
                to={nav.path}
                onClick={() => handleNavClick(nav.path)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                  active ? "text-black font-bold" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId='activeNavIndicator'
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className='absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-emerald-sm -z-10'
                  />
                )}
                <span className='relative z-10'>{nav.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className='hidden sm:flex items-center gap-3 shrink-0'>
          <Link
            to='/contact'
            className='px-5 py-2 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-black text-white text-xs font-mono font-semibold border border-white/10 hover:border-emerald-400 transition-all flex items-center gap-1.5 group'
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className='w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
          </Link>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className='md:hidden flex items-center'>
          <button
            onClick={() => setToggle(!toggle)}
            aria-label='Toggle menu'
            className='w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center'
          >
            <img
              src={toggle ? close : menu}
              alt='menu'
              className='w-5 h-5 object-contain'
            />
          </button>

          {/* Mobile Drawer */}
          {toggle && (
            <div className='p-6 glassmorphism border border-white/15 fixed top-[72px] right-6 mx-2 min-w-[240px] z-50 rounded-2xl shadow-2xl flex flex-col gap-4'>
              <ul className='list-none flex flex-col gap-2'>
                {navLinks.map((nav) => {
                  const active = isActive(nav.path);
                  return (
                    <li key={nav.title}>
                      <Link
                        to={nav.path}
                        className={`w-full block py-2.5 px-3 rounded-xl font-mono text-xs transition-colors ${
                          active
                            ? "bg-emerald-500 text-black font-bold"
                            : "text-slate-300 hover:text-white hover:bg-white/5"
                        }`}
                        onClick={() => handleNavClick(nav.path)}
                      >
                        {nav.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className='pt-2 border-t border-white/10'>
                <Link
                  to='/contact'
                  onClick={() => setToggle(false)}
                  className='w-full py-2.5 px-4 rounded-xl bg-emerald-500 text-black text-center text-xs font-mono font-bold flex items-center justify-center gap-1.5'
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className='w-3.5 h-3.5' />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
