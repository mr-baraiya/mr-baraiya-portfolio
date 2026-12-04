import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Keep landing page eager for fast initial paint; lazy-load secondary & admin routes
import Home from './pages/Home';
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const JourneyPage = lazy(() => import('./pages/JourneyPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const OpenSourcePRsPage = lazy(() => import('./pages/OpenSourcePRsPage'));
const ApiDocsPage = lazy(() => import('./pages/ApiDocsPage'));

const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminForgotPassword = lazy(() => import('./pages/AdminForgotPassword'));
const AdminResetPassword = lazy(() => import('./pages/AdminResetPassword'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ProtectedRoute = lazy(() => import('./components/ProtectedRoute'));

import {
  fetchProfile,
  fetchGallery,
  fetchProjects,
  fetchSkills,
  fetchExperience,
  fetchServerStatus
} from './api/apiService';

import {
  getCached,
  setCached,
  invalidateAllCache,
  CACHE_KEYS,
} from './api/cacheService';

const SITE_ORIGIN = 'https://vishalbaraiya.dpdns.org';

const ROUTE_SEO = {
  '/': {
    title: 'Vishal Baraiya | Freelance Full Stack Web Developer & Software Engineer (Botad, Rajkot)',
    description:
      'Hire Vishal Baraiya (Mr. Baraiya), a Freelance Full Stack Web Developer, Web Developer, and Software Engineer in Botad & Rajkot, Gujarat. Building fast React, Next.js, Node.js, Express, MongoDB, and ASP.NET Core web apps.'
  },
  '/about': {
    title: 'About Vishal Baraiya | Software Engineer & Freelance Web Developer in Botad, Rajkot',
    description:
      'Learn about Vishal Baraiya — B.Tech CSE (9.24 CGPA) at Darshan University, Rajkot, based in Botad, Gujarat. Freelance Full Stack Web Developer, GATE 2026 CS AIR 4226, and Webpack contributor.'
  },
  '/skills': {
    title: 'Technical Skills | Full Stack Web Developer & Software Engineer — Vishal Baraiya',
    description:
      'Full stack web development skills: React, Next.js, Node.js, Express, MongoDB, ASP.NET Core, Python, FastAPI, Docker, and cloud deployment by Vishal Baraiya (Botad & Rajkot, Gujarat).'
  },
  '/projects': {
    title: 'Full Stack Web Projects | Freelance Web Developer — Vishal Baraiya (Botad, Rajkot)',
    description:
      'Explore production full-stack web applications and software engineering projects built by Vishal Baraiya for clients and real-world workflows across Botad, Rajkot, and beyond.'
  },
  '/journey': {
    title: 'Experience & Journey | Software Engineer — Vishal Baraiya (Botad & Rajkot)',
    description:
      'Developer progression, Teaching Assistant experience at Darshan University Rajkot, hackathons, and freelance full stack engineering journey of Vishal Baraiya.'
  },
  '/experience': {
    title: 'Experience & Journey | Software Engineer — Vishal Baraiya (Botad & Rajkot)',
    description:
      'Developer progression, Teaching Assistant experience at Darshan University Rajkot, hackathons, and freelance full stack engineering journey of Vishal Baraiya.'
  },
  '/achievements': {
    title: 'Achievements & Certifications | Vishal Baraiya — Software Engineer',
    description:
      'GATE 2026 CS AIR 4226, Code 2 Trade Hackathon Runner-up, Odoo Hackathon Finalist, NPTEL certifications, and 500+ LeetCode problems solved.'
  },
  '/gallery': {
    title: 'Certificates & Gallery | Vishal Baraiya — Full Stack Web Developer',
    description:
      'Verified academic, hackathon, open-source, and engineering certificates of Vishal Baraiya.'
  },
  '/open-source': {
    title: 'Open Source Contributions | Webpack Contributor — Vishal Baraiya',
    description:
      'Merged Webpack CLI pull requests, npm packages, and open-source software engineering work by Vishal Baraiya.'
  },
  '/pull-requests': {
    title: 'Open Source Contributions | Webpack Contributor — Vishal Baraiya',
    description:
      'Merged Webpack CLI pull requests, npm packages, and open-source software engineering work by Vishal Baraiya.'
  },
  '/api-docs': {
    title: 'REST API Documentation & Status | Vishal Baraiya Portfolio',
    description:
      'Live Express.js and MongoDB Atlas REST API health monitor and endpoint documentation for Vishal Baraiya Portfolio.'
  },
  '/api-info': {
    title: 'REST API Documentation & Status | Vishal Baraiya Portfolio',
    description:
      'Live Express.js and MongoDB Atlas REST API health monitor and endpoint documentation for Vishal Baraiya Portfolio.'
  },
  '/contact': {
    title: 'Hire Freelance Web Developer in Botad & Rajkot | Contact Vishal Baraiya',
    description:
      'Contact Vishal Baraiya for freelance website development, full stack web applications, or software engineering roles in Botad, Rajkot, Gujarat, and remote projects.'
  }
};

// Scroll to top & update per-route SEO meta tags on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (pathname.startsWith('/admin')) return;

    const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = seo.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`);
    }
  }, [pathname]);
  return null;
};

// ─── Slim top loading bar shown during background refresh ────────────────────
const LoadingBar = ({ visible }) => (
  <div
    className="fixed top-0 left-0 right-0 z-[9999] h-[2px] overflow-hidden transition-opacity duration-300"
    style={{ opacity: visible ? 1 : 0, pointerEvents: 'none' }}
  >
    <div
      className="h-full bg-[#15D8B3] origin-left"
      style={{
        animation: visible ? 'loadbar 2s ease-in-out infinite' : 'none',
      }}
    />
    <style>{`
      @keyframes loadbar {
        0%   { transform: scaleX(0); transform-origin: left; }
        50%  { transform: scaleX(0.7); transform-origin: left; }
        100% { transform: scaleX(1); transform-origin: left; opacity: 0; }
      }
    `}</style>
  </div>
);

export function App() {
  const [profile, setProfile]         = useState(() => getCached(CACHE_KEYS.PROFILE)     || {});
  const [galleryItems, setGalleryItems] = useState(() => getCached(CACHE_KEYS.GALLERY)   || []);
  const [projects, setProjects]         = useState(() => getCached(CACHE_KEYS.PROJECTS)  || []);
  const [skills, setSkills]             = useState(() => getCached(CACHE_KEYS.SKILLS)    || []);
  const [experiences, setExperiences]   = useState(() => getCached(CACHE_KEYS.EXPERIENCE)|| []);
  const [dbStatus, setDbStatus]         = useState({ isConnected: false });

  const hasAnyCached =
    getCached(CACHE_KEYS.PROFILE) !== null ||
    getCached(CACHE_KEYS.PROJECTS) !== null;

  const [initialLoading, setInitialLoading] = useState(!hasAnyCached);
  // `refreshing` — true during background API fetch (shows the slim LoadingBar)
  const [refreshing, setRefreshing] = useState(false);

  /**
   * Fetch fresh data from the API without blocking page render.
   */
  const loadData = useCallback(async () => {
    setRefreshing(true);

    try {
      const [profData, galData, projData, skillData, expData, statusData] = await Promise.all([
        fetchProfile(),
        fetchGallery(),
        fetchProjects(),
        fetchSkills(),
        fetchExperience(),
        fetchServerStatus(),
      ]);

      const profile_    = profData   || {};
      const gallery_    = galData    || [];
      const projects_   = projData   || [];
      const skills_     = skillData  || [];
      const experience_ = expData    || [];

      setProfile(profile_);
      setGalleryItems(gallery_);
      setProjects(projects_);
      setSkills(skills_);
      setExperiences(experience_);
      setDbStatus(statusData?.database || { isConnected: false });

      // Persist fresh data to cache (5-minute TTL)
      setCached(CACHE_KEYS.PROFILE,    profile_);
      setCached(CACHE_KEYS.GALLERY,    gallery_);
      setCached(CACHE_KEYS.PROJECTS,   projects_);
      setCached(CACHE_KEYS.SKILLS,     skills_);
      setCached(CACHE_KEYS.EXPERIENCE, experience_);
    } catch (err) {
      console.error('[App] Error loading portfolio data:', err);
    } finally {
      setInitialLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Expose cache invalidation so admin mutations can force a refresh
  const refreshData = useCallback(() => {
    invalidateAllCache();
    loadData();
  }, [loadData]);

  return (
    <Router>
      <ScrollToTop />
      <LoadingBar visible={refreshing} />
      <div className="min-h-screen bg-[#050508] text-[#F8FAFC] flex flex-col font-sans">
        <Suspense fallback={<div className="min-h-screen bg-[#050508]" />}>
          <Routes>
            {/* Public Pages with Shared Navbar and Footer */}
            <Route
              path="/*"
              element={
                <>
                  <Navbar dbStatus={dbStatus} />
                  <main className="flex-grow">
                    <Suspense fallback={<div className="min-h-[60vh]" />}>
                      <Routes>
                        <Route
                          path="/"
                          element={
                            <Home
                              profile={profile}
                              projects={projects}
                              skills={skills}
                              experiences={experiences}
                              loading={initialLoading}
                              onRetry={loadData}
                            />
                          }
                        />
                        <Route path="/about" element={<AboutPage profile={profile} />} />
                        <Route path="/skills" element={<SkillsPage skills={skills} loading={initialLoading} onRetry={loadData} />} />
                        <Route path="/projects" element={<ProjectsPage projects={projects} loading={initialLoading} onRetry={loadData} />} />
                        <Route path="/journey" element={<JourneyPage experiences={experiences} />} />
                        <Route path="/experience" element={<JourneyPage experiences={experiences} />} />
                        <Route path="/achievements" element={<AchievementsPage galleryItems={galleryItems} />} />
                        <Route path="/gallery" element={<GalleryPage galleryItems={galleryItems} loading={initialLoading} onRetry={loadData} />} />
                        <Route path="/open-source" element={<OpenSourcePRsPage />} />
                        <Route path="/pull-requests" element={<OpenSourcePRsPage />} />
                        <Route path="/api-docs" element={<ApiDocsPage />} />
                        <Route path="/api-info" element={<ApiDocsPage />} />
                        <Route
                          path="/contact"
                          element={<ContactPage profile={profile} loadData={refreshData} />}
                        />
                      </Routes>
                    </Suspense>
                  </main>
                  <Footer profile={profile} dbStatus={dbStatus} />
                </>
              }
            />

            {/* Admin Auth Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
            <Route path="/admin/reset-password" element={<AdminResetPassword />} />

            {/* Protected Admin Dashboard Route */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard refreshData={refreshData} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
