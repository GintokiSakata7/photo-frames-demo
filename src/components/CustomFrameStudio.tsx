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
  { label: string; shortLabel: string; bgClass: string; badgeClass: string }
> = {
  'ivory-plaster': {
    label: 'Ivory Living Room',
    shortLabel: 'Ivory Wall',
    bgClass: 'bg-gradient-to-br from-[#F3EFE8] via-[#EAE2D6] to-[#DFD5C5]',
    badgeClass: 'bg-[#FAF7F2] text-[#181512]',
  },
  'mandir-sandstone': {
    label: 'Mandir Sandstone',
    shortLabel: 'Sandstone',
    bgClass: 'bg-gradient-to-br from-[#E7D8C3] via-[#D8C2A3] to-[#C6AB84]',
    badgeClass: 'bg-[#FAF0E0] text-[#3A2810]',
  },
  'obsidian-slate': {
    label: 'Charcoal Gallery',
    shortLabel: 'Charcoal',
    bgClass: 'bg-gradient-to-br from-[#2A2622] via-[#1C1916] to-[#12100E]',
    badgeClass: 'bg-[#26211C] text-[#E8D5A7]',
  },
  'warm-oak': {
    label: 'Teak Wood Wall',
    shortLabel: 'Teak Wood',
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
    name: 'Frameless Standoff',
    desc: 'Crystal edges + 4 corner bolts',
    surcharge: 0,
  },
  {
    id: 'matte-black',
    name: 'Matte Black / White',
    desc: 'Crisp studio border + gallery mat',
    surcharge: 350,
  },
  {
    id: 'gold-emboss',
    name: '3D Gold Foil Border',
    desc: 'Raised UV gold border + acrylic',
    surcharge: 850,
  },
  {
    id: 'ornate-gold',
    name: 'Sculpted Ornate Gold',
    desc: 'Carved metallic floral surround',
    surcharge: 950,
  },
  {
    id: 'teak-gallery',
    name: 'Royal Teak & Brass',
    desc: 'Solid teakwood + inner brass',
    surcharge: 1200,
  },
  {
    id: 'shadow-box',
    name: 'LED Shadow Box',
    desc: 'Deep keepsake box + fairy lights',
    surcharge: 1550,
  },
  {
    id: 'led-backlit',
    name: 'LED Sanctum Glow',
    desc: 'Warm 3000K backlit diffuser',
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
    if (config.orientation === 'landscape') return 'aspect-[4/3] w-full max-w-[300px] sm:max-w-[420px]';
    if (config.orientation === 'square') return 'aspect-square w-full max-w-[260px] sm:max-w-[340px]';
    return 'aspect-[3/4] w-full max-w-[230px] sm:max-w-[310px]';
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
      return 'p-3 sm:p-3.5 bg-gradient-to-br from-[#5B3D24] via-[#462D18] to-[#2E1C0E] rounded-md ring-2 ring-[#C89B3C]/60';
    }
    if (config.style === 'matte-black') {
      return 'p-3 sm:p-4 bg-[#181615] rounded-sm ring-1 ring-white/15';
    }
    if (config.style === 'ornate-gold') {
      return 'p-3 sm:p-4 bg-gradient-to-br from-[#F3DF9E] via-[#C6952E] to-[#7B5611] rounded-md ring-2 ring-[#FFEBB0]';
    }
    if (config.style === 'shadow-box') {
      return 'p-3 sm:p-4 bg-[#FBF9F5] rounded-md ring-1 ring-[#D9CEBE]';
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
          {/* LEFT: Live Interactive Room Mockup — min-w-0 prevents horizontal expansion on mobile */}
          <div className="lg:col-span-7 min-w-0 w-full space-y-3.5 sm:space-y-4">
            {/* Wall Theme Switcher — Structured 4-col grid on mobile, inline on sm+ */}
            <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2">
              {(Object.keys(WALL_THEMES) as CustomFrameConfig['wallTheme'][]).map((themeKey) => (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, wallTheme: themeKey }))}
                  className={`px-2 py-2 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-full text-[10px] sm:text-xs font-medium text-center transition-all cursor-pointer border truncate ${
                    config.wallTheme === themeKey
                      ? 'bg-[#141210] text-[#E8D5A7] border-[#141210] font-semibold'
                      : 'bg-white text-[#4A4138] border-[#DFD5C5] hover:border-[#C89B3C]'
                  }`}
                >
                  <span className="sm:hidden">{WALL_THEMES[themeKey].shortLabel}</span>
                  <span className="hidden sm:inline">{WALL_THEMES[themeKey].label}</span>
                </button>
              ))}
            </div>

            {/* Centered Mockup Wall */}
            <div
              className={`relative rounded-2xl sm:rounded-3xl ${wall.bgClass} px-4 py-6 sm:p-10 min-h-[340px] sm:min-h-[500px] flex flex-col items-center justify-center border border-[#D8CCB8] shadow-inner overflow-hidden transition-colors duration-500`}
            >
              <div className="relative z-10 flex flex-col items-center justify-center w-full">
                <div
                  className={`relative mx-auto ${getAspectClass()} transition-all duration-500 ${
                    showLedGlow
                      ? 'shadow-[0_0_40px_10px_rgba(255,198,92,0.65),0_20px_36px_-10px_rgba(0,0,0,0.55)]'
                      : 'shadow-[0_22px_38px_-10px_rgba(0,0,0,0.45)]'
                  } ${getOuterFrameClasses()}`}
                >
                  {/* Crystal Acrylic Sheet Wrapper */}
                  <div
                    className={`relative w-full h-full overflow-hidden acrylic-sheen ${
                      config.style === 'gold-emboss'
                        ? 'p-2 bg-gradient-to-br from-[#E8D5A7] via-[#C89B3C] to-[#8C6518] rounded-lg'
                        : config.style === 'matte-black' || config.style === 'shadow-box'
                        ? 'p-1.5 sm:p-2 bg-white rounded-[2px] shadow-inner'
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
                        </div>
                      )}

                      {/* 3D Gold Inner Foil Line */}
                      {(config.style === 'gold-emboss' || config.style === 'ornate-gold') && (
                        <div className="absolute inset-2 border border-[#F7E6B7]/80 rounded-[2px] pointer-events-none" />
                      )}

                      {/* Acrylic Bevel Edge Reflection */}
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/35 pointer-events-none rounded-[4px]" />

                      {/* Four Metallic Corner Standoffs */}
                      {showStandoffs && (
                        <>
                          <span
                            className={`absolute top-2 left-2 sm:top-2.5 sm:left-2.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                          <span
                            className={`absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`}
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Optional Brass Engraving Plaque */}
                {config.engravingText.trim() && (
                  <div className="mt-4 max-w-full px-3.5 py-1 rounded-sm bg-gradient-to-r from-[#8E6A1E] via-[#D8B45B] to-[#8E6A1E] text-[#1A1308] text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase shadow-md border border-[#F4DF9F]/60 text-center truncate">
                    {config.engravingText}
                  </div>
                )}

                {/* Dimensions Badge Centered */}
                <div
                  className={`mt-3 max-w-full px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-medium shadow-sm text-center truncate ${wall.badgeClass}`}
                >
                  {config.sizeLabel} • {config.thickness} • {config.uvFinish}
                </div>
              </div>
            </div>

            {/* Structured Photo Upload + 5-Column Sample Art Picker */}
            <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E2D8C8] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141210] min-w-0">
                  <ImageIcon className="w-4 h-4 text-[#A67C24] shrink-0" />
                  <span className="shrink-0">Artwork:</span>
                  <span className="text-[#6B5E50] font-normal truncate">{config.imageName}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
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
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#141210] text-[#E8D5A7] text-xs font-semibold hover:bg-[#2A241E] transition-colors cursor-pointer"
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

              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-[#7D6E5D]">Or try sample artwork:</div>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {STUDIO_PRESET_PHOTOS.map((preset) => {
                    const active = config.imageUrl === preset.url;
                    return (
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
                        className={`flex flex-col items-center p-1 sm:p-1.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'border-[#A67C24] bg-[#FAF7F2] shadow-xs'
                            : 'border-[#E6DDD0] bg-white hover:border-[#C89B3C]'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-full aspect-square rounded-lg object-cover"
                        />
                        <span className="text-[9px] sm:text-[10px] font-medium text-[#3A322A] mt-1 truncate w-full text-center">
                          {preset.label.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Customizer Spec Controls — min-w-0 ensures exact container fit on mobile */}
          <div className="lg:col-span-5 min-w-0 w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-[#DFD5C5] shadow-sm space-y-5">
            {/* Step 1: Frame Style — Clean 2-col compact grid */}
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                1. Frame Architecture
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FRAME_STYLES.map((style) => {
                  const active = config.style === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, style: style.id }))}
                      className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        active
                          ? 'bg-[#141210] text-white border-[#141210] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#181512] border-[#E6DDD0] hover:border-[#C89B3C]'
                      }`}
                    >
                      <div>
                        <div className="text-[11px] sm:text-xs font-semibold leading-tight">{style.name}</div>
                        <p
                          className={`text-[10px] mt-0.5 leading-snug line-clamp-2 ${
                            active ? 'text-[#CFC6B8]' : 'text-[#6B5E50]'
                          }`}
                        >
                          {style.desc}
                        </p>
                      </div>
                      <div
                        className={`text-[10px] sm:text-[11px] font-semibold mt-1.5 ${
                          active ? 'text-[#E8D5A7]' : 'text-[#A67C24]'
                        }`}
                      >
                        {style.surcharge === 0 ? 'Included' : `+${formatINR(style.surcharge)}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3: Dimensions & Orientation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
                  2. Panel Size
                </label>
                <select
                  value={config.sizeLabel}
                  onChange={(e) => setConfig((prev) => ({ ...prev, sizeLabel: e.target.value }))}
                  className="w-full bg-[#FAF7F2] border border-[#DFD5C5] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#141210] font-medium focus:outline-none focus:border-[#C89B3C]"
                >
                  {Object.entries(STUDIO_SIZE_PRICING).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.dimensions} — {formatINR(val.basePrice)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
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

            {/* Step 4 & 5: Acrylic Thickness & UV Finish */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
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
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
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

            {/* Step 6: Standoff Hardware */}
            {showStandoffs && (
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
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
                      className={`px-2 py-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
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
                className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5"
              >
                Complimentary Brass Plaque (Optional)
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

            {/* Price & Add CTA */}
            <div className="pt-4 border-t border-[#E6DDD0] space-y-3">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <span className="text-xs text-[#7D6E5D]">Custom Studio Estimate</span>
                  <div className="text-2xl sm:text-3xl font-bold text-[#141210]">{formatINR(totalPrice)}</div>
                </div>
                <div className="text-right text-[11px] text-[#5C5349]">
                  <div>Includes hardware</div>
                  <div className="text-[#A67C24] font-semibold">Ships in 3–4 days</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddCustomFrame}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] font-semibold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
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
