import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Clock, ArrowUpRight, X, ArrowRight } from 'lucide-react';
import { fetchNotes } from '../api/apiService';

export const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const [activeNote, setActiveNote] = useState(null);

  useEffect(() => {
    let active = true;
    fetchNotes().then((data) => {
      if (active) {
        setNotes(Array.isArray(data) ? data : []);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveNote(null);
    };
    if (activeNote) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeNote]);

  const categories = ['ALL', ...Array.from(new Set(notes.map((n) => n.category).filter(Boolean)))];

  const filteredNotes = notes.filter((n) => {
    const matchCat =
      selectedCategory === 'ALL' ||
      (n.category || '').toLowerCase() === selectedCategory.toLowerCase();
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.summary || '').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-28 pb-24 bg-[#050508] text-[#F8FAFC] min-h-screen">
      <div className="container-fluid space-y-10">
        {/* Header */}
        <div className="space-y-2 border-b border-white/[0.08] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering Notes &amp; Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Technical Writing &amp; Case Notes
          </h1>
          <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-2xl">
            Practical lessons from Webpack open-source contributions, custom domain &amp; Cloudflare setups, and full-stack software engineering.
          </p>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 text-[#F8FAFC]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0c0e16] text-white text-xs font-mono outline-none focus:ring-2 focus:ring-[#15D8B3]/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#15D8B3] text-[#050508] font-bold'
                    : 'bg-[#171c28] text-[#F8FAFC]/80 hover:bg-[#22293a] hover:text-white'
                }`}
              >
                {cat === 'ALL' ? 'All Notes' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 rounded-2xl bg-[#0c0e16] animate-pulse p-6" />
            ))}
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="rounded-2xl bg-[#0c0e16] p-10 text-center space-y-3">
            <p className="text-sm text-[#F8FAFC]/75">No engineering notes matched your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <article
                key={note._id || note.slug}
                onClick={() => setActiveNote(note)}
                className="rounded-2xl bg-[#0c0e16] hover:bg-[#10131e] transition-colors p-6 flex flex-col justify-between space-y-5 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#15D8B3] font-semibold uppercase tracking-wider">
                      {note.category}
                    </span>
                    <span className="text-[#F8FAFC]/55 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {note.readTime || '3 min read'}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-white group-hover:text-[#15D8B3] transition-colors leading-snug">
                    {note.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#F8FAFC]/75 leading-relaxed line-clamp-3">
                    {note.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/[0.06]">
                  {Array.isArray(note.tags) && note.tags.length > 0 && (
                    <p className="text-[11px] font-mono text-[#15D8B3]/85">
                      {note.tags.slice(0, 4).join(' · ')}
                    </p>
                  )}

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#15D8B3]">
                    <span>Read Note</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-[#0c0e16] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Have a project or technical question?</h3>
            <p className="text-xs sm:text-sm text-[#F8FAFC]/70">
              Let&apos;s discuss your website, API, or software engineering role.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-xl bg-[#15D8B3] hover:bg-[#12be9d] text-[#050508] text-xs font-bold no-underline inline-flex items-center gap-2 shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Note Reader Modal */}
      {activeNote && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setActiveNote(null); }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050508]/90 backdrop-blur-md"
        >
          <div className="relative bg-[#0c0e16] rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto no-scrollbar p-6 sm:p-8 space-y-5 shadow-2xl">
            <button
              onClick={() => setActiveNote(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#171c28] text-white hover:bg-[#22293a] transition-colors cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-10">
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-[#15D8B3] font-semibold uppercase">{activeNote.category}</span>
                <span className="text-white/20">•</span>
                <span className="text-[#F8FAFC]/60">{activeNote.readTime || '3 min read'}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white leading-snug">{activeNote.title}</h2>
            </div>

            <div className="space-y-4 text-sm text-[#F8FAFC]/85 leading-relaxed whitespace-pre-line">
              {activeNote.content}
            </div>

            {Array.isArray(activeNote.tags) && activeNote.tags.length > 0 && (
              <p className="pt-4 border-t border-white/[0.08] text-xs font-mono text-[#15D8B3]">
                {activeNote.tags.join(' · ')}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesPage;
