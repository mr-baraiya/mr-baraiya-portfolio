import React, { useState } from 'react';
import { Award, GraduationCap, Trophy, FileText, Sparkles, BookOpen, ShieldCheck, X } from 'lucide-react';

const FALLBACK_CERT_IMAGE = 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_wocs_2025_admin.png';

export const AchievementsPage = ({ galleryItems = [] }) => {
  const [activeCertificateModal, setActiveCertificateModal] = useState(null);

  // Key Resume Credentials
  const topCredentials = [
    {
      icon: Award,
      badge: 'National Competitive Exam',
      title: 'GATE 2026 CS Qualified',
      subtitle: 'All India Rank: AIR 4226 | GATE Score: 48.34 / 100',
      description: 'Qualified Graduate Aptitude Test in Engineering (GATE 2026) in Computer Science & Information Technology.'
    },
    {
      icon: GraduationCap,
      badge: 'Academic Distinction',
      title: 'Darshan University (CGPA 9.24 / 10)',
      subtitle: 'B.Tech CSE (2023 – 2027) | JEE Main 94.5 PR',
      description: 'Maintained top academic performance across 6 consecutive semesters. 85% in GSEB Class 10.'
    },
    {
      icon: Trophy,
      badge: 'Hackathon Achievement',
      title: 'Code 2 Trade Hackathon Runner-up',
      subtitle: 'Team Leader & Algorithmic Trading Architect',
      description: 'Led team to 2nd position building algorithmic trading platforms. Advanced to offline finalist round of Odoo Hackathon 2025 in Gandhinagar.'
    },
    {
      icon: ShieldCheck,
      badge: 'Competitive Coding',
      title: '500+ LeetCode Solved & TCS CodeVita',
      subtitle: 'TCS CodeVita Season 13 Round 1 Qualified',
      description: 'Solved 500+ Data Structures & Algorithms problems on LeetCode with top speed & accuracy.'
    }
  ];

  // Verified NPTEL Certifications with Vercel Blob URLs
  const defaultNptel = [
    {
      title: 'Business Intelligence & Analytics',
      issuer: 'NPTEL — IIT Kharagpur',
      score: '76% Score (Elite)',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_business_intelligence.png',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_business_intelligence.png'
    },
    {
      title: 'Introduction to Machine Learning',
      issuer: 'NPTEL — IIT Madras',
      score: '64% Score',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_machine_learning.png',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_machine_learning.png'
    },
    {
      title: 'Blockchain and its Applications',
      issuer: 'NPTEL — IIT Kharagpur',
      score: '66% Score',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_blockchain_applications.png',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nptel_blockchain_applications.png'
    }
  ];

  // Default Verified Certificates & Hackathon Credentials Gallery
  const defaultGallery = [
    {
      title: 'TCS CodeVita Season 13 Qualification',
      issuer: 'Tata Consultancy Services (TCS)',
      category: 'Global Contest',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_tcs_codevita_season13.png',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_tcs_codevita_season13.png'
    },
    {
      title: 'Odoo Hackathon 2025 Offline Finalist',
      issuer: 'Odoo India — Gandhinagar',
      category: 'Hackathon Finalist',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_odoo_hackathon_2026.jpg',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_odoo_hackathon_2026.jpg'
    },
    {
      title: 'Winter of Code Social (WoCS) Project Admin',
      issuer: 'Winter of Code Social Open Source',
      category: 'Open Source Leadership',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_wocs_2025_admin.png',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_wocs_2025_admin.png'
    },
    {
      title: 'Edunet Foundation AI/Cloud Internship',
      issuer: 'Edunet Foundation & IBM SkillBuild',
      category: 'Internship Certificate',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_edunet_internship_completion.png',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_edunet_internship_completion.png'
    },
    {
      title: 'ISRO Bharatiya Antariksh Hackathon 2026',
      issuer: 'Indian Space Research Organisation (ISRO)',
      category: 'National Hackathon',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_isro_bharatiya_hackathon_2026.png',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_isro_bharatiya_hackathon_2026.png'
    },
    {
      title: 'Nexothon 2025 Hackathon',
      issuer: 'Tech Fest 2025',
      category: 'Hackathon Certificate',
      imgUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nexothon_2025.png',
      pdfUrl: 'https://catgbuvicqq4rhla.public.blob.vercel-storage.com/img_nexothon_2025.png'
    }
  ];

  // Dynamically map gallery items from MongoDB if available
  const certificateGallery = Array.isArray(galleryItems) && galleryItems.length > 0
    ? galleryItems
        .filter(item => item.category?.toUpperCase() !== 'VIDEOS')
        .slice(0, 6)
        .map(item => ({
          title: item.title,
          issuer: item.issuer,
          category: item.category,
          imgUrl: item.image || FALLBACK_CERT_IMAGE,
          pdfUrl: item.pdfUrl || item.credentialUrl || item.image || FALLBACK_CERT_IMAGE
        }))
    : defaultGallery;

  const nptelCertifications = Array.isArray(galleryItems) && galleryItems.length > 0
    ? galleryItems
        .filter(item => item.title?.includes('NPTEL'))
        .slice(0, 3)
        .map(item => ({
          title: item.title,
          issuer: item.issuer,
          score: item.description?.includes('%') ? item.description : 'Certified',
          pdfUrl: item.pdfUrl || item.credentialUrl || item.image,
          imgUrl: item.image || FALLBACK_CERT_IMAGE
        }))
    : defaultNptel;

  const activeNptelList = nptelCertifications.length > 0 ? nptelCertifications : defaultNptel;
  const activeGalleryList = certificateGallery.length > 0 ? certificateGallery : defaultGallery;

  return (
    <div className="pt-28 pb-24 bg-[#050508] text-[#F8FAFC] min-h-screen">
      <div className="container-fluid space-y-12">
        
        {/* Section Header Matching All Other Pages */}
        <div className="space-y-1">
          <span className="text-xs font-mono font-bold text-[#15D8B3]">Honors & Certifications</span>
          <h1 className="text-3xl font-extrabold text-[#F8FAFC]">Engineering Achievements</h1>
          <p className="text-xs sm:text-sm text-[#F8FAFC]/75 font-light max-w-xl">
            Verified competitive exam ranks, hackathon runner-up awards, NPTEL elite certifications, open-source leadership, and academic honors.
          </p>
        </div>

        {/* Top Key Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topCredentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-[#0c0e16] space-y-4 hover:bg-[#10131e] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6 text-[#15D8B3]" />
                  <span className="text-[11px] font-mono font-semibold text-[#15D8B3]">
                    {item.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#15D8B3] transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-[#15D8B3] font-semibold">
                    {item.subtitle}
                  </div>
                </div>

                <p className="text-xs text-[#F8FAFC]/80 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* NPTEL Elite Certifications Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0e16] space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#15D8B3]" />
            <div>
              <h2 className="text-2xl font-bold text-white">NPTEL Elite Certifications</h2>
              <p className="text-xs text-[#F8FAFC]/70 font-mono">IIT Kharagpur &amp; IIT Madras Certified</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-white/[0.08]">
            {activeNptelList.map((cert, idx) => (
              <div key={idx} className="space-y-2">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white leading-snug">{cert.title}</h4>
                  <div className="text-xs text-[#F8FAFC]/70 font-mono">{cert.issuer}</div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-mono font-bold text-[#15D8B3]">{cert.score}</span>
                  {cert.pdfUrl && (
                    <a href={cert.pdfUrl} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-lg bg-[#171c28] text-xs font-mono text-white hover:bg-[#22293a] no-underline">
                      <span>View Proof</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Certificate Gallery Grid */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-[#15D8B3]">Verified Proof Gallery</span>
            <h2 className="text-2xl font-bold text-[#F8FAFC]">Certificates &amp; Award Proofs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeGalleryList.map((cert, idx) => (
              <div 
                key={idx}
                className="overflow-hidden rounded-2xl bg-[#0c0e16] p-4 sm:p-5 flex flex-col justify-between group hover:bg-[#10131e] transition-colors cursor-pointer space-y-4"
                onClick={() => setActiveCertificateModal(cert)}
              >
                <div className="space-y-3">
                  <div className="h-44 rounded-xl overflow-hidden bg-[#050508] flex items-center justify-center p-2">
                    <img 
                      src={cert.imgUrl || FALLBACK_CERT_IMAGE} 
                      alt={cert.title}
                      loading="lazy"
                      onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_CERT_IMAGE; }}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-1"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-[#15D8B3] font-semibold uppercase tracking-wider block">
                      {cert.category}
                    </span>
                    <h3 className="text-base font-bold text-white group-hover:text-[#15D8B3] transition-colors leading-snug">
                      {cert.title}
                    </h3>
                    <div className="text-xs text-[#F8FAFC]/70 font-mono">
                      {cert.issuer}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between mt-auto">
                  <span className="text-xs font-mono font-bold text-[#15D8B3] group-hover:underline">
                    Preview Certificate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {activeCertificateModal && (
        <div 
          onClick={(e) => { if (e.target === e.currentTarget) setActiveCertificateModal(null); }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-[#0c0e16] rounded-2xl max-w-3xl w-full p-6 space-y-6 relative overflow-hidden shadow-2xl">
            <button 
              onClick={() => setActiveCertificateModal(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#171c28] text-[#F8FAFC] hover:bg-[#22293a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-10">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                {activeCertificateModal.category}
              </span>
              <h3 className="text-2xl font-bold text-white pt-1">{activeCertificateModal.title}</h3>
              <p className="text-xs font-mono text-[#F8FAFC]/70">{activeCertificateModal.issuer}</p>
            </div>

            <div className="h-80 sm:h-96 rounded-xl bg-[#050508] overflow-hidden flex items-center justify-center p-3">
              <img 
                src={activeCertificateModal.imgUrl || FALLBACK_CERT_IMAGE} 
                alt={activeCertificateModal.title} 
                onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_CERT_IMAGE; }}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              {activeCertificateModal.pdfUrl && (
                <a 
                  href={activeCertificateModal.pdfUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-5 py-2.5 rounded-xl bg-[#15D8B3] text-[#050508] font-bold text-xs flex items-center gap-2 no-underline hover:bg-[#12be9d]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Official Document</span>
                </a>
              )}
              <button 
                onClick={() => setActiveCertificateModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#171c28] text-white hover:bg-[#22293a] text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AchievementsPage;
