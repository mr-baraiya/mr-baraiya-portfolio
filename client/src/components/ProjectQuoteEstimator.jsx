import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Clock, Sparkles } from 'lucide-react';
import { trackEventApi } from '../api/apiService';

const PROJECT_TYPES = [
  { id: 'website', label: 'Business / Portfolio Website', baseDays: 5, inquiryType: 'Web Development' },
  { id: 'webapp', label: 'Full-Stack Web App', baseDays: 14, inquiryType: 'Freelance Project' },
  { id: 'redesign', label: 'Redesign & Speed / SEO Fix', baseDays: 4, inquiryType: 'Web Development' },
  { id: 'api', label: 'Backend API / Automation', baseDays: 7, inquiryType: 'Backend / API' },
];

const SCOPE_SIZES = [
  { id: 'starter', label: 'Starter (1–4 pages)', extraDays: 0 },
  { id: 'growth', label: 'Growth (5–10 pages)', extraDays: 4 },
  { id: 'custom', label: 'Custom Platform / Portal', extraDays: 10 },
];

const ADDONS = [
  { id: 'admin', label: 'Admin Dashboard & Login', extraDays: 5 },
  { id: 'seo', label: 'Local SEO & Domain/SSL Setup', extraDays: 2 },
  { id: 'whatsapp', label: 'Email / WhatsApp Alerts', extraDays: 2 },
  { id: 'payments', label: 'Database & File Uploads', extraDays: 3 },
];

export const ProjectQuoteEstimator = ({ whatsappUrl = 'https://wa.me/917383359679' }) => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedScope, setSelectedScope] = useState(SCOPE_SIZES[0]);
  const [selectedAddons, setSelectedAddons] = useState(['seo']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonObjs = ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalMinDays =
    selectedType.baseDays +
    selectedScope.extraDays +
    addonObjs.reduce((sum, a) => sum + a.extraDays, 0);
  const totalMaxDays = totalMinDays + 4;

  const summaryText = `Project Estimate Request:\n- Type: ${selectedType.label}\n- Scope: ${selectedScope.label}\n- Features: ${
    addonObjs.length > 0 ? addonObjs.map((a) => a.label).join(', ') : 'Standard Setup'
  }\n- Estimated Timeline: ~${totalMinDays}–${totalMaxDays} days\n\nHi Vishal, I would like to discuss building this project.`;

  const handleContinueToContact = () => {
    trackEventApi('quote_estimate', selectedType.id);
    const params = new URLSearchParams({
      type: selectedType.inquiryType,
      subject: `${selectedType.label} — Project Estimate`,
      message: summaryText,
    });
    navigate(`/contact?${params.toString()}`);
  };

  const handleWhatsAppQuote = () => {
    trackEventApi('quote_estimate', `${selectedType.id}_whatsapp`);
    trackEventApi('whatsapp_click', 'quote_estimator');
  };

  const whatsappHref = `${whatsappUrl}${whatsappUrl.includes('?') ? '&' : '?'}text=${encodeURIComponent(summaryText)}`;

  return (
    <section id="estimate" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
      <div className="container-fluid space-y-8">
        <div className="border-b border-white/[0.08] pb-5 space-y-1.5">
          <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider">
            Project Planner
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Quick Project Scope &amp; Timeline Estimator
          </h2>
          <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-2xl">
            Pick what you need below to see an estimated timeline and send your project details directly without writing a long brief.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0c0e16] p-6 sm:p-8 space-y-6">
            {/* 1. Type */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                1. What are we building?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PROJECT_TYPES.map((type) => {
                  const active = selectedType.id === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#15D8B3] text-[#050508]'
                          : 'bg-[#171c28] text-white hover:bg-[#22293a]'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Scope */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                2. Project size
              </span>
              <div className="flex flex-wrap gap-2.5">
                {SCOPE_SIZES.map((scope) => {
                  const active = selectedScope.id === scope.id;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScope(scope)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#15D8B3] text-[#050508]'
                          : 'bg-[#171c28] text-[#F8FAFC]/85 hover:bg-[#22293a] hover:text-white'
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Optional Features */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider block">
                3. Extra features (optional)
              </span>
              <div className="flex flex-wrap gap-2.5">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#15D8B3] text-[#050508]'
                          : 'bg-[#171c28] text-[#F8FAFC]/85 hover:bg-[#22293a] hover:text-white'
                      }`}
                    >
                      {addon.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Summary Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0c0e16] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Estimated Summary</span>
                </span>
                <span className="text-xs font-mono text-[#F8FAFC]/60">Free Consultation</span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
                  <Clock className="w-6 h-6 text-[#15D8B3]" />
                  <span>{totalMinDays}–{totalMaxDays} Days</span>
                </div>
                <p className="text-xs text-[#F8FAFC]/65">
                  Typical delivery window for {selectedType.label.toLowerCase()}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs sm:text-sm text-[#F8FAFC]/85">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#15D8B3] shrink-0 mt-0.5" />
                  <span>{selectedType.label} — {selectedScope.label}</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#15D8B3] shrink-0 mt-0.5" />
                  <span>Responsive mobile &amp; desktop layout included</span>
                </div>
                {addonObjs.map((a) => (
                  <div key={a.id} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15D8B3] shrink-0 mt-0.5" />
                    <span>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleContinueToContact}
                className="w-full px-5 py-3 rounded-xl bg-[#15D8B3] hover:bg-[#12be9d] text-[#050508] text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Send This Estimate via Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={handleWhatsAppQuote}
                className="w-full px-5 py-3 rounded-xl bg-[#171c28] hover:bg-[#22293a] text-white text-xs sm:text-sm font-semibold transition-colors no-underline flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#15D8B3]" />
                <span>Send Estimate on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectQuoteEstimator;
