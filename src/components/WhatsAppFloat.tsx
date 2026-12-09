import React from 'react';
import { getWhatsAppUrl, STUDIO_PHONE_DISPLAY } from '../utils/whatsapp';

export const WhatsAppFloat: React.FC = () => {
  const href = getWhatsAppUrl(
    'Hello Majin Studio! I visited your website and would like help choosing / customizing a photo frame.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Majin Studio on WhatsApp (${STUDIO_PHONE_DISPLAY})`}
      title={`Chat on WhatsApp • ${STUDIO_PHONE_DISPLAY}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-xl shadow-[#25D366]/35 ring-4 ring-white/85 transition-all duration-300 hover:scale-110"
    >
      {/* Subtle hover tooltip */}
      <span className="hidden sm:inline-block pointer-events-none absolute right-16 whitespace-nowrap px-3 py-1.5 rounded-full bg-[#141210] text-[#FAF7F2] text-xs font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 border border-[#C89B3C]/40">
        Chat on WhatsApp • {STUDIO_PHONE_DISPLAY}
      </span>

      {/* Official WhatsApp SVG Icon */}
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.29.598 4.525 1.734 6.494L3 29l6.684-1.753A12.94 12.94 0 0 0 16.002 29C23.168 29 29 23.168 29 16.002 29 8.832 23.168 3 16.002 3zm0 23.62c-2.06 0-4.079-.553-5.845-1.6l-.419-.248-3.966 1.04 1.059-3.866-.273-.434a10.567 10.567 0 0 1-1.622-5.64c0-5.864 4.77-10.635 10.635-10.635 5.864 0 10.635 4.771 10.635 10.635 0 5.865-4.771 10.635-10.635 10.635zm5.834-7.968c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.951-.848-1.593-1.895-1.78-2.215-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.623-.524-.539-.72-.549l-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.445 5.465 4.83.763.33 1.359.527 1.824.674.766.243 1.463.209 2.014.127.614-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z" />
      </svg>
    </a>
  );
};
