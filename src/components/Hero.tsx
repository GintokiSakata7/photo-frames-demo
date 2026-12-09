import React from 'react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Star,
  Palette,
  Award,
} from 'lucide-react';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenStudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog, onOpenStudio }) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4EDE2] via-[#FAF7F2] to-[#FAF7F2] text-[#141210] border-b border-[#E6DDD0]"
    >
      <div
        className="hidden sm:block absolute -top-28 right-[-8%] w-[640px] h-[640px] rounded-full pointer-events-none opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(200,155,60,0.28) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 lg:py-16 relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT: Structured Editorial Copy */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-center lg:text-left">
            {/* Social Proof Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD5C5] shadow-xs text-[11px] sm:text-xs font-medium text-[#3A322A] mx-auto lg:mx-0">
              <span className="inline-flex items-center gap-0.5 text-[#C89B3C]">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
              </span>
              <span>
                Trusted by <strong className="text-[#141210]">14,500+ Homes</strong>
              </span>
            </div>

            <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[3.65rem] font-semibold tracking-tight leading-[1.08] text-[#141210]">
              Turn Cherished Memories into{' '}
              <span className="italic font-medium text-[#9A6F18]">
                Luminous Wall Art
              </span>
            </h1>

            <p className="text-xs sm:text-[17px] text-[#4A4138] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Bespoke <strong className="text-[#141210]">3D Acrylic UV Frames</strong>,{' '}
              <strong className="text-[#141210]">Fairy-Light Shadow Boxes</strong>,{' '}
              <strong className="text-[#141210]">Family Tree Collages</strong> &amp;{' '}
              <strong className="text-[#141210]">Sculpted Gold Frames</strong>—crafted to order.
            </p>

            {/* Mobile Hero Visual (Clean single structured showcase right after headline on < sm) */}
            <div
              onClick={onExploreCatalog}
              className="sm:hidden relative rounded-2xl overflow-hidden shadow-lg border border-white aspect-[16/10] cursor-pointer"
            >
              <img
                src="/images/hero-acrylic-frame.jpg"
                alt="Majin Studio luxury 3D acrylic UV wall frame"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-white/94 backdrop-blur-md px-3 py-2 shadow flex items-center justify-between text-left">
                <div>
                  <div className="text-xs font-bold text-[#141210]">Kalpavriksha 3D Acrylic UV</div>
                  <div className="text-[10px] text-[#6B5E50]">8mm Cast Acrylic • Brass Standoffs</div>
                </div>
                <span className="text-xs font-bold text-[#9A6F18]">From ₹8,490</span>
              </div>
            </div>

            {/* CTAs — Clean 2-col or stacked on mobile */}
            <div className="grid grid-cols-1 sm:flex sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] font-semibold text-xs sm:text-sm transition-all shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E8D5A7]" />
                <span>Design Custom Frame</span>
                <ArrowRight className="w-4 h-4 text-[#E8D5A7]" />
              </button>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EFE7DA] border border-[#D4C7B4] text-[#141210] font-semibold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
              >
                <span>Shop All 12 Models</span>
              </button>
            </div>

            {/* Structured 2x2 / 4-col Trust Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-3 sm:pt-5 border-t border-[#E2D8C8] text-left">
              <div className="bg-white/85 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#E6DDD0] flex sm:block items-center gap-2.5">
                <Palette className="w-4 h-4 text-[#A67C24] shrink-0 sm:mb-1" />
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#141210]">Free Mockup</div>
                  <div className="text-[10px] sm:text-[11px] text-[#6B5E50]">Digital proof</div>
                </div>
              </div>
              <div className="bg-white/85 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#E6DDD0] flex sm:block items-center gap-2.5">
                <Award className="w-4 h-4 text-[#A67C24] shrink-0 sm:mb-1" />
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#141210]">8mm Acrylic</div>
                  <div className="text-[10px] sm:text-[11px] text-[#6B5E50]">Cast clarity</div>
                </div>
              </div>
              <div className="bg-white/85 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#E6DDD0] flex sm:block items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#A67C24] shrink-0 sm:mb-1" />
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#141210]">25-Yr UV Life</div>
                  <div className="text-[10px] sm:text-[11px] text-[#6B5E50]">Zero-fade ink</div>
                </div>
              </div>
              <div className="bg-white/85 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#E6DDD0] flex sm:block items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#A67C24] shrink-0 sm:mb-1" />
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#141210]">Safe Transit</div>
                  <div className="text-[10px] sm:text-[11px] text-[#6B5E50]">Wooden crate</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Desktop & Tablet 3-Card Architectural Showcase (hidden on mobile because mobile shows the structured single card above) */}
          <div className="hidden sm:block lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-stretch h-[440px] lg:h-[470px]">
              <div
                onClick={onExploreCatalog}
                className="col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-white acrylic-sheen group cursor-pointer h-full"
              >
                <img
                  src="/images/hero-acrylic-frame.jpg"
                  alt="Majin Studio luxury 3D acrylic UV wall frame in modern living room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141210]/85 backdrop-blur-md text-[#E8D5A7] text-[11px] font-semibold">
                  Signature 3D Acrylic UV
                </div>
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/94 backdrop-blur-md p-3.5 border border-white shadow-lg flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#141210] truncate">
                      Kalpavriksha Sanctum Panel
                    </div>
                    <div className="text-[11px] text-[#6B5E50] truncate">
                      8mm Cast Acrylic • Brass Standoffs
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#9A6F18] whitespace-nowrap shrink-0">
                    From ₹8,490
                  </span>
                </div>
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
                <div
                  onClick={onExploreCatalog}
                  className="relative rounded-3xl overflow-hidden shadow-xl border border-white acrylic-sheen group cursor-pointer"
                >
                  <img
                    src="/images/kamadhenu-3d-uv.jpg"
                    alt="Kamadhenu 3D embossed acrylic UV wall frame"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-white/94 backdrop-blur-md px-3 py-2 shadow">
                    <div className="text-xs font-bold text-[#141210] truncate">
                      Kamadhenu 3D Emboss
                    </div>
                    <div className="text-[11px] text-[#9A6F18] font-semibold">From ₹3,490</div>
                  </div>
                </div>

                <div
                  onClick={onExploreCatalog}
                  className="relative rounded-3xl overflow-hidden shadow-xl border border-white acrylic-sheen group cursor-pointer"
                >
                  <img
                    src="/images/family-tree-collage.jpg"
                    alt="3D Acrylic Family Tree 8-Photo Wall Collage"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-white/94 backdrop-blur-md px-3 py-2 shadow">
                    <div className="text-xs font-bold text-[#141210] truncate">
                      Family Tree 8-Frame
                    </div>
                    <div className="text-[11px] text-[#9A6F18] font-semibold">From ₹2,790</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
