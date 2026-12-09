import React, { useState } from 'react';
import { Building2, CheckCircle2, Star, Send, Phone } from 'lucide-react';
import { STUDIO_PHONE_DISPLAY, STUDIO_PHONE_TEL } from '../utils/whatsapp';

export const BulkInquirySection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Home Mandir / Interior');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="bulk-inquiry"
      className="py-12 sm:py-20 bg-[#141210] text-[#FAF7F2] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Left Reviews & Trade Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#C89B3C]/40 text-xs uppercase tracking-widest text-[#E8D5A7]">
              <Building2 className="w-3.5 h-3.5" />
              <span>Trade, Architects &amp; Temple Projects</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Need Oversized Panels, Hotel Suites, or Wedding Return Gift Combos?
            </h2>
            <p className="text-sm sm:text-base text-[#CFC6B8] leading-relaxed">
              Majin Studio partners with interior designers, builders, and gifting curators for custom UV acrylic
              printing up to 4 × 8 ft, multi-panel family trees, and bulk festive gift frames.
            </p>

            {/* Clean Direct Call Link */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_PHONE_TEL}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/20 text-[#E8D5A7] text-xs sm:text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Studio Trade Desk: {STUDIO_PHONE_DISPLAY}</span>
              </a>
            </div>

            {/* Verified Testimonials */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex gap-0.5 text-[#E8D5A7]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#E4DDD2] leading-relaxed">
                  &ldquo;The 3D embossed Kamadhenu frame and Family Tree collage completely elevated our living room.
                  Sent photos to the studio and got free mockups the same day!&rdquo;
                </p>
                <div className="text-[11px] text-[#B3A99A] font-medium">— Raghavendra Rao, Hyderabad</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex gap-0.5 text-[#E8D5A7]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#E4DDD2] leading-relaxed">
                  &ldquo;Gifted the LED fairy-light shadow box and couple B&amp;W mosaic collage for my sister&apos;s
                  anniversary. Gorgeous packaging and crystal clarity.&rdquo;
                </p>
                <div className="text-[11px] text-[#B3A99A] font-medium">— Priya Nair, Bengaluru</div>
              </div>
            </div>
          </div>

          {/* Right Callback / Quote Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#1F1B17] border border-white/12 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {submitted ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#E8D5A7] mx-auto" />
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Studio Request Received
                  </h3>
                  <p className="text-sm text-[#CFC6B8] max-w-md mx-auto">
                    Thank you, <strong>{name}</strong>. Our Majin Studio framing specialist will reach out on{' '}
                    <strong>{phone}</strong> within 2 business hours with custom dimensions &amp; trade pricing.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setNotes('');
                    }}
                    className="mt-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Request Custom Quote / Studio Callback
                    </h3>
                    <p className="text-xs text-[#B3A99A] mt-1">
                      Share your wall size or gift quantity — we send free digital mockups before printing.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-[#CFC6B8] mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full bg-white/8 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-[#8D8478] focus:outline-none focus:border-[#C89B3C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#CFC6B8] mb-1">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full bg-white/8 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-[#8D8478] focus:outline-none focus:border-[#C89B3C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#CFC6B8] mb-1">Project Type</label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-[#2A241E] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C89B3C]"
                    >
                      <option>Home Mandir / Interior</option>
                      <option>Couple Shadow Box / Wedding Gift</option>
                      <option>Family Tree / Gallery Wall Set</option>
                      <option>Architect / Hotel Bulk Order (5+ panels)</option>
                      <option>Corporate Gifting &amp; Awards</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#CFC6B8] mb-1">
                      Dimensions, Frame Model or Notes
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Need 8-frame Family Tree collage + 2 LED Shadow Boxes + Balaji 24×48 backlit..."
                      className="w-full bg-white/8 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-[#8D8478] focus:outline-none focus:border-[#C89B3C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#C89B3C] hover:bg-[#D8AD4E] text-[#141210] font-semibold text-sm transition-colors cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Free Mockup &amp; Quote</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
