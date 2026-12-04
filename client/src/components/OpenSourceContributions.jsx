import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

export const OpenSourceContributions = () => {
  const webpackPRs = [
    {
      id: 8136,
      title: 'docs: clarify webpack loader execution order (right-to-left)',
      repo: 'webpack/webpack.js.org',
      type: 'Documentation',
      status: 'Merged',
      date: 'Apr 17',
      link: 'https://github.com/webpack/webpack.js.org/pull/8136',
    },
    {
      id: 8098,
      title: 'refactor(Container): migrate from SCSS to Tailwind CSS',
      repo: 'webpack/webpack.js.org',
      type: 'Refactor',
      status: 'Merged',
      date: 'Mar 23',
      link: 'https://github.com/webpack/webpack.js.org/pull/8098',
    },
    {
      id: 8096,
      title: 'refactor(Sponsors): migrate from SCSS to Tailwind CSS',
      repo: 'webpack/webpack.js.org',
      type: 'Refactor',
      status: 'Merged',
      date: 'Mar 26',
      link: 'https://github.com/webpack/webpack.js.org/pull/8096',
    },
    {
      id: 8062,
      title: 'chore(Logo): remove unused Logo.scss file',
      repo: 'webpack/webpack.js.org',
      type: 'Chore',
      status: 'Merged',
      date: 'Mar 19',
      link: 'https://github.com/webpack/webpack.js.org/pull/8062',
    },
    {
      id: 8007,
      title: 'fix(Page): disconnect MutationObserver after hash target is found',
      repo: 'webpack/webpack.js.org',
      type: 'Bug Fix',
      status: 'Merged',
      date: 'Mar 14',
      link: 'https://github.com/webpack/webpack.js.org/pull/8007',
    },
    {
      id: 8006,
      title: 'fix(Page): handle failed dynamic content loading safely',
      repo: 'webpack/webpack.js.org',
      type: 'Bug Fix',
      status: 'Merged',
      date: 'Mar 18',
      link: 'https://github.com/webpack/webpack.js.org/pull/8006',
    }
  ];

  return (
    <section className="py-16 md:py-20 relative bg-[#050508] text-[#F8FAFC] border-t border-white/[0.08]">
      <div className="container-fluid space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">Open Source</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Webpack Core &amp; Docs Contributions
            </h2>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/70 font-normal max-w-xl">
              18+ approved and merged Pull Requests improving one of the web ecosystem&apos;s most widely used build tools.
            </p>
          </div>

          <Link
            to="/open-source"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171c28] text-xs font-mono font-semibold text-white hover:bg-[#22293a] transition-all no-underline shrink-0"
          >
            <span>View All Merged PRs (18+)</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#15D8B3]" />
          </Link>
        </div>

        {/* Highlight Banner */}
        <div className="p-6 rounded-2xl bg-[#0c0e16] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[#15D8B3] font-semibold">webpack/webpack.js.org</span>
              <span className="text-white/25">•</span>
              <span className="text-[#F8FAFC]/60">Official Repository</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Contributor to Official Webpack Documentation &amp; Web Platform
            </h3>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-normal leading-relaxed">
              Migrated component styling from SCSS to Tailwind CSS, implemented accessibility improvements, optimized DOM MutationObserver performance, and clarified loader execution order docs.
            </p>
          </div>

          <div className="flex items-center gap-8 shrink-0">
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#15D8B3]">18+</span>
              <span className="block text-[11px] font-mono text-[#F8FAFC]/60 uppercase tracking-wider mt-0.5">Merged PRs</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-white">100%</span>
              <span className="block text-[11px] font-mono text-[#F8FAFC]/60 uppercase tracking-wider mt-0.5">Approved</span>
            </div>
          </div>
        </div>

        {/* Featured PR Cards */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#15D8B3]" />
              <span>Featured Webpack Merged Pull Requests</span>
            </h4>
            <Link
              to="/open-source"
              className="text-xs font-mono font-medium text-[#15D8B3] hover:underline flex items-center gap-1 no-underline"
            >
              <span>See All (18+)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {webpackPRs.map((pr) => (
              <div
                key={pr.id}
                className="bg-[#0c0e16] rounded-2xl p-5 space-y-3 flex flex-col justify-between group hover:bg-[#10131e] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#15D8B3]">#{pr.id}</span>
                    <span className="text-[#15D8B3] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Merged
                    </span>
                  </div>

                  <h5 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#15D8B3] transition-colors leading-snug line-clamp-2">
                    {pr.title}
                  </h5>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-mono">
                  <span className="text-[#F8FAFC]/65">{pr.type}</span>

                  <a
                    href={pr.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#171c28] text-white hover:bg-[#22293a] transition-colors flex items-center gap-1.5 no-underline"
                  >
                    <span>View PR</span>
                    <ExternalLink className="w-3 h-3 text-[#15D8B3]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenSourceContributions;
