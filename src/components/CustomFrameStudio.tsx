import React, { useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Check,
  ShoppingBag,
  Image as ImageIcon,
  RotateCcw,
} from 'lucide-react';
import type { CartItem, CustomFrameConfig } from '../types';
import {
  STUDIO_PRESET_PHOTOS,
  STUDIO_SIZE_PRICING,
  STUDIO_STYLE_SURCHARGE,
  STUDIO_THICKNESS_SURCHARGE,
  STUDIO_FINISH_SURCHARGE,
} from '../data/products';
import { formatINR } from '../utils/format';

interface CustomFrameStudioProps {
  onAddCustomToCart: (item: CartItem) => void;
}

const WALL_THEMES: Record<
  CustomFrameConfig['wallTheme'],
  { label: string; bgClass: string; badgeClass: string }
> = {
  'ivory-plaster': {
    label: 'Ivory Living Room',
    bgClass: 'bg-gradient-to-br from-[#F3EFE8] via-[#EAE2D6] to-[#DFD5C5]',
    badgeClass: 'bg-[#FAF7F2] text-[#181512]',
  },
  'mandir-sandstone': {
    label: 'Mandir Sandstone',
    bgClass: 'bg-gradient-to-br from-[#E7D8C3] via-[#D8C2A3] to-[#C6AB84]',
    badgeClass: 'bg-[#FAF0E0] text-[#3A2810]',
  },
  'obsidian-slate': {
    label: 'Charcoal Gallery',
    bgClass: 'bg-gradient-to-br from-[#2A2622] via-[#1C1916] to-[#12100E]',
    badgeClass: 'bg-[#26211C] text-[#E8D5A7]',
  },
  'warm-oak': {
    label: 'Teak Wood Wall',
    bgClass: 'bg-gradient-to-br from-[#6B4E35] via-[#543B27] to-[#3E2A1B]',
    badgeClass: 'bg-[#4B3423] text-[#F5EAD8]',
  },
};

const FRAME_STYLES: Array<{
  id: CustomFrameConfig['style'];
  name: string;
  desc: string;
  surcharge: number;
}> = [
  {
    id: 'standoff',
    name: 'Frameless Standoff Acrylic',
    desc: 'Crystal-clear edges with 4 metallic corner bolts',
    surcharge: 0,
  },
  {
    id: 'matte-black',
    name: 'Matte Black / White Classic',
    desc: 'Crisp studio border + optional gallery mat',
    surcharge: 350,
  },
  {
    id: 'gold-emboss',
    name: '3D Gold Foil Emboss Border',
    desc: 'Raised UV gold temple border + acrylic glass',
    surcharge: 850,
  },
  {
    id: 'ornate-gold',
    name: 'Sculpted Ornate Gold Relief',
    desc: 'Carved metallic gold floral heritage surround',
    surcharge: 950,
  },
  {
    id: 'teak-gallery',
    name: 'Royal Teak & Brass Box',
    desc: 'Solid teakwood surround + inner brass inlay',
    surcharge: 1200,
  },
  {
    id: 'shadow-box',
    name: 'LED Fairy-Light Shadow Box',
    desc: 'Deep white keepsake box + warm fairy lights',
    surcharge: 1550,
  },
  {
    id: 'led-backlit',
    name: 'LED Backlit Sanctum Glow',
    desc: 'Warm 3000K backlit diffuser + dimmer switch',
    surcharge: 2400,
  },
];

export const CustomFrameStudio: React.FC<CustomFrameStudioProps> = ({ onAddCustomToCart }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [config, setConfig] = useState<CustomFrameConfig>({
    imageUrl: STUDIO_PRESET_PHOTOS[0].url,
    imageName: STUDIO_PRESET_PHOTOS[0].label,
    style: 'standoff',
    sizeLabel: '18 × 24 in',
    orientation: 'portrait',
    thickness: '8mm Gallery',
    hardware: 'Brushed Gold Standoffs',
    uvFinish: '3D Tactile Emboss',
    wallTheme: 'mandir-sandstone',
    engravingText: 'MAJIN STUDIO • BESPOKE EDITION',
    ledGlowOn: true,
  });

  const [addedToast, setAddedToast] = useState(false);

  const baseSizePrice = STUDIO_SIZE_PRICING[config.sizeLabel]?.basePrice ?? 4290;
  const stylePrice = STUDIO_STYLE_SURCHARGE[config.style] ?? 0;
  const thicknessPrice = STUDIO_THICKNESS_SURCHARGE[config.thickness] ?? 0;
  const finishPrice = STUDIO_FINISH_SURCHARGE[config.uvFinish] ?? 0;
  const totalPrice = baseSizePrice + stylePrice + thicknessPrice + finishPrice;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setConfig((prev) => ({
          ...prev,
          imageUrl: reader.result as string,
          imageName: file.name,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const getStandoffColorClass = () => {
    if (config.hardware === 'Polished Chrome Standoffs') {
      return 'bg-gradient-to-br from-white via-zinc-300 to-zinc-500 border-zinc-400';
    }
    if (config.hardware === 'Matte Black Standoffs') {
      return 'bg-gradient-to-br from-zinc-600 via-zinc-800 to-black border-zinc-900';
    }
    return 'bg-gradient-to-br from-[#F7E6B7] via-[#C89B3C] to-[#7D5A14] border-[#8A6518]';
  };

  const getAspectClass = () => {
    if (config.orientation === 'landscape') return 'aspect-[4/3] w-full max-w-[440px]';
    if (config.orientation === 'square') return 'aspect-square w-full max-w-[360px]';
    return 'aspect-[3/4] w-full max-w-[330px]';
  };

  const styleLabel = FRAME_STYLES.find((s) => s.id === config.style)?.name ?? 'Custom Acrylic';

  const handleAddCustomFrame = () => {
    const item: CartItem = {
      cartItemId: `custom-${Date.now()}`,
      productId: `custom-${config.style}`,
      name: `Custom ${styleLabel}`,
      subtitle: `${config.imageName} • ${config.uvFinish}`,
      image: config.imageUrl,
      unitPrice: totalPrice,
      quantity: 1,
      size: `${config.sizeLabel} (${config.orientation})`,
      thickness: config.thickness,
      hardware: config.style === 'led-backlit' ? 'Concealed LED Box + Dimmer' : config.hardware,
      finish: config.uvFinish,
      isCustom: true,
      customConfig: config,
    };
    onAddCustomToCart(item);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2600);
  };

  const wall = WALL_THEMES[config.wallTheme];
  const showStandoffs = config.style === 'standoff' || config.style === 'gold-emboss';
  const showLedGlow = (config.style === 'led-backlit' || config.style === 'shadow-box') && config.ledGlowOn;

  const getOuterFrameClasses = () => {
    if (config.style === 'teak-gallery') {
      return 'p-3.5 bg-gradient-to-br from-[#5B3D24] via-[#462D18] to-[#2E1C0E] rounded-md ring-2 ring-[#C89B3C]/60';
    }
    if (config.style === 'matte-black') {
      return 'p-4 bg-[#181615] rounded-sm ring-1 ring-white/15';
    }
    if (config.style === 'ornate-gold') {
      return 'p-4 bg-gradient-to-br from-[#F3DF9E] via-[#C6952E] to-[#7B5611] rounded-md ring-2 ring-[#FFEBB0]';
    }
    if (config.style === 'shadow-box') {
      return 'p-4 bg-[#FBF9F5] rounded-md ring-1 ring-[#D9CEBE]';
    }
    return 'rounded-lg';
  };

  return (
    <section
      id="custom-studio"
      className="py-10 sm:py-20 bg-[#EFE7DA]/65 border-y border-[#E2D8C8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-6 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#A67C24] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Majin Frame Designer</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141210] mt-1.5">
            Design Your Own Photo Frame
          </h2>
          <p className="text-xs sm:text-base text-[#5C5349] mt-1.5">
            Upload your photo and preview live corner standoffs, sculpted gold borders, or shadow boxes before ordering.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* LEFT: Live Interactive Room Mockup */}
          <div className="lg:col-span-7 space-y-4">
            {/* Wall Theme Switcher Bar placed cleanly above mockup so it never overlaps on mobile */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B5E50] mr-1 shrink-0">
                Wall:
              </span>
              {(Object.keys(WALL_THEMES) as CustomFrameConfig['wallTheme'][]).map((themeKey) => (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, wallTheme: themeKey }))}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer border ${
                    config.wallTheme === themeKey
                      ? 'bg-[#141210] text-[#E8D5A7] border-[#141210] font-semibold'
                      : 'bg-white text-[#4A4138] border-[#DFD5C5] hover:border-[#C89B3C]'
                  }`}
                >
                  {WALL_THEMES[themeKey].label}
                </button>
              ))}
            </div>

            <div
              className={`relative rounded-3xl ${wall.bgClass} p-5 sm:p-12 min-h-[360px] sm:min-h-[520px] flex flex-col items-center justify-center border border-[#D8CCB8] shadow-inner overflow-hidden transition-colors duration-500`}
            >

              {/* Rendered Live Frame Preview */}
              <div className="relative z-10 flex flex-col items-center justify-center w-full py-6">
                <div
                  className={`relative ${getAspectClass()} transition-all duration-500 ${
                    showLedGlow
                      ? 'shadow-[0_0_48px_14px_rgba(255,198,92,0.68),0_26px_44px_-12px_rgba(0,0,0,0.6)]'
                      : 'shadow-[0_26px_45px_-12px_rgba(0,0,0,0.45)]'
                  } ${getOuterFrameClasses()}`}
                >
                  {/* Crystal Acrylic Sheet Wrapper */}
                  <div
                    className={`relative w-full h-full overflow-hidden acrylic-sheen ${
                      config.style === 'gold-emboss'
                        ? 'p-2.5 bg-gradient-to-br from-[#E8D5A7] via-[#C89B3C] to-[#8C6518] rounded-lg'
                        : config.style === 'matte-black' || config.style === 'shadow-box'
                        ? 'p-2 bg-white rounded-[2px] shadow-inner'
                        : 'rounded-[6px] ring-1 ring-white/50'
                    }`}
                  >
                    <div className="relative w-full h-full overflow-hidden rounded-[4px] bg-[#141210]">
                      <img
                        src={config.imageUrl}
                        alt={config.imageName}
                        className={`w-full h-full object-cover transition-all duration-300 ${
                          config.uvFinish === 'Satin Anti-Glare'
                            ? 'contrast-95 saturate-95'
                            : 'contrast-105 saturate-110'
                        }`}
                      />

                      {/* Shadow box warm fairy light dots */}
                      {config.style === 'shadow-box' && config.ledGlowOn && (
                        <div className="absolute inset-0 pointer-events-none">
                          <span className="absolute top-3 left-5 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute top-5 right-6 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute bottom-5 left-7 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute bottom-4 right-5 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute top-1/2 left-2.5 w-1.5 h-1.5 rounded-full bg-amber-100 shadow-[0_0_8px_3px_rgba(253,224,71,0.85)]" />
                          <span className="absolute top-1/3 right-2.5 w-1.5 h-1.5 rounded-full bg-amber-100 shadow-[0_0_8px_3px_rgba(253,224,71,0.85)]" />
                        </div>
                      )}

                      {/* 3D Gold Inner Foil Line */}
                      {(config.style === 'gold-emboss' || config.style === 'ornate-gold') && (
                        <div className="absolute inset-2.5 border border-[#F7E6B7]/80 rounded-[2px] pointer-events-none" />
                      )}

                      {/* Acrylic Bevel Edge Reflection */}
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/35 pointer-events-none rounded-[4px]" />

                      {/* Four Metallic Corner Standoffs */}
                      {showStandoffs && (
                        <>
                          <span
                            className={`absolute top-2.5 left-2.5 w-3.5 h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute top-2.5 right-2.5 w-3.5 h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute bottom-2.5 left-2.5 w-3.5 h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute bottom-2.5 right-2.5 w-3.5 h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Optional Brass Engraving Plaque */}
                {config.engravingText.trim() && (
                  <div className="mt-5 px-4 py-1.5 rounded-sm bg-gradient-to-r from-[#8E6A1E] via-[#D8B45B] to-[#8E6A1E] text-[#1A1308] text-[10px] font-bold tracking-[0.22em] uppercase shadow-md border border-[#F4DF9F]/60">
                    {config.engravingText}
                  </div>
                )}
              </div>

              {/* Dimensions Badge Bottom */}
              <div className={`mt-2 px-3.5 py-1 rounded-full text-[11px] font-medium shadow-sm ${wall.badgeClass}`}>
                Live Scale: {config.sizeLabel} • {config.thickness} • {config.uvFinish}
              </div>
            </div>

            {/* Quick Photo Upload + Sample Presets Bar */}
            <div className="bg-white rounded-2xl p-4 border border-[#E2D8C8] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141210]">
                  <ImageIcon className="w-4 h-4 text-[#A67C24]" />
                  <span>Artwork Source:</span>
                  <span className="text-[#6B5E50] font-normal truncate max-w-[180px]">{config.imageName}</span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141210] text-[#E8D5A7] text-xs font-semibold hover:bg-[#2A241E] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Your Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setConfig((prev) => ({
                        ...prev,
                        imageUrl: STUDIO_PRESET_PHOTOS[0].url,
                        imageName: STUDIO_PRESET_PHOTOS[0].label,
                      }))
                    }
                    className="p-2 rounded-full border border-[#DFD5C5] text-[#5C5349] hover:text-[#141210] cursor-pointer"
                    title="Reset to default sample"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[11px] text-[#7D6E5D] whitespace-nowrap mr-1">Try Sample Art:</span>
                {STUDIO_PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      setConfig((prev) => ({
                        ...prev,
                        imageUrl: preset.url,
                        imageName: preset.label,
                      }))
                    }
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs whitespace-nowrap transition-all cursor-pointer ${
                      config.imageUrl === preset.url
                        ? 'border-[#A67C24] bg-[#FAF7F2] font-semibold text-[#141210]'
                        : 'border-[#E6DDD0] bg-white text-[#5C5349] hover:border-[#C89B3C]'
                    }`}
                  >
                    <img src={preset.url} alt={preset.label} className="w-6 h-6 rounded-md object-cover" />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Customizer Spec Controls */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#DFD5C5] shadow-sm space-y-5">
            {/* Step 1: Frame Style */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2.5">
                1. Frame Architecture
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FRAME_STYLES.map((style) => {
                  const active = config.style === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, style: style.id }))}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#141210] text-white border-[#141210] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#181512] border-[#E6DDD0] hover:border-[#C89B3C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                        <span>{style.name}</span>
                      </div>
                      <p className={`text-[10px] mt-0.5 leading-snug ${active ? 'text-[#CFC6B8]' : 'text-[#6B5E50]'}`}>
                        {style.desc}
                      </p>
                      <div className={`text-[11px] font-semibold mt-1 ${active ? 'text-[#E8D5A7]' : 'text-[#A67C24]'}`}>
                        {style.surcharge === 0 ? 'Included' : `+${formatINR(style.surcharge)}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Dimensions & Orientation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  2. Panel Size
                </label>
                <select
                  value={config.sizeLabel}
                  onChange={(e) => setConfig((prev) => ({ ...prev, sizeLabel: e.target.value }))}
                  className="w-full bg-[#FAF7F2] border border-[#DFD5C5] rounded-xl px-3 py-2.5 text-sm text-[#141210] font-medium focus:outline-none focus:border-[#C89B3C]"
                >
                  {Object.entries(STUDIO_SIZE_PRICING).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.dimensions} — {formatINR(val.basePrice)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  3. Orientation
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['portrait', 'landscape', 'square'] as const).map((orient) => (
                    <button
                      key={orient}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, orientation: orient }))}
                      className={`py-2.5 rounded-xl text-xs font-medium capitalize border transition-all cursor-pointer ${
                        config.orientation === orient
                          ? 'bg-[#141210] text-white border-[#141210]'
                          : 'bg-[#FAF7F2] text-[#4A4138] border-[#DFD5C5]'
                      }`}
                    >
                      {orient}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Acrylic Thickness & UV Finish */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  4. Cast Acrylic Grade
                </label>
                <div className="space-y-1.5">
                  {(['5mm Cast', '8mm Gallery', '12mm Diamond Edge'] as const).map((thick) => (
                    <button
                      key={thick}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, thickness: thick }))}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs border transition-all cursor-pointer ${
                        config.thickness === thick
                          ? 'bg-[#EFE7DA] border-[#A67C24] text-[#141210] font-semibold'
                          : 'bg-white border-[#E6DDD0] text-[#4A4138]'
                      }`}
                    >
                      <span>{thick}</span>
                      <span className="text-[#A67C24]">
                        {STUDIO_THICKNESS_SURCHARGE[thick] === 0
                          ? 'Base'
                          : `+${formatINR(STUDIO_THICKNESS_SURCHARGE[thick])}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  5. UV Print Texture
                </label>
                <div className="space-y-1.5">
                  {(['Crystal High-Gloss', '3D Tactile Emboss', 'Satin Anti-Glare'] as const).map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, uvFinish: fin }))}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs border transition-all cursor-pointer ${
                        config.uvFinish === fin
                          ? 'bg-[#EFE7DA] border-[#A67C24] text-[#141210] font-semibold'
                          : 'bg-white border-[#E6DDD0] text-[#4A4138]'
                      }`}
                    >
                      <span>{fin}</span>
                      <span className="text-[#A67C24]">
                        {STUDIO_FINISH_SURCHARGE[fin] === 0
                          ? 'Base'
                          : `+${formatINR(STUDIO_FINISH_SURCHARGE[fin])}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Standoff Hardware */}
            {showStandoffs && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  6. Corner Standoff Stud Finish
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      'Brushed Gold Standoffs',
                      'Polished Chrome Standoffs',
                      'Matte Black Standoffs',
                    ] as const
                  ).map((hw) => (
                    <button
                      key={hw}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, hardware: hw }))}
                      className={`px-2.5 py-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                        config.hardware === hw
                          ? 'bg-[#141210] text-[#E8D5A7] border-[#141210]'
                          : 'bg-[#FAF7F2] text-[#4A4138] border-[#DFD5C5]'
                      }`}
                    >
                      {hw.replace(' Standoffs', '')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Brass Nameplate */}
            <div>
              <label
                htmlFor="engraving-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5"
              >
                Complimentary Brass Plaque / Blessing (Optional)
              </label>
              <input
                id="engraving-input"
                type="text"
                maxLength={42}
                value={config.engravingText}
                onChange={(e) => setConfig((prev) => ({ ...prev, engravingText: e.target.value }))}
                placeholder="e.g., SHARMA RESIDENCE • EST. 2026"
                className="w-full bg-[#FAF7F2] border border-[#DFD5C5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#141210] focus:outline-none focus:border-[#C89B3C]"
              />
            </div>

            {/* Price & Add CTA + WhatsApp */}
            <div className="pt-4 border-t border-[#E6DDD0] space-y-3">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-xs text-[#7D6E5D]">Custom Studio Estimate</span>
                  <div className="text-3xl font-bold text-[#141210]">{formatINR(totalPrice)}</div>
                </div>
                <div className="text-right text-[11px] text-[#5C5349]">
                  <div>Includes mounting hardware</div>
                  <div className="text-[#A67C24] font-semibold">Ships in 3–4 business days</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddCustomFrame}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] font-semibold text-sm shadow-lg transition-all cursor-pointer"
              >
                {addedToast ? (
                  <>
                    <Check className="w-4 h-4 text-[#E8D5A7]" />
                    <span>Custom Design Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E8D5A7]" />
                    <span>Add Custom Design to Bag — {formatINR(totalPrice)}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
