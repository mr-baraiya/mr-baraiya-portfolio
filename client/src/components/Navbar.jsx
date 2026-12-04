import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Home,
  User,
  Cpu,
  FolderKanban,
  Compass,
  Award,
  Image,
  Mail,
  MessageCircle,
  BookOpen
} from 'lucide-react';

export const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenu(false);
    };
    if (mobileMenu) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenu]);

  const navLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'About', path: '/about', icon: User },
    { label: 'Projects', path: '/projects', icon: FolderKanban },
    { label: 'Skills', path: '/skills', icon: Cpu },
    { label: 'Journey', path: '/journey', icon: Compass },
    { label: 'Achievements', path: '/achievements', icon: Award },
    { label: 'Notes', path: '/notes', icon: BookOpen },
    { label: 'Gallery', path: '/gallery', icon: Image },
    { label: 'Contact', path: '/contact', icon: Mail },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050508]/90 backdrop-blur-xl border-b border-white/[0.08]">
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
                  className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-medium transition-all no-underline whitespace-nowrap ${
                    active
                      ? 'bg-[#171c28] text-[#15D8B3] font-semibold'
                      : 'text-[#F8FAFC]/75 hover:text-[#F8FAFC] hover:bg-[#171c28]/60'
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
              aria-expanded={mobileMenu}
              className="lg:hidden p-2.5 text-[#F8FAFC] bg-[#171c28] rounded-xl hover:bg-[#22293a] transition-colors cursor-pointer"
            >
              {mobileMenu ? <X className="w-5 h-5 text-[#15D8B3]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Right-Side Half-Screen Drawer + Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          mobileMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenu}
      >
        {/* Dimmed Left Backdrop */}
        <div
          onClick={() => setMobileMenu(false)}
          className="absolute inset-0 bg-[#050508]/75 backdrop-blur-sm"
        />

        {/* Right-Side Half-Screen Drawer Panel */}
        <aside
          className={`absolute top-0 right-0 bottom-0 w-1/2 min-w-[210px] max-w-[290px] bg-[#0a0c13] border-l border-white/[0.08] shadow-2xl flex flex-col justify-between p-4 sm:p-5 transition-transform duration-300 ease-out overflow-y-auto ${
            mobileMenu ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="space-y-4">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="text-xs font-mono font-bold text-[#15D8B3] uppercase tracking-wider">
                Menu
              </span>
              <button
                onClick={() => setMobileMenu(false)}
                aria-label="Close Navigation Menu"
                className="p-2 rounded-lg bg-[#171c28] text-white hover:bg-[#22293a] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-[#15D8B3]" />
              </button>
            </div>

            {/* Vertical Navigation Links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenu(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors no-underline ${
                      active
                        ? 'bg-[#15D8B3] text-[#050508]'
                        : 'bg-[#141824] text-[#F8FAFC]/85 hover:bg-[#1d2334] hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#050508]' : 'text-[#15D8B3]'}`} />
                    <span className="truncate">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Drawer Bottom CTAs */}
          <div className="pt-4 mt-4 border-t border-white/[0.08] flex flex-col gap-2">
            <Link
              to="/contact"
              onClick={() => setMobileMenu(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#15D8B3] hover:bg-[#12be9d] text-[#050508] text-xs font-bold no-underline transition-colors text-center"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>

            <a
              href="https://wa.me/917383359679"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenu(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#171c28] hover:bg-[#22293a] text-white text-xs font-semibold no-underline transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#15D8B3] shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
