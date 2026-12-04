import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  BookOpen, 
  Layers, 
  GitMerge, 
  Award, 
  Rocket, 
  CheckCircle2 
} from 'lucide-react';

import { SkeletonGrid, SkeletonTimelineItem } from '../components/SkeletonLoader';

export const JourneyPage = ({ experiences = [], loading = false, onRetry }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    { key: 'ALL', label: 'All Journey Entries' },
    { key: 'WORK', label: 'Work Experience' },
    { key: 'EDUCATION', label: 'Education & Ranks' }
  ];

  const dbExperiences = Array.isArray(experiences) ? experiences : [];

  const filteredEntries = selectedCategory === 'ALL'
    ? dbExperiences
    : dbExperiences.filter(entry => (entry.type || '').toUpperCase() === selectedCategory);

  return (
    <div className="pt-28 pb-24 bg-[#050508] text-[#F8FAFC] min-h-screen">
      <div className="container-fluid space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-[#15D8B3]">Developer Progression & Career Timeline</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC]">My Developer Journey</h1>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-light max-w-2xl">
              From early programming fundamentals to full-stack production apps, open-source contributions, GATE CS ranking, and software engineering.
            </p>
          </div>

          {/* Desktop Filter Tabs — Wrapped cleanly with zero clipping */}
          <div className="hidden sm:flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-[#15D8B3] text-[#050508] font-bold'
                    : 'bg-[#171c28] text-[#F8FAFC]/80 hover:bg-[#22293a] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Mobile Select Dropdown Filter */}
          <div className="block sm:hidden w-full">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#171c28] text-[#15D8B3] text-xs font-mono font-bold outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.key} value={cat.key} className="bg-[#050508] text-[#F8FAFC]">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Timeline Container */}
        {dbExperiences.length === 0 && loading ? (
          <div className="max-w-4xl mx-auto">
            <SkeletonGrid count={3} Component={SkeletonTimelineItem} gridClassName="space-y-6" />
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-2xl bg-[#0c0e16] p-10 text-center space-y-4">
            <p className="text-sm text-[#F8FAFC]/75">
              {dbExperiences.length === 0
                ? 'Unable to load journey entries right now. Please try again shortly.'
                : 'No entries found for the selected filter.'}
            </p>
            {dbExperiences.length === 0 && onRetry && (
              <button
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] text-xs font-bold hover:bg-[#12be9d] transition-colors cursor-pointer"
              >
                Retry Loading Journey
              </button>
            )}
          </div>
        ) : (
        <div className="max-w-4xl mx-auto relative pl-6 md:pl-8 space-y-10 before:absolute before:left-2 md:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#15D8B3]">
          {filteredEntries.map((item, index) => {
            const isEducation = (item.type || '').toLowerCase() === 'education';

            return (
              <div key={item._id || index} className="relative group">
                
                {/* Timeline Dot Icon */}
                <div className="absolute -left-[31px] md:-left-[35px] top-2 w-7 h-7 rounded-full bg-[#171c28] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  {isEducation ? (
                    <GraduationCap className="w-3.5 h-3.5 text-[#15D8B3]" />
                  ) : (
                    <Briefcase className="w-3.5 h-3.5 text-[#15D8B3]" />
                  )}
                </div>

                {/* Card Container */}
                <div className="bg-[#0c0e16] rounded-2xl p-6 sm:p-8 hover:bg-[#10131e] transition-colors space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-bold text-[#15D8B3] uppercase tracking-wider block">
                        {item.badge || item.category || item.type}
                      </span>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#15D8B3] transition-colors leading-snug">
                        {item.role}
                      </h3>
                      
                      <h4 className="text-sm font-semibold text-[#15D8B3]">
                        {item.company}
                      </h4>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs font-mono text-[#F8FAFC]/75 shrink-0 space-y-1">
                      <span className="flex items-center gap-1.5 font-bold text-[#15D8B3]">
                        <Calendar className="w-3.5 h-3.5 text-[#15D8B3]" />
                        {item.period}
                      </span>
                      {item.location && (
                        <span className="flex items-center gap-1.5 text-[#F8FAFC]/60">
                          <MapPin className="w-3.5 h-3.5 text-[#49A4BB]" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-[#F8FAFC]/80 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="pt-3 border-t border-white/[0.08] space-y-2">
                      <span className="text-[10px] font-mono font-bold text-[#15D8B3] uppercase tracking-wider block">
                        Key Responsibilities &amp; Achievements
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#F8FAFC]/85 font-normal">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#15D8B3] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech / Competency Skill Tags */}
                  {item.skills && item.skills.length > 0 && (
                    <p className="pt-2 border-t border-white/[0.06] text-[11px] font-mono text-[#15D8B3]/90">
                      {item.skills.join(' · ')}
                    </p>
                  )}
                </div>

              </div>
            );
          })}
        </div>
        )}

      </div>
    </div>
  );
};

export default JourneyPage;
