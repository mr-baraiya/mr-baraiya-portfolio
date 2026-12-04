import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { trackEventApi } from '../api/apiService';

const Gojo3DCanvas = lazy(() => import('./Gojo3DCanvas').then((m) => ({ default: m.Gojo3DCanvas })));

export const Hero = ({ profile }) => {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const name = profile?.name || 'Vishal Baraiya';
  const githubUrl = profile?.githubUrl || 'https://github.com/mr-baraiya';
  const rawLinkedin = (profile?.linkedinUrl || profile?.linkedin || '').trim();
  const linkedinUrl =
    rawLinkedin && rawLinkedin !== '#' && rawLinkedin !== 'https://linkedin.com'
      ? rawLinkedin
      : 'https://www.linkedin.com/in/baraiya-vishalbhai/';

  const rawResume = profile?.resumeUrl?.trim();
  const resumeUrl =
    rawResume && rawResume !== '#' && rawResume !== '' && !rawResume.startsWith('/pdf/')
      ? rawResume
      : 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/Vishal_Baraiya_Resume.pdf';

  const email = profile?.email || 'baraiyavishalbhai32@gmail.com';
  const location = profile?.location || 'Botad & Rajkot, Gujarat';

  const credentials = [
    { value: '9.24 CGPA', label: 'B.Tech CSE' },
    { value: 'AIR 4226', label: 'GATE 2026 CS' },
    { value: '500+', label: 'LeetCode Solved' },
    { value: '18+ PRs', label: 'Webpack Contributor' },
  ];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#050508] text-[#F8FAFC]">
      <div className="container-fluid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column - Clear Client & Recruiter Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Plain Availability & Location Line (no pill box) */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-mono text-[#F8FAFC]/80">
              <span className="w-2 h-2 rounded-full bg-[#15D8B3] animate-pulse"></span>
              <span>Available for Freelance &amp; Software Roles</span>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1 text-[#15D8B3]">
                <MapPin className="w-3.5 h-3.5" />
                {location}
              </span>
            </div>

            {/* Clear Headline */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[#15D8B3]">
                Hi, I&apos;m {name} — Full Stack Web Developer &amp; Software Engineer
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                I design and build fast websites, web apps, and reliable APIs.
              </h1>
            </div>

            {/* Plain-English Client Description */}
            <p className="text-sm sm:text-base text-[#F8FAFC]/75 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              {profile?.bio ||
                'I help businesses, startups, and teams launch clean, mobile-friendly websites, custom admin dashboards, and scalable backend systems using React, Next.js, Node.js, and ASP.NET Core.'}
            </p>

            {/* Primary Action CTAs — All Filled Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-[#15D8B3] text-[#050508] font-bold text-xs sm:text-sm hover:bg-[#12be9d] transition-all flex items-center gap-2 no-underline shadow-lg shadow-[#15D8B3]/20 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/projects"
                className="px-5 py-3 rounded-xl bg-[#171c28] text-white font-semibold text-xs sm:text-sm hover:bg-[#22293a] transition-all flex items-center gap-2 no-underline"
              >
                <span>View My Work</span>
              </Link>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEventApi('resume_download', 'hero')}
                className="px-5 py-3 rounded-xl bg-[#171c28] text-[#F8FAFC] font-medium text-xs sm:text-sm hover:bg-[#22293a] transition-all flex items-center gap-2 no-underline"
              >
                <Download className="w-4 h-4 text-[#15D8B3]" />
                <span>Resume PDF</span>
              </a>
            </div>

            {/* Proof & Credentials Strip (Clean Typography, No Mini-Boxes) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-5 border-t border-white/[0.08]">
              {credentials.map((item) => (
                <div key={item.label} className="text-center lg:text-left">
                  <div className="text-base sm:text-lg font-extrabold text-[#15D8B3] font-mono">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#F8FAFC]/65">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Direct Contact & Profiles */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-1 text-xs font-mono text-[#F8FAFC]/70">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#15D8B3] transition-colors flex items-center gap-1.5 no-underline"
              >
                <Github className="w-3.5 h-3.5 text-[#15D8B3]" />
                <span>GitHub</span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#15D8B3] transition-colors flex items-center gap-1.5 no-underline"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#15D8B3]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="hover:text-[#15D8B3] transition-colors flex items-center gap-1.5 no-underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#15D8B3]" />
                <span>{email}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]/70">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15D8B3]" />
                <span>Fast Turnaround</span>
              </span>
            </div>
          </div>

          {/* Right Column - 3D Interactive Model (Desktop Only, Lazy Loaded) */}
          {isDesktop && (
            <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center">
              <Suspense fallback={<div className="w-full h-[380px] rounded-2xl bg-[#0c0e16]/50" />}>
                <Gojo3DCanvas />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
