import React from 'react';
import { Layers, Sparkles, ShieldCheck, Wrench } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Layers,
    title: 'Virgin Cast Acrylic & Laser Cut',
    desc: 'Every panel starts as optically pure 5mm–12mm cast acrylic with diamond-flame polished edges and CNC-drilled corner bores.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: '8-Color Flatbed UV & 3D Relief',
    desc: 'Industrial UV-LED printers cure multi-pass embossed ink layers directly onto the panel for vivid depth and tactile texture.',
  },
  {
    step: '03',
    icon: ShieldCheck,
    title: 'Protective Kraft Seal & QC',
    desc: 'Each cured acrylic frame stays wrapped in protective tan kraft masking until final quality check—zero scratches before unboxing.',
  },
  {
    step: '04',
    icon: Wrench,
    title: 'SS-304 Standoffs & Crate Dispatch',
    desc: 'Shipped pan-India inside shock-foam lined wooden crates with solid brass/chrome standoff screws and wall-drill template.',
  },
];

export const CraftsmanshipSection: React.FC = () => {
  return (
    <section id="craftsmanship" className="py-10 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
        {/* Workshop Visual */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#DFD5C5] shadow-xl bg-[#141210]">
            <img
              src="/images/uv-printing-craft.jpg"
              alt="Majin Studio Acrylic UV Printing and protective kraft peel"
              className="w-full h-[280px] sm:h-[460px] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-6 text-white">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#E8D5A7] font-semibold">
                Inside Majin Studio Lab
              </div>
              <p className="font-display text-2xl font-semibold mt-1">
                Precision Acrylic UV Printing
              </p>
              <p className="text-xs text-[#CFC6B8] mt-1">
                Every sheet ships with factory protective kraft film—peel back to reveal glass-like brilliance.
              </p>
            </div>
          </div>
        </div>

        {/* 4-Step Process */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#A67C24] font-semibold">
              Why Majin Studio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141210] mt-2">
              Engineered Like Architectural Glass, Priced for Every Home
            </h2>
            <p className="text-sm sm:text-base text-[#5C5349] mt-2">
              Unlike paper posters behind cheap plastic, direct UV printing fuses archival pigments straight into
              shatter-resistant cast acrylic.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl p-5 border border-[#E6DDD0] hover:border-[#C89B3C] transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E6DDD0] flex items-center justify-center text-[#A67C24]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-2xl font-bold text-[#DFD5C5]">{item.step}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#141210]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5C5349] mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
