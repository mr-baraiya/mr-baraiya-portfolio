import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  // Navigation Links Ordered:
  // Home -> About -> Skills -> Projects -> Journey -> Achievements -> Gallery -> Contact
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Journey', path: '/journey' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050508]/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="container-fluid h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC] no-underline group shrink-0"
        >
          <img
            src="https://catgbuvicqq4rhla.public.blob.vercel-storage.com/logo.svg"
            alt="Mr. Baraiya Logo"
            onError={(e) => { e.target.onerror = null; e.target.src = '/logo.svg'; }}
            className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
          />
          <span>Vishal Baraiya</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all no-underline whitespace-nowrap ${
                  active
                    ? 'bg-[#15D8B3]/10 text-[#15D8B3] font-semibold border border-[#15D8B3]/25'
                    : 'text-[#F8FAFC]/75 hover:text-[#F8FAFC] hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15D8B3] text-[#050508] text-xs font-bold hover:bg-[#12be9d] transition-all no-underline shadow-sm shadow-[#15D8B3]/20 shrink-0 whitespace-nowrap"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile / Tablet Hamburger */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 text-[#F8FAFC] bg-[#0c0e16] rounded-lg border border-white/10 hover:border-[#15D8B3]/40 transition-colors cursor-pointer"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="lg:hidden bg-[#050508]/95 backdrop-blur-xl border-b border-white/10 px-5 py-5">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenu(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors no-underline ${
                    active
                      ? 'bg-[#15D8B3]/10 text-[#15D8B3] font-semibold border border-[#15D8B3]/25'
                      : 'text-[#F8FAFC]/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileMenu(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15D8B3] text-[#050508] text-sm font-bold no-underline"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
