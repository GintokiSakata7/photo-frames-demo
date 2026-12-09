import React, { useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Check,
  ShoppingBag,
  RotateCcw,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Sliders,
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

export interface StudioPresetTrigger {
  imageUrl: string;
  imageName: string;
  style?: CustomFrameConfig['style'];
  timestamp: number;
}

interface CustomFrameStudioProps {
  onAddCustomToCart: (item: CartItem) => void;
  presetTrigger?: StudioPresetTrigger | null;
}

type StudioTab = 'photo' | 'style' | 'size' | 'finish';

const WALL_THEMES: Record<
  CustomFrameConfig['wallTheme'],
  { label: string; shortLabel: string; bgClass: string; badgeClass: string }
> = {
  'ivory-plaster': {
    label: 'Ivory Living Room',
    shortLabel: 'Ivory',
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
    shortLabel: 'Teak',
    bgClass: 'bg-gradient-to-br from-[#6B4E35] via-[#543B27] to-[#3E2A1B]',
    badgeClass: 'bg-[#4B3423] text-[#F5EAD8]',
  },
};

const FRAME_STYLES: Array<{
  id: CustomFrameConfig['style'];
  name: string;
  shortDesc: string;
  surcharge: number;
}> = [
  { id: 'standoff', name: 'Frameless Standoff', shortDesc: 'Crystal + 4 bolts', surcharge: 0 },
  { id: 'matte-black', name: 'Matte Black / White', shortDesc: 'Classic mat border', surcharge: 350 },
  { id: 'gold-emboss', name: '3D Gold Foil Border', shortDesc: 'Raised gold border', surcharge: 850 },
  { id: 'ornate-gold', name: 'Sculpted Ornate Gold', shortDesc: 'Carved floral relief', surcharge: 950 },
  { id: 'teak-gallery', name: 'Royal Teak & Brass', shortDesc: 'Solid teak + brass', surcharge: 1200 },
  { id: 'shadow-box', name: 'LED Shadow Box', shortDesc: 'Fairy-light box', surcharge: 1550 },
  { id: 'led-backlit', name: 'LED Sanctum Glow', shortDesc: '3000K backlit halo', surcharge: 2400 },
];

export const CustomFrameStudio: React.FC<CustomFrameStudioProps> = ({
  onAddCustomToCart,
  presetTrigger,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<StudioTab>('style');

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
    engravingText: 'MAJIN STUDIO • BESPOKE',
    ledGlowOn: true,
  });

  const [addedToast, setAddedToast] = useState(false);
  const [lastTriggerTs, setLastTriggerTs] = useState<number | null>(null);

  if (presetTrigger && presetTrigger.timestamp !== lastTriggerTs) {
    setLastTriggerTs(presetTrigger.timestamp);
    setConfig((prev) => ({
      ...prev,
      imageUrl: presetTrigger.imageUrl,
      imageName: presetTrigger.imageName,
      style: presetTrigger.style ?? prev.style,
    }));
  }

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
    if (config.orientation === 'landscape') return 'aspect-[4/3] w-full max-w-[240px] sm:max-w-[380px]';
    if (config.orientation === 'square') return 'aspect-square w-full max-w-[200px] sm:max-w-[320px]';
    return 'aspect-[3/4] w-full max-w-[175px] sm:max-w-[280px]';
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
      return 'p-2.5 sm:p-3.5 bg-gradient-to-br from-[#5B3D24] via-[#462D18] to-[#2E1C0E] rounded-md ring-2 ring-[#C89B3C]/60';
    }
    if (config.style === 'matte-black') {
      return 'p-2.5 sm:p-4 bg-[#181615] rounded-sm ring-1 ring-white/15';
    }
    if (config.style === 'ornate-gold') {
      return 'p-2.5 sm:p-4 bg-gradient-to-br from-[#F3DF9E] via-[#C6952E] to-[#7B5611] rounded-md ring-2 ring-[#FFEBB0]';
    }
    if (config.style === 'shadow-box') {
      return 'p-2.5 sm:p-4 bg-[#FBF9F5] rounded-md ring-1 ring-[#D9CEBE]';
    }
    return 'rounded-lg';
  };

  return (
    <section
      id="custom-studio"
      className="scroll-mt-24 py-8 sm:py-16 bg-[#EFE7DA]/65 border-y border-[#E2D8C8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 sm:mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#A67C24] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Majin Frame Designer</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141210] mt-1">
              Design Your Custom Frame
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C5349] max-w-md">
            Tap any option below to see your frame update live on the wall.
          </p>
        </div>

        {/* Main Studio Grid */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          {/* LEFT: Live Frame Preview — Always first in view */}
          <div id="custom-frame-preview" className="scroll-mt-24 lg:col-span-6 min-w-0 w-full space-y-3">
            {/* Compact Wall Selector */}
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
              {(Object.keys(WALL_THEMES) as CustomFrameConfig['wallTheme'][]).map((themeKey) => (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, wallTheme: themeKey }))}
                  className={`px-2 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-medium text-center transition-all cursor-pointer border truncate ${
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

            {/* Wall Mockup Window */}
            <div
              className={`relative rounded-2xl sm:rounded-3xl ${wall.bgClass} px-4 py-5 sm:p-8 min-h-[270px] sm:min-h-[430px] flex flex-col items-center justify-center border border-[#D8CCB8] shadow-inner overflow-hidden transition-colors duration-500`}
            >
              <div className="relative z-10 flex flex-col items-center justify-center w-full">
                <div
                  className={`relative mx-auto ${getAspectClass()} transition-all duration-500 ${
                    showLedGlow
                      ? 'shadow-[0_0_36px_10px_rgba(255,198,92,0.65),0_18px_32px_-10px_rgba(0,0,0,0.55)]'
                      : 'shadow-[0_20px_34px_-10px_rgba(0,0,0,0.45)]'
                  } ${getOuterFrameClasses()}`}
                >
                  <div
                    className={`relative w-full h-full overflow-hidden acrylic-sheen ${
                      config.style === 'gold-emboss'
                        ? 'p-1.5 sm:p-2 bg-gradient-to-br from-[#E8D5A7] via-[#C89B3C] to-[#8C6518] rounded-lg'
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

                      {config.style === 'shadow-box' && config.ledGlowOn && (
                        <div className="absolute inset-0 pointer-events-none">
                          <span className="absolute top-3 left-4 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute top-4 right-5 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute bottom-4 left-5 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                          <span className="absolute bottom-3 right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-200 shadow-[0_0_10px_4px_rgba(253,224,71,0.9)]" />
                        </div>
                      )}

                      {(config.style === 'gold-emboss' || config.style === 'ornate-gold') && (
                        <div className="absolute inset-1.5 sm:inset-2 border border-[#F7E6B7]/80 rounded-[2px] pointer-events-none" />
                      )}

                      <div className="absolute inset-0 ring-1 ring-inset ring-white/35 pointer-events-none rounded-[4px]" />

                      {showStandoffs && (
                        <>
                          <span className={`absolute top-2 left-2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`} />
                          <span className={`absolute top-2 right-2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`} />
                          <span className={`absolute bottom-2 left-2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`} />
                          <span className={`absolute bottom-2 right-2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full border shadow-md ${getStandoffColorClass()}`} />
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {config.engravingText.trim() && (
                  <div className="mt-3 max-w-full px-3 py-0.5 rounded-sm bg-gradient-to-r from-[#8E6A1E] via-[#D8B45B] to-[#8E6A1E] text-[#1A1308] text-[9px] font-bold tracking-[0.16em] uppercase shadow border border-[#F4DF9F]/60 text-center truncate">
                    {config.engravingText}
                  </div>
                )}

                <div
                  className={`mt-2 max-w-full px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-medium shadow-sm text-center truncate ${wall.badgeClass}`}
                >
                  {styleLabel} • {config.sizeLabel} • {config.thickness}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Organized 4-Tab Studio Editor (Keeps Page Short & Frame Always Close!) */}
          <div className="lg:col-span-6 min-w-0 w-full bg-white rounded-2xl sm:rounded-3xl border border-[#DFD5C5] shadow-sm overflow-hidden flex flex-col justify-between">
            {/* Segmented Step Tabs */}
            <div className="grid grid-cols-4 border-b border-[#E6DDD0] bg-[#FAF7F2]">
              {[
                { id: 'photo' as const, label: 'Photo', icon: ImageIcon },
                { id: 'style' as const, label: 'Style', icon: Layers },
                { id: 'size' as const, label: 'Size', icon: Maximize2 },
                { id: 'finish' as const, label: 'Finish', icon: Sliders },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2.5 sm:py-3.5 px-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer border-b-2 ${
                      active
                        ? 'border-[#141210] bg-white text-[#141210]'
                        : 'border-transparent text-[#6B5E50] hover:text-[#141210]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#A67C24]' : ''}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content — Fixed compact height, zero long vertical sprawl */}
            <div className="p-4 sm:p-6 space-y-4 min-h-[250px] sm:min-h-[300px]">
              {/* TAB 1: PHOTO UPLOAD & SAMPLES */}
              {activeTab === 'photo' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-[#141210] truncate">
                      Selected: <span className="text-[#A67C24] font-normal">{config.imageName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          imageUrl: STUDIO_PRESET_PHOTOS[0].url,
                          imageName: STUDIO_PRESET_PHOTOS[0].label,
                        }))
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-[#5C5349] hover:text-[#141210] cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>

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
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl border-2 border-dashed border-[#C89B3C] bg-[#FAF7F2] hover:bg-[#EFE7DA] text-[#141210] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#A67C24]" />
                    <span>Upload Your Photo from Phone / PC</span>
                  </button>

                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B5E50] mb-2">
                      Or Preview Studio Artworks
                    </div>
                    <div className="grid grid-cols-5 gap-2">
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
                            className={`flex flex-col items-center p-1 rounded-xl border transition-all cursor-pointer ${
                              active
                                ? 'border-[#141210] bg-[#FAF7F2] ring-1 ring-[#141210]'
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
              )}

              {/* TAB 2: FRAME ARCHITECTURE & PLAQUE */}
              {activeTab === 'style' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {FRAME_STYLES.map((style) => {
                      const active = config.style === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, style: style.id }))}
                          className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#141210] text-white border-[#141210] shadow-xs'
                              : 'bg-[#FAF7F2] text-[#181512] border-[#E6DDD0] hover:border-[#C89B3C]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] sm:text-xs font-semibold truncate">{style.name}</div>
                            <div className={`text-[10px] truncate ${active ? 'text-[#CFC6B8]' : 'text-[#6B5E50]'}`}>
                              {style.shortDesc}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-bold shrink-0 ${
                              active ? 'text-[#E8D5A7]' : 'text-[#A67C24]'
                            }`}
                          >
                            {style.surcharge === 0 ? 'Base' : `+₹${style.surcharge}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="engraving-input"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-1"
                    >
                      Brass Plaque Text (Optional)
                    </label>
                    <input
                      id="engraving-input"
                      type="text"
                      maxLength={42}
                      value={config.engravingText}
                      onChange={(e) => setConfig((prev) => ({ ...prev, engravingText: e.target.value }))}
                      placeholder="e.g., SHARMA RESIDENCE • EST. 2026"
                      className="w-full bg-[#FAF7F2] border border-[#DFD5C5] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#141210] focus:outline-none focus:border-[#C89B3C]"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: SIZE & ORIENTATION */}
              {activeTab === 'size' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                      Select Frame Dimensions
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {Object.entries(STUDIO_SIZE_PRICING).map(([key, val]) => {
                        const active = config.sizeLabel === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setConfig((prev) => ({ ...prev, sizeLabel: key }))}
                            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#141210] text-white border-[#141210]'
                                : 'bg-[#FAF7F2] text-[#141210] border-[#DFD5C5] hover:border-[#C89B3C]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{val.dimensions}</div>
                            <div className={`text-[11px] font-bold mt-0.5 ${active ? 'text-[#E8D5A7]' : 'text-[#A67C24]'}`}>
                              {formatINR(val.basePrice)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                      Orientation
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['portrait', 'landscape', 'square'] as const).map((orient) => (
                        <button
                          key={orient}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, orientation: orient }))}
                          className={`py-2.5 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                            config.orientation === orient
                              ? 'bg-[#141210] text-[#E8D5A7] border-[#141210]'
                              : 'bg-[#FAF7F2] text-[#4A4138] border-[#DFD5C5]'
                          }`}
                        >
                          {orient}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: ACRYLIC GRADE, UV TEXTURE & HARDWARE */}
              {activeTab === 'finish' && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
                        Cast Acrylic Grade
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
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
                        UV Print Finish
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

                  {showStandoffs && (
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C5349] mb-1.5">
                        Corner Standoff Bolts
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
                </div>
              )}
            </div>

            {/* Bottom Summary Bar + Primary CTA */}
            <div className="p-4 sm:px-6 sm:py-5 bg-[#FAF7F2] border-t border-[#E6DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-baseline justify-between sm:block">
                <span className="text-xs text-[#7D6E5D] block">Studio Estimate</span>
                <span className="text-2xl font-bold text-[#141210]">{formatINR(totalPrice)}</span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomFrame}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
              >
                {addedToast ? (
                  <>
                    <Check className="w-4 h-4 text-[#E8D5A7]" />
                    <span>Added to Studio Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E8D5A7]" />
                    <span>Add Custom Frame — {formatINR(totalPrice)}</span>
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
