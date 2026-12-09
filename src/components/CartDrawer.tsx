import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import type { CartItem } from '../types';
import { formatINR } from '../utils/format';
import { buildCartWhatsAppUrl } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  couponApplied: boolean;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  couponApplied,
  onApplyCoupon,
  onRemoveCoupon,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const freeShippingThreshold = 2999;
  const shipping = subtotal === 0 || subtotal - discount >= freeShippingThreshold ? 0 : 249;
  const total = Math.max(0, subtotal - discount + shipping);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - (subtotal - discount));

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyCoupon(couponInput.trim());
    if (ok) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try MAJIN10 for 10% off.');
    }
  };

  const whatsappOrderUrl = buildCartWhatsAppUrl({
    items,
    subtotal,
    discount,
    shipping,
    total,
    couponApplied,
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col border-l border-[#DFD5C5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E6DDD0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#A67C24]" />
            <h2 className="font-display text-2xl font-semibold text-[#141210]">Your Studio Bag</h2>
            <span className="px-2 py-0.5 rounded-full bg-[#EFE7DA] text-xs font-semibold text-[#141210]">
              {items.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EFE7DA] text-[#5C5349] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-2.5 bg-[#141210] text-[#FAF7F2] text-xs">
            {remainingForFreeShipping === 0 ? (
              <span className="text-[#E8D5A7] font-medium">
                ✓ Unlocked: Free Insured Wooden-Crate Shipping across India
              </span>
            ) : (
              <span>
                Add <strong className="text-[#E8D5A7]">{formatINR(remainingForFreeShipping)}</strong> more for Free
                Wooden-Crate Shipping
              </span>
            )}
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#EFE7DA] mx-auto flex items-center justify-center text-[#A67C24]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#141210]">Your bag is empty</h3>
              <p className="text-sm text-[#6B5E50] max-w-xs mx-auto">
                Explore our 3D embossed devotional frames, shadow boxes, family trees, or upload your own photo.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#141210] text-[#FAF7F2] text-xs font-semibold cursor-pointer"
              >
                Browse Frames
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartItemId}
                className="bg-white rounded-2xl p-3.5 border border-[#E6DDD0] flex gap-3.5 shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 rounded-xl object-cover bg-[#EFE7DA] shrink-0 border border-[#E6DDD0]"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#141210] leading-snug truncate">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartItemId)}
                        className="text-[#8C7E6E] hover:text-red-600 p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-1">
                      {item.isCustom && (
                        <span className="px-1.5 py-0.5 rounded bg-[#141210] text-[#E8D5A7] text-[10px] font-semibold">
                          Custom Upload
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded bg-[#FAF7F2] border border-[#E6DDD0] text-[10px] text-[#5C5349]">
                        {item.size}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#FAF7F2] border border-[#E6DDD0] text-[10px] text-[#5C5349]">
                        {item.thickness}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#7D6E5D] mt-1 truncate">{item.hardware}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-[#F1EAE0]">
                    <div className="inline-flex items-center border border-[#DFD5C5] rounded-full px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, -1)}
                        className="p-1 text-[#4A4138] hover:text-[#141210] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, 1)}
                        className="p-1 text-[#4A4138] hover:text-[#141210] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#141210]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E6DDD0] space-y-3.5">
            {/* Coupon Box */}
            {couponApplied ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#EFE7DA] border border-[#C89B3C]/50 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#141210]">
                  <Tag className="w-3.5 h-3.5 text-[#A67C24]" />
                  MAJIN10 applied (10% OFF)
                </span>
                <button
                  type="button"
                  onClick={onRemoveCoupon}
                  className="text-[#7D6E5D] hover:text-[#141210] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Promo code (try MAJIN10)"
                    className="flex-1 bg-[#FAF7F2] border border-[#DFD5C5] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#C89B3C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#EFE7DA] hover:bg-[#E5DAC7] text-xs font-semibold text-[#141210] cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {couponError && <p className="text-[11px] text-red-600 mt-1">{couponError}</p>}
              </div>
            )}

            <div className="space-y-1.5 text-xs text-[#5C5349]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#141210]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#A67C24] font-medium">
                  <span>Studio Discount (10%)</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Wooden-Crate Shipping</span>
                <span className="font-medium text-[#141210]">
                  {shipping === 0 ? 'FREE' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#141210] pt-2 border-t border-[#F1EAE0]">
                <span>Total (incl. GST)</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] font-semibold text-sm shadow-lg transition-all cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#E8D5A7]" />
              </button>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white hover:bg-[#199E4E]/8 border border-[#199E4E]/45 text-[#12793B] font-semibold text-xs sm:text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Or Order via WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D6E5D]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A67C24]" />
              <span>100% Breakage-Free Transit Guarantee</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
