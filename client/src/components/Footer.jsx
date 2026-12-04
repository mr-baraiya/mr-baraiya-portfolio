import React from 'react';
import { Link } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Code,
  Trophy,
  Award,
  Globe,
  MessageCircle,
  Instagram,
  Twitter,
  Youtube,
  ShieldCheck,
  Mail,
  MapPin,
  ArrowUp
} from 'lucide-react';

export const Footer = ({ profile = {}, profileData = profile }) => {
  const p = { ...profileData, ...profile };
  const {
    name = p.name || 'Vishal Baraiya',
    role = p.role || 'Full Stack Web Developer & Software Engineer — Websites, Web Apps & APIs',
    statusBadge = p.statusBadge || 'Available for freelance projects & engineering roles',
    github = p.githubUrl || p.github || 'https://github.com/mr-baraiya',
    linkedin = p.linkedinUrl || p.linkedin || 'https://www.linkedin.com/in/baraiya-vishalbhai/',
    leetcode = p.leetcodeUrl || p.leetcode || 'https://leetcode.com/u/mr_baraiya/',
    codechef = p.codechefUrl || p.codechef || 'https://www.codechef.com/users/mr_baraiya',
    hackerrank = p.hackerrankUrl || p.hackerrank || 'https://www.hackerrank.com/profile/h23010101014',
    kaggle = p.kaggleUrl || p.kaggle || 'https://www.kaggle.com/vishalbaraiya1014',
    huggingface = p.huggingfaceUrl || p.huggingface || 'https://huggingface.co/mr-baraiya',
    twitter = p.twitterUrl || p.twitter || 'https://x.com/baraiya1014',
    youtube = p.youtubeUrl || p.youtube || 'https://www.youtube.com/@Vi.685_junior',
    instagram = p.instagramUrl || p.instagram || 'https://www.instagram.com/vishalbaraiya_1014/',
    whatsapp = p.whatsappUrl || p.whatsapp || 'https://wa.me/917383359679',
    email = p.email || 'baraiyavishalbhai32@gmail.com'
  } = p;

  const socialLinks = [
    { name: 'GitHub', url: github, icon: Github },
    { name: 'LinkedIn', url: linkedin, icon: Linkedin },
    { name: 'LeetCode', url: leetcode, icon: Code },
    { name: 'CodeChef', url: codechef, icon: Trophy },
    { name: 'Kaggle', url: kaggle, icon: Globe },
    { name: 'HackerRank', url: hackerrank, icon: Award },
    { name: 'HuggingFace', url: huggingface, icon: Globe },
    { name: 'Twitter', url: twitter, icon: Twitter },
    { name: 'YouTube', url: youtube, icon: Youtube },
    { name: 'WhatsApp', url: whatsapp, icon: MessageCircle },
    { name: 'Instagram', url: instagram, icon: Instagram },
  ];

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Journey', path: '/journey' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'Notes', path: '/notes' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Open Source', path: '/open-source' },
    { label: 'API Docs', path: '/api-docs' },
    { label: 'Contact', path: '/contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050508] text-[#F8FAFC] pt-12 sm:pt-14 pb-8 relative z-10 font-sans">
      <div className="container-fluid space-y-8 sm:space-y-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Col 1: Brand & Availability (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#F8FAFC] no-underline group"
              >
                <img
                  src="https://catgbuvicqq4rhla.public.blob.vercel-storage.com/logo.svg"
                  alt="Mr. Baraiya Logo"
                  onError={(e) => { e.target.onerror = null; e.target.src = '/logo.svg'; }}
                  className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
                />
                <span>{name}</span>
              </Link>

              <button
                onClick={scrollToTop}
                className="md:hidden p-2.5 rounded-xl bg-[#171c28] text-[#15D8B3] hover:bg-[#15D8B3] hover:text-[#050508] transition-all cursor-pointer"
                title="Back to Top"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#F8FAFC]/75 max-w-md leading-relaxed">
              {role}
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex items-start gap-2 text-xs font-mono text-[#15D8B3]">
                <span className="w-2 h-2 rounded-full bg-[#15D8B3] mt-1.5 shrink-0"></span>
                <span>{statusBadge}</span>
              </div>

              <div className="text-xs font-mono text-[#F8FAFC]/65 flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#15D8B3] shrink-0 mt-0.5" />
                <span>Serving Botad, Rajkot, Gujarat &amp; Remote Worldwide</span>
              </div>
            </div>

            {/* Direct Contact Buttons (Prominent on Mobile & Desktop) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 pt-2">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-[#171c28] hover:bg-[#22293a] text-xs font-mono text-[#F8FAFC] transition-colors no-underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#15D8B3] shrink-0" />
                <span className="truncate">{email}</span>
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15D8B3] hover:bg-[#12be9d] text-xs font-mono font-bold text-[#050508] transition-colors no-underline"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links Navigation (2 cols; 2-col grid on mobile) */}
          <div className="md:col-span-2 space-y-3 pt-6 border-t border-white/[0.06] md:pt-0 md:border-t-0">
            <h4 className="text-xs font-mono font-semibold tracking-wider text-[#15D8B3] uppercase">
              Pages
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 md:gap-y-1.5 text-xs font-medium">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#F8FAFC]/75 hover:text-[#15D8B3] transition-colors no-underline block py-1 md:py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Developer Profiles (5 cols) */}
          <div className="md:col-span-5 space-y-4 pt-6 border-t border-white/[0.06] md:pt-0 md:border-t-0">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-semibold tracking-wider text-[#15D8B3] uppercase">
                Connect &amp; Profiles
              </h4>

              <button
                onClick={scrollToTop}
                className="hidden md:inline-flex p-2 rounded-lg bg-[#171c28] text-[#15D8B3] hover:bg-[#15D8B3] hover:text-[#050508] transition-all cursor-pointer"
                title="Back to Top"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {socialLinks.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2.5 sm:px-0 sm:py-1 rounded-xl sm:rounded-none bg-[#0c0e16] sm:bg-transparent text-xs font-mono text-[#F8FAFC]/80 hover:text-[#15D8B3] transition-colors no-underline group"
                    title={item.name}
                  >
                    <IconComponent className="w-3.5 h-3.5 text-[#15D8B3] shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </a>
                );
              })}

              <Link
                to="/admin/dashboard"
                className="inline-flex items-center gap-2 px-3 py-2.5 sm:px-0 sm:py-1 rounded-xl sm:rounded-none bg-[#0c0e16] sm:bg-transparent text-xs font-mono text-[#F8FAFC]/80 hover:text-[#15D8B3] transition-colors no-underline group"
                title="Admin Panel"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#15D8B3] shrink-0" />
                <span className="truncate">Admin Panel</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs font-mono text-[#F8FAFC]/55">
          <span>© {new Date().getFullYear()} Vishal Baraiya. All rights reserved.</span>
          <span>Botad &amp; Rajkot, Gujarat, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
