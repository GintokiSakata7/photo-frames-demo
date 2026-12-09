import React, { useState } from 'react';
import {
  X,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
  Star,
  Minus,
  Plus,
  MessageCircle,
} from 'lucide-react';
import type { Product, CartItem } from '../types';
import { formatINR } from '../utils/format';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [thicknessIdx, setThicknessIdx] = useState(0);
  const [hardwareIdx, setHardwareIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const selectedSize = product.sizes[sizeIdx] ?? product.sizes[0];
  const selectedThickness = product.thicknessOptions[thicknessIdx] ?? product.thicknessOptions[0];
  const selectedHardware = product.hardwareOptions[hardwareIdx] ?? product.hardwareOptions[0];

  const thicknessSurcharge = thicknessIdx === 1 ? 450 : thicknessIdx === 2 ? 1200 : 0;
  const unitPrice = selectedSize.price + thicknessSurcharge;

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartItemId: `${product.id}-${selectedSize.label}-${selectedThickness}-${selectedHardware}`,
      productId: product.id,
      name: product.name,
      subtitle: `${selectedSize.dimensions} • ${product.finish}`,
      image: product.image,
      unitPrice,
      quantity,
      size: `${selectedSize.label} (${selectedSize.dimensions})`,
      thickness: selectedThickness,
      hardware: selectedHardware,
      finish: product.finish,
    };
    onAddToCart(cartItem);
    onClose();
  };

  const whatsappUrl = buildProductWhatsAppUrl({
    name: product.name,
    size: `${selectedSize.label} (${selectedSize.dimensions})`,
    thickness: selectedThickness,
    hardware: selectedHardware,
    price: unitPrice,
    quantity,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7F2] rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-[#DFD5C5] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-12">
          {/* Left Visual Showcase */}
          <div className="md:col-span-6 bg-[#1C1814] p-4 sm:p-8 flex flex-col justify-between relative">
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <span className="px-3 py-1 rounded-full bg-white/10 text-[#E8D5A7] text-xs font-medium border border-[#C89B3C]/40">
                {product.category}
              </span>
            </div>

            <div className="flex items-center justify-center py-2 sm:py-4">
              <div
                className={`relative rounded-xl overflow-hidden max-h-[240px] sm:max-h-[420px] border border-white/20 acrylic-sheen transition-all duration-500 ${
                  product.isBacklitCapable ? 'led-glow' : 'shadow-2xl'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full max-h-[230px] sm:max-h-[400px] object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs text-[#CFC6B8]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E8D5A7] shrink-0" />
                <span>25-Year UV Color Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E8D5A7] shrink-0" />
                <span>Insured Safe Crate Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Configuration Panel */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#7D6E5D]">
                    <span className="inline-flex items-center gap-1 text-[#181512] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]" />
                      {product.rating.toFixed(1)}
                    </span>
                    <span>• {product.reviewCount} verified studio reviews</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141210] mt-1">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5E50] mt-0.5">{product.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-[#EFE7DA] text-[#5C5349] cursor-pointer"
                  aria-label="Close product modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[#4A4138] leading-relaxed">{product.description}</p>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  <span>1. Select Frame Dimensions</span>
                  <span className="text-[#A67C24]">{selectedSize.dimensions}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {product.sizes.map((size, idx) => (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSizeIdx(idx)}
                      className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        sizeIdx === idx
                          ? 'bg-[#141210] text-white border-[#141210] shadow-sm'
                          : 'bg-white text-[#181512] border-[#DFD5C5] hover:border-[#C89B3C]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{size.label}</span>
                        <span className={sizeIdx === idx ? 'text-[#E8D5A7]' : 'text-[#A67C24]'}>
                          {formatINR(size.price)}
                        </span>
                      </div>
                      <div className={`text-[11px] mt-0.5 ${sizeIdx === idx ? 'text-[#CFC6B8]' : 'text-[#7D6E5D]'}`}>
                        {size.dimensions}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Thickness / Variant */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  2. Material / Frame Variant
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.thicknessOptions.map((thick, idx) => (
                    <button
                      key={thick}
                      type="button"
                      onClick={() => setThicknessIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        thicknessIdx === idx
                          ? 'bg-[#EFE7DA] border-[#A67C24] text-[#141210] font-semibold'
                          : 'bg-white border-[#DFD5C5] text-[#4A4138] hover:border-[#C89B3C]'
                      }`}
                    >
                      {thick}
                      {idx === 1 ? ' (+₹450)' : idx === 2 ? ' (+₹1,200)' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                  3. Mounting &amp; Gift Finish
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.hardwareOptions.map((hw, idx) => (
                    <button
                      key={hw}
                      type="button"
                      onClick={() => setHardwareIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        hardwareIdx === idx
                          ? 'bg-[#EFE7DA] border-[#A67C24] text-[#141210] font-semibold'
                          : 'bg-white border-[#DFD5C5] text-[#4A4138] hover:border-[#C89B3C]'
                      }`}
                    >
                      {hw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-1.5 bg-white rounded-xl p-3.5 border border-[#E6DDD0]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#4A4138]">
                    <Check className="w-3.5 h-3.5 text-[#A67C24] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Price & Add to Cart + WhatsApp */}
            <div className="pt-5 mt-5 border-t border-[#E6DDD0] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#7D6E5D]">Configured Price (incl. GST)</div>
                  <div className="text-2xl font-bold text-[#141210]">{formatINR(unitPrice * quantity)}</div>
                </div>

                <div className="inline-flex items-center border border-[#DFD5C5] bg-white rounded-full px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 text-[#4A4138] hover:text-[#141210] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1 text-[#4A4138] hover:text-[#141210] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] text-sm font-semibold shadow-md cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#E8D5A7]" />
                  <span>Add to Bag</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#199E4E]/8 border border-[#199E4E]/45 text-[#12793B] text-sm font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
