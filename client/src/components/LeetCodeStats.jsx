import React, { useState, useEffect } from 'react';
import { Code, Trophy, ExternalLink, CheckCircle, Award, Flame } from 'lucide-react';
import { fetchLeetCodeStats } from '../api/apiService';

export const LeetCodeStats = () => {
  const [data, setData] = useState({
    totalSolved: 503,
    easySolved: 210,
    mediumSolved: 245,
    hardSolved: 48,
    rating: 1582,
    ranking: 'Top 15%',
    acceptanceRate: '68.4%'
  });

  useEffect(() => {
    let active = true;
    fetchLeetCodeStats().then((stats) => {
      if (active && stats && stats.totalSolved) {
        setData(stats);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 md:py-20 relative bg-[#050508] text-[#F8FAFC] border-t border-white/[0.08]">
      <div className="container-fluid space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
              <Code className="w-4 h-4 text-[#15D8B3]" />
              <span>Problem Solving</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Data Structures &amp; Algorithms
            </h2>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-xl">
              Consistent algorithmic practice that translates into clean, fast, and bug-free production code.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#15D8B3] font-semibold">
            <Trophy className="w-4 h-4 text-[#15D8B3] shrink-0" />
            <span>500+ Solved · Rating {data.rating} ({data.ranking})</span>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Highlight Card */}
          <div className="lg:col-span-5 p-7 rounded-2xl bg-[#0c0e16] space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#15D8B3] tracking-widest uppercase">
                TOTAL PROBLEMS SOLVED
              </span>
              <a
                href="https://leetcode.com/u/mr_baraiya/"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-[#15D8B3] text-[#050508] text-xs font-mono font-bold hover:bg-[#12be9d] transition-all no-underline flex items-center gap-1.5"
              >
                <span>Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">
                {data.totalSolved}<span className="text-[#15D8B3]">+</span>
              </div>
              <p className="text-xs font-mono text-[#F8FAFC]/70">
                Verified LeetCode algorithmic solutions in C++, Java, Python &amp; JavaScript
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.08] text-xs font-mono">
              <div>
                <span className="text-[#F8FAFC]/60 block text-[10px] uppercase">Contest Rating</span>
                <span className="font-bold text-[#15D8B3] text-base">{data.rating} ({data.ranking})</span>
              </div>
              <div>
                <span className="text-[#F8FAFC]/60 block text-[10px] uppercase">Acceptance Rate</span>
                <span className="font-bold text-white text-base">{data.acceptanceRate}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Easy, Medium, Hard Breakdown */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-2xl bg-[#0c0e16] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-white flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#15D8B3]" />
                  Easy Problems
                </span>
                <span className="text-[#15D8B3]">{data.easySolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#050508] overflow-hidden">
                <div className="h-full bg-[#15D8B3] rounded-full" style={{ width: `${Math.min((data.easySolved / 250) * 100, 100)}%` }}></div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0e16] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#15D8B3]" />
                  Medium Problems
                </span>
                <span className="text-[#15D8B3]">{data.mediumSolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#050508] overflow-hidden">
                <div className="h-full bg-[#15D8B3] rounded-full" style={{ width: `${Math.min((data.mediumSolved / 300) * 100, 100)}%` }}></div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0e16] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#15D8B3]" />
                  Hard Problems
                </span>
                <span className="text-[#15D8B3]">{data.hardSolved} Solved</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#050508] overflow-hidden">
                <div className="h-full bg-[#15D8B3] rounded-full" style={{ width: `${Math.min((data.hardSolved / 100) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeetCodeStats;
