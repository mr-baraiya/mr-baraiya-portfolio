import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How long does it take to build a website or web application?',
    a: 'A clean business or portfolio website usually takes 5 to 10 days from kickoff to launch. Custom full-stack web applications with user login, databases, and admin dashboards typically take 2 to 4 weeks depending on features.',
  },
  {
    q: 'Do you handle domain, Cloudflare DNS, SSL, and hosting setup?',
    a: 'Yes. I set up your domain, configure Cloudflare DNS and HTTPS/SSL, deploy both frontend and backend hosting, and submit your sitemap to Google Search Console so your site is ready for search engines.',
  },
  {
    q: 'Can I update text, photos, or projects myself after launch?',
    a: 'Yes. Whenever needed, I include a private Admin Dashboard so you can add projects, upload images or PDFs, and view customer inquiries without writing any code.',
  },
  {
    q: 'Do you work with clients in Botad, Rajkot, and remotely?',
    a: 'Yes. I work directly with local businesses across Botad and Rajkot, Gujarat, as well as remote clients across India and worldwide via WhatsApp, video calls, and email.',
  },
  {
    q: 'Can you redesign or speed up an existing website?',
    a: 'Yes. I can modernize outdated UIs, fix mobile responsiveness, improve page speed, add contact/WhatsApp inquiry flows, and optimize local SEO metadata.',
  },
];

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-16 md:py-20 bg-[#050508] border-t border-white/[0.08]">
      <div className="container-fluid space-y-8">
        <div className="border-b border-white/[0.08] pb-5 space-y-1.5">
          <span className="text-xs font-mono font-semibold text-[#15D8B3] uppercase tracking-wider inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Common Questions</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#F8FAFC]/70 max-w-xl">
            Quick answers on timelines, domains, self-editing, and working together.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 w-full">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="rounded-2xl bg-[#0c0e16] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left bg-transparent cursor-pointer hover:bg-[#10131e] transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#15D8B3] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#F8FAFC]/75 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
