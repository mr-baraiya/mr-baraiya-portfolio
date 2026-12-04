import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Eye, X, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SkeletonGrid, SkeletonProjectCard } from './SkeletonLoader';
import CachedImage from './CachedImage';
import { trackEventApi } from '../api/apiService';

const FALLBACK_IMAGE = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="%230c0d14"/><rect x="30" y="30" width="740" height="440" rx="16" fill="%23050508" stroke="%2315D8B3" stroke-width="2" stroke-opacity="0.3"/><text x="400" y="230" fill="%2315D8B3" font-family="monospace" font-size="28" font-weight="bold" text-anchor="middle">&lt;Vishal Baraiya /&gt;</text><text x="400" y="280" fill="%23F8FAFC" font-family="sans-serif" font-size="16" fill-opacity="0.7" text-anchor="middle">Software Engineering Project Showcase</text></svg>';

export const Projects = ({ projects = [], loading = false, onRetry }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Full-Stack', 'Frontend', 'Backend', 'AI & ML'];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalProject(null);
    };
    if (activeModalProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalProject]);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="projects" className="pt-8 pb-16 relative bg-[#050508] text-[#F8FAFC]">
      <div className="container-fluid space-y-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/10 pb-5">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-mono font-medium text-[#15D8B3] uppercase tracking-wider">Portfolio</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Featured Projects
            </h2>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-light max-w-xl">
              Web applications, REST API services, and AI document systems.
            </p>
          </div>

          {/* Desktop Filter Tabs — Wrapped cleanly with zero clipping */}
          <div className="hidden sm:flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#15D8B3] text-[#050508] font-bold'
                    : 'bg-[#171c28] text-[#F8FAFC]/80 hover:bg-[#22293a] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile Dropdown Filter */}
          <div className="block sm:hidden w-full">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#171c28] text-[#15D8B3] text-xs font-mono font-semibold outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-[#050508] text-[#F8FAFC]">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Cards per Row Desktop Grid */}
        {projects.length === 0 && loading ? (
          <SkeletonGrid count={8} Component={SkeletonProjectCard} gridClassName="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" />
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-2xl bg-[#0c0e16] p-10 text-center space-y-4">
            <p className="text-sm text-[#F8FAFC]/75">
              {projects.length === 0
                ? 'Unable to load projects right now. Please try again shortly.'
                : `No projects found in the ${selectedCategory} category.`}
            </p>
            {projects.length === 0 && onRetry && (
              <button
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] text-xs font-bold hover:bg-[#12be9d] transition-colors cursor-pointer"
              >
                Retry Loading Projects
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProjects.map((project) => {
              const techList = (Array.isArray(project.techStack) ? project.techStack : (project.techStack || '').split(','))
                .slice(0, 4)
                .map((t) => (typeof t === 'string' ? t.trim() : t))
                .filter(Boolean);

              return (
              <div
                key={project._id}
                onClick={() => {
                  trackEventApi('project_click', project.title || project._id);
                  setActiveModalProject(project);
                }}
                className="group bg-[#0c0e16] rounded-2xl overflow-hidden flex flex-col hover:bg-[#10131e] transition-all duration-200 cursor-pointer justify-between p-4 sm:p-5 space-y-4"
              >
                {/* Image Preview */}
                <div className="aspect-[16/10] overflow-hidden bg-[#050508] rounded-xl flex items-center justify-center p-2">
                  <CachedImage
                    src={project.image}
                    alt={project.title}
                    fallback={FALLBACK_IMAGE}
                    className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                    shimmerClass="rounded-lg"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-grow justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                      {project.category}
                    </span>

                    <h3 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#15D8B3] transition-colors leading-snug line-clamp-1">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#F8FAFC]/75 leading-relaxed line-clamp-2 font-normal">
                      {project.description}
                    </p>

                    {techList.length > 0 && (
                      <p className="text-[11px] font-mono text-[#15D8B3]/85 pt-1">
                        {techList.join(' · ')}
                      </p>
                    )}
                  </div>

                  {/* Card Bottom Links */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#15D8B3]">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Live Demo App"
                          className="p-2 rounded-lg bg-[#15D8B3] text-[#050508] hover:bg-[#12be9d] transition-colors cursor-pointer no-underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="GitHub Repository"
                          className="p-2 rounded-lg bg-[#171c28] text-white hover:bg-[#22293a] transition-colors cursor-pointer no-underline"
                        >
                          <Github className="w-3.5 h-3.5 text-[#15D8B3]" />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setActiveModalProject(null); }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050508]/85 backdrop-blur-sm animate-fadeIn"
        >
          <div className="relative bg-[#0c0e16] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto no-scrollbar p-6 sm:p-7 space-y-5">
            
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#171c28] text-[#F8FAFC] hover:bg-[#22293a] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[16/10] bg-[#050508] rounded-xl overflow-hidden p-3 flex items-center justify-center">
              <CachedImage
                src={activeModalProject.image}
                alt={activeModalProject.title}
                fallback={FALLBACK_IMAGE}
                eager
                className="max-h-full max-w-full object-contain"
                shimmerClass="rounded-md min-h-[160px]"
              />
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                {activeModalProject.category}
              </span>

              <h3 className="text-xl font-bold text-white">
                {activeModalProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#F8FAFC]/80 font-normal leading-relaxed">
                {activeModalProject.longDescription || activeModalProject.description}
              </p>

              {(activeModalProject.problem || activeModalProject.architecture || activeModalProject.impact) && (
                <div className="grid grid-cols-1 gap-3 pt-1">
                  {activeModalProject.problem && (
                    <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                      <h4 className="text-[11px] font-mono text-[#15D8B3] uppercase tracking-wider font-semibold">Problem</h4>
                      <p className="text-xs sm:text-sm text-[#F8FAFC]/80 leading-relaxed">{activeModalProject.problem}</p>
                    </div>
                  )}
                  {activeModalProject.architecture && (
                    <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                      <h4 className="text-[11px] font-mono text-[#15D8B3] uppercase tracking-wider font-semibold">Architecture & Approach</h4>
                      <p className="text-xs sm:text-sm text-[#F8FAFC]/80 leading-relaxed">{activeModalProject.architecture}</p>
                    </div>
                  )}
                  {activeModalProject.impact && (
                    <div className="p-3.5 rounded-xl bg-[#121622] space-y-1">
                      <h4 className="text-[11px] font-mono text-[#15D8B3] uppercase tracking-wider font-semibold">Outcome & Impact</h4>
                      <p className="text-xs sm:text-sm text-[#F8FAFC]/80 leading-relaxed">{activeModalProject.impact}</p>
                    </div>
                  )}
                </div>
              )}

              {activeModalProject.highlights && activeModalProject.highlights.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-mono text-[#15D8B3] uppercase tracking-wider font-semibold">Key Technical Features</h4>
                  <ul className="space-y-1.5">
                    {activeModalProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#F8FAFC]/80 font-normal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15D8B3] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-1.5 pt-1">
                <h4 className="text-xs font-mono text-[#15D8B3] uppercase tracking-wider font-semibold">Technologies Used</h4>
                <p className="text-xs font-mono text-[#F8FAFC]/85">
                  {(Array.isArray(activeModalProject.techStack) ? activeModalProject.techStack : (activeModalProject.techStack || '').split(','))
                    .map((tech) => (typeof tech === 'string' ? tech.trim() : tech))
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center gap-3">
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] font-bold text-xs hover:bg-[#12be9d] transition-all flex items-center gap-2 no-underline"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#171c28] text-white font-semibold text-xs hover:bg-[#22293a] transition-all flex items-center gap-2 no-underline"
                  >
                    <Github className="w-3.5 h-3.5 text-[#15D8B3]" />
                    <span>View Code</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
