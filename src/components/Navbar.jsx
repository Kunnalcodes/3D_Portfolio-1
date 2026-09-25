import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks, personalInfo } from "../constants";
import { logo, menu, close } from "../assets";
import { Sparkles, ArrowUpRight, Terminal } from "lucide-react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setToggle(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav
      className={`w-full flex items-center py-4 fixed top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav shadow-lg shadow-black/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto px-6 sm:px-12'>
        {/* Brand */}
        <Link
          to='/'
          className='flex items-center gap-3 group'
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className='relative w-9 h-9 rounded-xl p-[1px] bg-gradient-to-tr from-emerald-500 to-purple-500 group-hover:scale-105 transition-transform'>
            <div className='w-full h-full bg-[#08090E] rounded-[11px] flex items-center justify-center'>
              <img src={logo} alt='logo' className='w-5 h-5 object-contain' />
            </div>
          </div>
          <div className='flex flex-col'>
            <p className='text-white text-[16px] font-bold tracking-tight flex items-center gap-1.5'>
              Kunal Sharma
              <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse' title='Available for Engineering Roles'></span>
            </p>
            <span className='text-[10px] font-mono text-gray-400 tracking-wider uppercase hidden sm:block'>
              AI-Native Software Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className='list-none hidden md:flex flex-row items-center gap-1.5 bg-[#0D0F18]/90 p-1 rounded-full border border-white/10 backdrop-blur-md'>
          {navLinks.map((nav) => {
            const active = isActive(nav.path);
            return (
              <li key={nav.title}>
                <Link
                  to={nav.path}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                    active
                      ? "bg-emerald-500 text-black font-bold shadow-emerald-sm"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {nav.title}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Action Button */}
        <div className='hidden sm:flex items-center gap-3'>
          <Link
            to='/contact'
            className='px-5 py-2 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-black text-white text-xs font-mono font-semibold border border-white/10 hover:border-emerald-500 transition-all flex items-center gap-1.5 group'
          >
            <span>Let's Connect</span>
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
            <div className='p-6 glassmorphism border border-white/15 fixed top-20 right-6 mx-2 min-w-[240px] z-50 rounded-2xl shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200'>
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
                            : "text-gray-300 hover:text-white hover:bg-white/5"
                        }`}
                        onClick={() => setToggle(false)}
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
                  <span>Let's Connect</span>
                  <ArrowUpRight className='w-3.5 h-3.5' />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
