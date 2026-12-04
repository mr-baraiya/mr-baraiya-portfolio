import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Heart,
  Briefcase,
  CheckCircle2,
  MapPin,
  Terminal,
  Globe,
  LayoutDashboard,
  Server,
  Rocket,
  MessageCircle,
  Quote,
  BookOpen
} from 'lucide-react';
import Hero from '../components/Hero';
import OpenSourceContributions from '../components/OpenSourceContributions';
import GitHubActivity from '../components/GitHubActivity';
import LeetCodeStats from '../components/LeetCodeStats';
import ProjectQuoteEstimator from '../components/ProjectQuoteEstimator';
import FaqSection from '../components/FaqSection';
import { SkeletonGrid, SkeletonProjectCard } from '../components/SkeletonLoader';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="%230c0d14"/><rect x="30" y="30" width="740" height="440" rx="16" fill="%23050508" stroke="%2315D8B3" stroke-width="2" stroke-opacity="0.3"/><text x="400" y="230" fill="%2315D8B3" font-family="monospace" font-size="28" font-weight="bold" text-anchor="middle">&lt;Vishal Baraiya /&gt;</text><text x="400" y="280" fill="%23F8FAFC" font-family="sans-serif" font-size="16" fill-opacity="0.7" text-anchor="middle">Software Engineering Project Showcase</text></svg>';

const SERVICES = [
  {
    icon: Globe,
    title: 'Business & Portfolio Websites',
    description:
      'Clean, fast, mobile-first websites designed to build trust, rank on Google (SEO), and turn visitors into inquiries.',
    deliverables: ['Responsive Design', 'Local & Technical SEO', 'Fast Page Speed'],
  },
  {
    icon: LayoutDashboard,
    title: 'Custom Web Applications',
    description:
      'Full-stack web apps with user login, role-based access, admin dashboards, and smooth client workflows.',
    deliverables: ['React / Next.js UI', 'Admin Dashboards', 'Auth & Security'],
  },
  {
    icon: Server,
    title: 'Backend APIs & Databases',
    description:
      'Reliable REST APIs, database modeling, email/WhatsApp notifications, and third-party service integrations.',
    deliverables: ['Node.js / ASP.NET', 'MongoDB / SQL', 'Email & Integrations'],
  },
  {
    icon: Rocket,
    title: 'Deployment & Maintenance',
    description:
      'End-to-end setup for custom domains, Cloudflare DNS, HTTPS/SSL, Vercel hosting, and ongoing updates.',
    deliverables: ['Custom Domains & SSL', 'Cloudflare & Vercel', 'Ongoing Support'],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free 15-Min Discussion',
    description:
      'Share your business goals, features, and timeline via WhatsApp, call, or message. I recommend the simplest tech approach with clear scope.',
  },
  {
    step: '02',
    title: 'Design & Live Preview',
    description:
      'I build a fast, mobile-friendly website or web app and share a live preview URL so you can test and request adjustments early.',
  },
  {
    step: '03',
    title: 'Launch, Domain & Support',
    description:
      'Full setup of your domain, Cloudflare DNS, HTTPS/SSL, SEO metadata, and Google indexing — plus ongoing support after launch.',
  },
];

export const Home = ({ profile, projects, skills, experiences, testimonials = [], loading = false, onRetry }) => {
  const selectedIds =
    Array.isArray(profile?.featuredProjectIds) && profile.featuredProjectIds.length > 0
      ? profile.featuredProjectIds
      : ['proj-13', 'proj-12', 'proj-19', 'proj-16'];

  const matchedProjects = selectedIds
    .map((id) =>
      Array.isArray(projects) ? projects.find((p) => p._id === id || p.title === id) : null
    )
    .filter(Boolean);

  const displayFeaturedProjects =
    matchedProjects.length > 0
      ? matchedProjects.slice(0, 4)
      : Array.isArray(projects) && projects.length > 0
      ? projects.slice(0, 4)
      : [];

  const skillCategories =
    Array.isArray(skills) && skills.length > 0
      ? Object.entries(
          skills.reduce((acc, s) => {
            const cat = s.category || 'General';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(s);
            return acc;
          }, {})
        ).map(([catName, items]) => ({
          category: catName,
          tags: items.map((s) => s.name),
          description: `Production experience with ${items
            .map((s) => s.name)
            .slice(0, 4)
            .join(', ')}.`,
        }))
      : [];

  const displayExperiences = Array.isArray(experiences) ? experiences : [];
  const whatsappUrl = profile?.whatsappUrl || profile?.whatsapp || 'https://wa.me/917383359679';

  return (
    <div className="bg-[#050508] text-[#F8FAFC]">
      {/* 1. Hero Section */}
      <Hero profile={profile} />

      {/* 2. Client Services */}
      <section id="services" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                How I Can Help Your Business
              </h2>
              <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-xl font-normal">
                Clear, practical software solutions tailored for businesses and teams in Botad, Rajkot, and remote clients worldwide.
              </p>
            </div>

            <Link
              to="/contact"
              className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
            >
              <span>Discuss Your Idea</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="p-6 rounded-2xl bg-[#0c0e16] flex flex-col justify-between space-y-5 group hover:bg-[#10131e] transition-colors"
                >
                  <div className="space-y-3">
                    <Icon className="w-6 h-6 text-[#15D8B3]" />
                    <h3 className="text-base font-bold text-white group-hover:text-[#15D8B3] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8FAFC]/70 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  <p className="pt-3 border-t border-white/[0.06] text-[11px] font-mono text-[#15D8B3]/90">
                    {service.deliverables.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
          {/* 3-Step Client Process */}
          <div className="pt-4 space-y-5">
            <h3 className="text-sm font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
              How We Work Together
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#0c0e16] space-y-2.5"
                >
                  <span className="text-xs font-mono font-bold text-[#15D8B3]">
                    STEP {item.step}
                  </span>
                  <h4 className="text-base font-bold text-white">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-[#F8FAFC]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. First Freelance Client Project Spotlight */}
      <section id="freelance-work" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                Client Spotlight
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                First Freelancing Project
              </h2>
              <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-xl">
                A live production website delivered for a financial &amp; insurance advisor in Botad, Gujarat.
              </p>
            </div>
            <a
              href="https://rmbinsurancecareer.com/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
            >
              <span>Visit Live Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#15D8B3]" />
            </a>
          </div>

          <div className="rounded-2xl bg-[#0c0e16] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Logo Preview */}
              <a
                href="https://rmbinsurancecareer.com/"
                target="_blank"
                rel="noreferrer"
                className="lg:col-span-5 flex items-center justify-center aspect-[16/10] overflow-hidden rounded-xl bg-white p-5 sm:p-8 group no-underline"
              >
                <img
                  src="https://rmbinsurancecareer.com/logo/logo.png"
                  alt="RMB Insurance & Career Solutions Logo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>

              {/* Project Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#F8FAFC]/70">
                  <span className="inline-flex items-center gap-1.5 text-[#15D8B3] font-medium">
                    <Briefcase className="w-3.5 h-3.5" />
                    1st Freelance Project
                  </span>
                  <span className="text-white/20">•</span>
                  <span className="inline-flex items-center gap-1.5 text-[#15D8B3] font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#15D8B3]"></span>
                    Live Production
                  </span>
                  <span className="text-white/20">•</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#15D8B3]" />
                    Botad, Gujarat
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    RMB Insurance &amp; Career Solutions
                  </h3>
                  <p className="text-xs font-mono text-[#15D8B3]">
                    Client: Rasik M. Baraiya (RMB) — LIC Advisor &amp; Career Portal
                  </p>
                </div>

                <p className="text-sm text-[#F8FAFC]/80 font-normal leading-relaxed">
                  Designed, built, and launched a complete web portal for an authorized LIC insurance advisor in Botad. Visitors can easily browse life insurance, retirement, and child education plans or apply to become a certified LIC advisor.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                    <span className="text-[11px] font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">Problem</span>
                    <p className="text-xs text-[#F8FAFC]/75 leading-relaxed">
                      Needed a trusted online presence to explain LIC plans and capture advisor recruitment inquiries beyond word-of-mouth.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                    <span className="text-[11px] font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">What Was Built</span>
                    <p className="text-xs text-[#F8FAFC]/75 leading-relaxed">
                      Structured bilingual-friendly plan showcase, IRDAI career funnel, and one-tap WhatsApp/call inquiry flow.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                    <span className="text-[11px] font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">Outcome</span>
                    <p className="text-xs text-[#F8FAFC]/75 leading-relaxed">
                      Live production site at rmbinsurancecareer.com with local Botad SEO and fast mobile loading.
                    </p>
                  </div>
                </div>

                <p className="text-[11px] font-mono text-[#15D8B3]/90 pt-1">
                  Freelance Project · Business Website · Responsive UI · Local SEO · Vercel
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://rmbinsurancecareer.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] text-xs font-bold hover:bg-[#12be9d] transition-all no-underline inline-flex items-center gap-2"
                  >
                    <span>Visit rmbinsurancecareer.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/contact"
                    className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-semibold text-white hover:bg-[#22293a] transition-all no-underline inline-flex items-center gap-2"
                  >
                    <span>Request a Similar Site</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Projects Preview */}
      <section id="projects" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                Featured Projects
              </h2>
              <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-xl">
                Selected full-stack web apps, automation tools, and REST APIs built from scratch.
              </p>
            </div>
            <Link
              to="/projects"
              className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
            </Link>
          </div>

          {displayFeaturedProjects.length === 0 && loading ? (
            <SkeletonGrid
              count={4}
              Component={SkeletonProjectCard}
              gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            />
          ) : displayFeaturedProjects.length === 0 ? (
            <div className="rounded-2xl bg-[#0c0e16] p-8 text-center space-y-4">
              <p className="text-sm text-[#F8FAFC]/75">
                Featured projects are currently unavailable. Check the full projects catalog or retry loading.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {onRetry && (
                  <button
                    onClick={onRetry}
                    className="px-4 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] text-xs font-bold hover:bg-[#12be9d] transition-colors cursor-pointer"
                  >
                    Retry Loading
                  </button>
                )}
                <Link
                  to="/projects"
                  className="px-4 py-2.5 rounded-xl bg-[#171c28] text-white text-xs font-semibold hover:bg-[#22293a] transition-colors no-underline"
                >
                  Browse Projects Page
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayFeaturedProjects.map((p) => {
                const techList = Array.isArray(p.techStack)
                  ? p.techStack
                  : Array.isArray(p.tech)
                  ? p.tech
                  : (p.techStack || p.tech || '').split(',');

                const cleanTech = techList
                  .slice(0, 4)
                  .map((t) => (typeof t === 'string' ? t.trim() : t))
                  .filter(Boolean);

                return (
                  <div
                    key={p._id || p.title}
                    className="p-5 rounded-2xl bg-[#0c0e16] flex flex-col justify-between group hover:bg-[#10131e] transition-colors"
                  >
                    <div className="space-y-3.5">
                      <div className="h-40 overflow-hidden bg-[#050508] flex items-center justify-center p-2 rounded-xl">
                        <img
                          src={p.image || FALLBACK_IMAGE}
                          alt={p.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = FALLBACK_IMAGE;
                          }}
                          className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="space-y-2">
                        <span className="text-[11px] font-mono font-medium text-[#15D8B3] uppercase tracking-wider block">
                          {p.category}
                        </span>

                        <h3 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#15D8B3] transition-colors leading-snug line-clamp-2">
                          {p.title}
                        </h3>

                        {p.highlights && Array.isArray(p.highlights) && p.highlights.length > 0 ? (
                          <ul className="space-y-1 text-xs text-[#F8FAFC]/70 font-normal leading-relaxed">
                            {p.highlights.slice(0, 2).map((h, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#15D8B3] shrink-0 mt-0.5" />
                                <span className="line-clamp-2">{h}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs text-[#F8FAFC]/70 font-normal leading-relaxed line-clamp-2">
                            {p.description}
                          </p>
                        )}

                        {cleanTech.length > 0 && (
                          <p className="text-[11px] font-mono text-[#15D8B3]/85 pt-1">
                            {cleanTech.join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] mt-4 text-xs font-mono">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#15D8B3] text-[#050508] font-bold hover:bg-[#12be9d] transition-colors flex items-center gap-1.5 no-underline"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#15D8B3] flex items-center gap-1">
                          <Terminal className="w-3 h-3" />
                          <span>REST API</span>
                        </span>
                      )}
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#171c28] text-white hover:bg-[#22293a] transition-colors flex items-center gap-1.5 no-underline"
                        >
                          <Github className="w-3.5 h-3.5 text-[#15D8B3]" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. Client Testimonials (rendered from MongoDB when published) */}
      {Array.isArray(testimonials) && testimonials.length > 0 && (
        <section id="testimonials" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
          <div className="container-fluid space-y-8">
            <div className="space-y-1.5 border-b border-white/[0.08] pb-5">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                Client Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                What Clients &amp; Collaborators Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.slice(0, 6).map((item, idx) => (
                <div
                  key={item._id || idx}
                  className="p-6 rounded-2xl bg-[#0c0e16] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <Quote className="w-6 h-6 text-[#15D8B3]" />
                    <p className="text-xs sm:text-sm text-[#F8FAFC]/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/[0.06] space-y-1">
                    <div className="text-sm font-bold text-white">{item.name}</div>
                    <div className="text-xs font-mono text-[#15D8B3]">
                      {item.role}{item.company ? ` — ${item.company}` : ''}
                    </div>
                    {item.projectTitle && (
                      <div className="text-[11px] font-mono text-[#F8FAFC]/55">
                        Project: {item.projectTitle}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Experience Timeline */}
      {displayExperiences.length > 0 && (
        <section id="experience" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
          <div className="container-fluid space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                  Experience
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                  Work History &amp; Roles
                </h2>
              </div>
              <Link
                to="/journey"
                className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
              >
                <span>View Full Timeline</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {displayExperiences.map((item, idx) => (
                <div
                  key={item._id || idx}
                  className="p-6 rounded-2xl bg-[#0c0e16] space-y-2.5 group hover:bg-[#10131e] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#15D8B3] uppercase">
                      {item.type || 'Role'}
                    </span>
                    <span className="text-[#F8FAFC]/60">
                      {item.period || item.location}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#15D8B3] transition-colors">
                    {item.role}{' '}
                    <span className="text-[#15D8B3] font-normal text-xs sm:text-sm">
                      — {item.company}
                    </span>
                  </h3>

                  <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-normal leading-relaxed">
                    {item.description ||
                      (Array.isArray(item.highlights) ? item.highlights[0] : item.highlights)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Core Tech Stack Section */}
      {skillCategories.length > 0 && (
        <section id="skills" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
          <div className="container-fluid space-y-10">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                  Technology Stack
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                  Tools &amp; Technologies I Work With
                </h2>
              </div>
              <Link
                to="/skills"
                className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
              >
                <span>View All Skills</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillCategories.map((item, idx) => (
                <div
                  key={item.category}
                  className="p-6 rounded-2xl bg-[#0c0e16] space-y-3 flex flex-col justify-between group hover:bg-[#10131e] transition-colors"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-[#15D8B3]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-bold text-[#F8FAFC] text-base group-hover:text-[#15D8B3] transition-colors">
                      {item.category}
                    </h3>
                    <p className="text-xs text-[#F8FAFC]/70 leading-relaxed">{item.description}</p>
                  </div>

                  <p className="pt-3 border-t border-white/[0.06] text-[11px] font-mono text-[#15D8B3]/90 leading-relaxed">
                    {item.tags.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Engineering Proof: Open Source, LeetCode & GitHub */}
      <OpenSourceContributions />
      <LeetCodeStats />
      <GitHubActivity />

      {/* 9. GitHub Sponsors Card */}
      <section id="sponsor" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/[0.08] pb-5 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                Open Source Support
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                Sponsor My Open Source Work
              </h2>
            </div>
            <a
              href="https://github.com/sponsors/mr-baraiya"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline flex items-center gap-2 shrink-0"
            >
              <Heart className="w-3.5 h-3.5 text-[#db61a2]" />
              <span>GitHub Sponsors</span>
              <ExternalLink className="w-3 h-3 text-[#15D8B3]" />
            </a>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-2xl mx-auto rounded-2xl bg-[#0c0e16] p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                <div className="flex items-start gap-4 sm:gap-5">
                  <img
                    src="https://github.com/mr-baraiya.png"
                    alt="Vishal Baraiya"
                    loading="lazy"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full shrink-0 object-cover"
                  />
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] leading-snug">
                      Sponsor Vishal Baraiya on GitHub Sponsors
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-normal leading-relaxed">
                      I&apos;m building TejasAI to make writing better AI prompts easier for everyone. Your support helps me cover API and hosting costs and keep improving the tool.
                    </p>
                  </div>
                </div>

                <a
                  href="https://github.com/sponsors/mr-baraiya"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171c28] hover:bg-[#22293a] text-xs sm:text-sm font-semibold text-white transition-all no-underline shrink-0 self-start"
                >
                  <Heart className="w-4 h-4 text-[#db61a2]" />
                  <span>Sponsor</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Engineering Notes Callout */}
      <section className="py-12 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0e16] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                Engineering Notes
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                Architecture Write-ups, SEO Notes &amp; Production Lessons
              </h3>
              <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-2xl">
                Short practical notes from real builds — React performance, local business SEO in Gujarat, and MERN authentication patterns.
              </p>
            </div>
            <Link
              to="/notes"
              className="px-5 py-2.5 rounded-xl bg-[#171c28] text-white text-xs font-semibold hover:bg-[#22293a] transition-all no-underline inline-flex items-center gap-2 shrink-0"
            >
              <span>Read Engineering Notes</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Quick Project Quote Estimator */}
      <ProjectQuoteEstimator whatsappUrl={whatsappUrl} />

      {/* 12. Frequently Asked Questions */}
      <FaqSection />

      {/* 13. Contact Banner */}
      <section className="py-20 bg-[#050508] border-t border-white/[0.08]">
        <div className="container-fluid">
          <div className="rounded-3xl bg-[#0c0e16] p-8 sm:p-12 text-center space-y-5 max-w-4xl mx-auto">
            <span className="block text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
              Let&apos;s Work Together
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Need a Website, Web Application, or Custom Software?
            </h2>
            <p className="text-[#F8FAFC]/75 font-normal max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
              Available for freelance web development, custom full-stack websites, and software engineering roles in Botad, Rajkot, Gujarat, and remote projects worldwide.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl bg-[#15D8B3] text-[#050508] font-bold text-xs sm:text-sm hover:bg-[#12be9d] transition-all no-underline inline-flex items-center gap-2 shadow-lg shadow-[#15D8B3]/20"
              >
                <span>Send a Message</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-[#171c28] text-white font-semibold text-xs sm:text-sm hover:bg-[#22293a] transition-all no-underline inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#15D8B3]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
