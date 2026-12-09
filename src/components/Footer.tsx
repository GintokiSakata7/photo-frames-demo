import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, MessageCircle } from 'lucide-react';
import {
  getWhatsAppUrl,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_TEL,
} from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenOrders: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenOrders }) => {
  const whatsappHref = getWhatsAppUrl(
    'Hello Majin Studio! I would like to inquire about photo frames & custom pricing.'
  );

  return (
    <footer className="bg-[#0E0C0A] text-[#CFC6B8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pb-8 sm:pb-10 border-b border-white/10">
          <div className="sm:col-span-2 md:col-span-5 space-y-3">
            <div className="font-display text-2xl font-bold text-white tracking-tight">
              MAJIN STUDIO
            </div>
            <p className="text-xs sm:text-sm text-[#9D9386] max-w-sm leading-relaxed">
              Specialists in direct Acrylic UV printing, 3D embossed devotional frames, LED shadow boxes, family tree
              wall collages, ornate sculpted gold frames, and custom standoff photo prints.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#E8D5A7] pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>25-Year Indoor UV Fade-Resistance Guarantee</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <div className="text-white font-semibold uppercase tracking-wider mb-3">Explore Studio</div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('promo-offers')}
                className="hover:text-[#E8D5A7] cursor-pointer"
              >
                Festive Offers &amp; New Models
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="hover:text-[#E8D5A7] cursor-pointer"
              >
                All Photo Frame Collections
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('custom-studio')}
                className="hover:text-[#E8D5A7] cursor-pointer"
              >
                Custom Photo Upload Studio
              </button>
            </div>
            <div>
              <button type="button" onClick={onOpenOrders} className="hover:text-[#E8D5A7] cursor-pointer">
                Track Your Order
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <div className="text-white font-semibold uppercase tracking-wider mb-3">Studio Support</div>
            <a
              href={STUDIO_PHONE_TEL}
              className="flex items-center gap-2 hover:text-[#E8D5A7] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8D5A7]" />
              <span>{STUDIO_PHONE_DISPLAY} (Mon–Sat, 10 AM–8 PM)</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#CFC6B8] hover:text-[#7CE3A1] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp Support ({STUDIO_PHONE_DISPLAY})</span>
            </a>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#E8D5A7]" />
              <span>orders@majinstudio.in</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E8D5A7] shrink-0 mt-0.5" />
              <span>Majin Studio Print Lab • Pan-India Insured Crate Delivery</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7D756A]">
          <p>© {CURRENT_YEAR} Majin Studio. All rights reserved.</p>
          <p>Cast Acrylic • UV Flatbed Curing • Shadow Boxes &amp; Family Tree Collages</p>
        </div>
      </div>
    </footer>
  );
};
