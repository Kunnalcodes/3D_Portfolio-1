import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";
import { ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
      className={`w-full flex items-center fixed top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav shadow-sm py-3"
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
          <div className='relative w-9 h-9 rounded-xl p-[1.5px] bg-gradient-to-tr from-pink-500 to-emerald-500 group-hover:scale-105 transition-transform'>
            <div className='w-full h-full bg-white rounded-[10px] flex items-center justify-center'>
              <img src={logo} alt='logo' className='w-5 h-5 object-contain' />
            </div>
          </div>
          <div className='flex flex-col'>
            <p className='text-slate-900 text-[16px] font-bold tracking-tight'>
              Kunal Sharma
            </p>
            <span className='text-[10px] font-mono text-slate-500 tracking-wider uppercase hidden sm:block'>
              Full-Stack &amp; Systems Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className='list-none hidden md:flex flex-row items-center gap-1 bg-white/90 p-1 rounded-full border border-pink-100 shadow-sm backdrop-blur-md'>
          {navLinks.map((nav) => {
            const active = isActive(nav.path);
            return (
              <li key={nav.title}>
                <Link
                  to={nav.path}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                    active
                      ? "bg-pink-600 text-white font-semibold shadow-pink-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-pink-50/70"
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
            className='px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-semibold shadow-emerald-sm transition-all flex items-center gap-1.5 group'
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
            className='w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm'
          >
            <img
              src={toggle ? close : menu}
              alt='menu'
              className='w-5 h-5 object-contain invert'
            />
          </button>

          {/* Mobile Drawer */}
          {toggle && (
            <div className='p-6 glassmorphism border border-pink-100 fixed top-20 right-6 mx-2 min-w-[240px] z-50 rounded-2xl shadow-xl flex flex-col gap-4'>
              <ul className='list-none flex flex-col gap-2'>
                {navLinks.map((nav) => {
                  const active = isActive(nav.path);
                  return (
                    <li key={nav.title}>
                      <Link
                        to={nav.path}
                        className={`w-full block py-2.5 px-3 rounded-xl font-mono text-xs transition-colors ${
                          active
                            ? "bg-pink-600 text-white font-semibold"
                            : "text-slate-600 hover:text-slate-900 hover:bg-pink-50"
                        }`}
                        onClick={() => setToggle(false)}
                      >
                        {nav.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className='pt-2 border-t border-slate-200'>
                <Link
                  to='/contact'
                  onClick={() => setToggle(false)}
                  className='w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-center text-xs font-mono font-bold flex items-center justify-center gap-1.5'
                >
                  <span>Let&apos;s Connect</span>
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
