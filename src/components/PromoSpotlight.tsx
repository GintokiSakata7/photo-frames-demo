import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { CustomFrameConfig, ProductCategory } from '../types';

interface PromoSpotlightProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenStudio: (preset?: {
    imageUrl: string;
    imageName: string;
    style: CustomFrameConfig['style'];
  }) => void;
}

const STYLE_SHORTCUTS: Array<{ label: string; sub: string; category: ProductCategory; image: string }> = [
  { label: '3D Acrylic UV', sub: 'Raised Relief', category: '3D Embossed UV', image: '/images/kamadhenu-3d-uv.jpg' },
  { label: 'LED Temple', sub: 'Warm Backlit', category: 'LED Backlit', image: '/images/balaji-led-backlit.jpg' },
  { label: 'Shadow Box', sub: 'Fairy Lights', category: 'Couple & Gift Collage', image: '/images/led-shadow-box-couple.jpg' },
  { label: 'Family Tree', sub: '8-Photo Wall', category: 'Family Tree & Gallery', image: '/images/family-tree-collage.jpg' },
  { label: 'Couple Mosaic', sub: 'B&W + Color', category: 'Couple & Gift Collage', image: '/images/couple-mosaic-collage.jpg' },
  { label: 'Ornate Gold', sub: 'Carved Relief', category: 'Ornate Gold & Brass', image: '/images/golden-rose-ornate.jpg' },
  { label: 'Gallery Sets', sub: '5-Piece Wall', category: 'Family Tree & Gallery', image: '/images/gallery-wall-5set.jpg' },
  { label: 'Custom Print', sub: 'Upload Photo', category: 'Custom Standoff', image: '/images/custom-family-standoff.jpg' },
];

const PROMO_CAMPAIGNS: Array<{
  id: string;
  eyebrow: string;
  offerLabel: string;
  title: string;
  subtitle: string;
  priceHighlight: string;
  ctaLabel: string;
  category: ProductCategory;
  heroImage: string;
  spotlightThumb: string;
  spotlightName: string;
  spotlightSpec: string;
  studioStyle: CustomFrameConfig['style'];
}> = [
  {
    id: 'wall-makeover',
    eyebrow: 'Living Room Wall Edition • Save 20%',
    offerLabel: 'Season Showcase',
    title: '3D Family Tree & Coordinated Gallery Walls',
    subtitle:
      'Turn an entire living room wall into a sculptural family centerpiece with laser-cut 5mm acrylic silhouettes and custom UV photo prints.',
    priceHighlight: 'From ₹1,890',
    ctaLabel: 'Shop Wall Collages',
    category: 'Family Tree & Gallery',
    heroImage: '/images/family-tree-collage.jpg',
    spotlightThumb: '/images/gallery-wall-5set.jpg',
    spotlightName: '5-Piece Matte Gallery Set',
    spotlightSpec: 'Includes Archival Mats & Stencil',
    studioStyle: 'matte-black',
  },
  {
    id: 'sacred-uv',
    eyebrow: 'Mandir & Sanctum Edition • Flat 22% OFF',
    offerLabel: 'Signature Craft',
    title: '3D Embossed Acrylic UV & LED Temple Panels',
    subtitle:
      'Optically pure 8mm cast acrylic infused with multi-pass raised gold UV relief and diffused warm backlighting.',
    priceHighlight: 'From ₹3,290',
    ctaLabel: 'Explore Devotional UV',
    category: '3D Embossed UV',
    heroImage: '/images/hero-acrylic-frame.jpg',
    spotlightThumb: '/images/kamadhenu-3d-uv.jpg',
    spotlightName: 'Kamadhenu Sacred 3D UV',
    spotlightSpec: 'SS-304 Standoffs • 25-Yr Guarantee',
    studioStyle: 'gold-emboss',
  },
  {
    id: 'couple-gifts',
    eyebrow: 'Wedding & Anniversary Gifting • Up to 25% OFF',
    offerLabel: '2026 Gift Release',
    title: 'Fairy-Light Shadow Boxes & Couple Mosaics',
    subtitle:
      'Hand-assembled deep keepsake frames illuminated by warm fairy lights, paired with complimentary studio photo retouching.',
    priceHighlight: 'From ₹990',
    ctaLabel: 'Shop Gift Editions',
    category: 'Couple & Gift Collage',
    heroImage: '/images/led-shadow-box-couple.jpg',
    spotlightThumb: '/images/couple-mosaic-collage.jpg',
    spotlightName: 'Couple B&W Mosaic Frame',
    spotlightSpec: 'Color-Pop Cutout • Gift Ready',
    studioStyle: 'shadow-box',
  },
];

const NEW_MODEL_HIGHLIGHTS: Array<{
  badge: string;
  offer: string;
  title: string;
  desc: string;
  price: string;
  image: string;
  category: ProductCategory;
}> = [
  {
    badge: 'New 2026',
    offer: 'Save 25%',
    title: '3D LED Fairy-Light Shadow Box',
    desc: 'Deep keepsake white box frame with warm fairy lights & hanging mini snapshots.',
    price: 'From ₹1,490',
    image: '/images/led-shadow-box-couple.jpg',
    category: 'Couple & Gift Collage',
  },
  {
    badge: 'Trending',
    offer: 'Save 20%',
    title: '3D Acrylic Family Tree Collage',
    desc: 'Laser-cut matte black acrylic tree silhouette holding 8 family portrait frames.',
    price: 'From ₹2,790',
    image: '/images/family-tree-collage.jpg',
    category: 'Family Tree & Gallery',
  },
  {
    badge: 'Tabletop Gift',
    offer: 'Save 21%',
    title: 'Sculpted Golden Rose Frame',
    desc: '3D carved champagne-gold floral relief frames for console tables & gifting.',
    price: 'From ₹1,290',
    image: '/images/golden-rose-ornate.jpg',
    category: 'Ornate Gold & Brass',
  },
];

export const PromoSpotlight: React.FC<PromoSpotlightProps> = ({
  onSelectCategory,
  onOpenStudio,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PROMO_CAMPAIGNS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const campaign = PROMO_CAMPAIGNS[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + PROMO_CAMPAIGNS.length) % PROMO_CAMPAIGNS.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % PROMO_CAMPAIGNS.length);
  };

  return (
    <section className="py-8 sm:py-16 bg-[#FAF7F2] border-b border-[#E6DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* 1. Structured 4x2 Style Grid on Mobile -> 8-Column Grid on Desktop (No messy horizontal cutoff!) */}
        <div>
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#A67C24] font-semibold">
              Shop by Frame Style
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="text-xs font-semibold text-[#141210] hover:text-[#A67C24] cursor-pointer"
            >
              View All 12 →
            </button>
          </div>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3">
            {STYLE_SHORTCUTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="group bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-2.5 border border-[#E6DDD0] hover:border-[#C89B3C] hover:shadow-md transition-all text-center sm:text-left cursor-pointer flex flex-col"
              >
                <div className="w-full aspect-square rounded-lg sm:rounded-xl overflow-hidden bg-[#EFE8DC] mb-1.5 sm:mb-2">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-[#141210] group-hover:text-[#A67C24] leading-tight line-clamp-1">
                  {item.label}
                </div>
                <div className="hidden sm:block text-[10px] text-[#7D6E5D] mt-0.5 truncate">{item.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Structured Photo-Frame Campaign Showcase:
            - On Mobile: Clean Photo Card on Top + Crisp Dark Editorial Card Below (zero messy overlaid text!)
            - On Desktop (lg+): Full-Bleed Architectural Hero Banner */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-[#DFD5C5] bg-[#141210] lg:min-h-[460px] flex flex-col justify-between">
          {/* Mobile Top Image (Clean uncropped 16:10 photo) */}
          <div className="relative aspect-[16/10] lg:hidden overflow-hidden">
            <img
              src={campaign.heroImage}
              alt={campaign.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#141210]/85 backdrop-blur-md border border-[#E8D5A7]/40 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8D5A7] inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              <span>{campaign.offerLabel}</span>
            </div>
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous campaign"
                className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next campaign"
                className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop Full-Bleed Background & Scrim */}
          <img
            src={campaign.heroImage}
            alt={campaign.title}
            className="hidden lg:block absolute inset-0 w-full h-full object-cover transition-all duration-700"
          />
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,13,10,0.92) 0%, rgba(16,13,10,0.74) 45%, rgba(16,13,10,0.18) 100%)',
            }}
          />

          {/* Desktop Top Controls */}
          <div className="hidden lg:flex relative z-10 items-center justify-between px-10 pt-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#E8D5A7]/35 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D5A7]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{campaign.offerLabel}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous campaign"
                className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next campaign"
                className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Copy & Actions */}
          <div className="relative z-10 p-5 sm:p-8 lg:px-10 lg:pb-8 lg:pt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2.5 sm:space-y-4">
              <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D5A7]">
                {campaign.eyebrow}
              </div>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1]">
                {campaign.title}
              </h2>

              <p className="text-xs sm:text-base text-[#D7CEBF] leading-relaxed">
                {campaign.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectCategory(campaign.category)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D8AD4E] text-[#141210] text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-lg"
                >
                  <span>{campaign.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenStudio({
                      imageUrl: campaign.spotlightThumb,
                      imageName: campaign.spotlightName,
                      style: campaign.studioStyle,
                    })
                  }
                  className="inline-flex items-center justify-center px-5 py-3 sm:py-3.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Customize Yours • {campaign.priceHighlight}
                </button>
              </div>

              <div className="flex items-center gap-2 pt-2">
                {PROMO_CAMPAIGNS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${item.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx ? 'w-10 bg-[#E8D5A7]' : 'w-4 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(campaign.category)}
              className="hidden lg:flex items-center gap-3.5 p-3 rounded-2xl bg-white/94 backdrop-blur-md border border-white shadow-2xl text-left hover:scale-[1.02] transition-transform cursor-pointer max-w-xs shrink-0"
            >
              <img
                src={campaign.spotlightThumb}
                alt={campaign.spotlightName}
                className="w-18 h-18 rounded-xl object-cover shrink-0"
              />
              <div className="pr-2">
                <div className="text-[10px] uppercase tracking-wider text-[#A67C24] font-bold">
                  Featured Pairing
                </div>
                <div className="font-display text-base font-bold text-[#141210] leading-snug">
                  {campaign.spotlightName}
                </div>
                <div className="text-[11px] text-[#6B5E50] mt-0.5">{campaign.spotlightSpec}</div>
              </div>
            </button>
          </div>
        </div>

        {/* 3. New 2026 Frame Models — Compact horizontal rows on mobile, 3-col cards on md+ */}
        <div>
          <div className="mb-3.5 sm:mb-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#A67C24] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Just Launched at Majin Studio</span>
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141210] mt-1">
              New 2026 Frame Models
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
            {NEW_MODEL_HIGHLIGHTS.map((card) => (
              <div
                key={card.title}
                onClick={() => onSelectCategory(card.category)}
                className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-5 border border-[#DFD5C5] shadow-xs hover:shadow-xl hover:border-[#C89B3C] transition-all duration-300 flex flex-row md:flex-col justify-between gap-3.5 md:gap-0 group cursor-pointer"
              >
                {/* Thumbnail: square on mobile left, wide 16:10 on md+ top */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-full md:h-auto md:aspect-[16/10] shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#EFE8DC] md:mb-4 acrylic-sheen">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="hidden md:inline-block absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#141210]/88 text-[#E8D5A7] text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                    {card.badge}
                  </span>
                  <span className="hidden md:inline-block absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FAF7F2]/95 text-[#9A6F18] text-[10px] font-bold border border-[#E2D8C8]">
                    {card.offer}
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex md:hidden items-center gap-1.5 mb-1">
                      <span className="px-2 py-0.5 rounded bg-[#141210] text-[#E8D5A7] text-[9px] font-bold uppercase tracking-wider">
                        {card.badge}
                      </span>
                      <span className="text-[10px] font-bold text-[#9A6F18]">{card.offer}</span>
                    </div>

                    <h4 className="font-display text-base sm:text-xl font-semibold text-[#141210] group-hover:text-[#A67C24] transition-colors leading-snug">
                      {card.title}
                    </h4>
                    <p className="text-[11px] sm:text-sm text-[#5C5349] mt-1 leading-relaxed line-clamp-2">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-2 md:pt-4 md:mt-4 md:border-t border-[#F1EAE0] flex items-center justify-between gap-2">
                    <span className="text-sm sm:text-lg font-bold text-[#141210]">{card.price}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A67C24] md:px-4 md:py-2 md:rounded-full md:bg-[#141210] md:text-[#E8D5A7]">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
