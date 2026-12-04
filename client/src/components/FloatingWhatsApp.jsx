import React from 'react';
import { SiWhatsapp } from 'react-icons/si';
import { trackEventApi } from '../api/apiService';

export const FloatingWhatsApp = ({ whatsappUrl = 'https://wa.me/917383359679' }) => {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEventApi('whatsapp_click', 'floating_button')}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full inline-flex items-center justify-center bg-[#15D8B3] hover:bg-[#12be9d] text-[#050508] shadow-xl shadow-[#15D8B3]/25 transition-all hover:scale-105 no-underline"
    >
      <SiWhatsapp className="w-6 h-6 shrink-0" />
    </a>
  );
};

export default FloatingWhatsApp;
