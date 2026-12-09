import React, { useState } from 'react';
import { X, CheckCircle2, CreditCard, Smartphone, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types';
import { formatINR, generateOrderId } from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  couponApplied: boolean;
  onClose: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackOrder: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  couponApplied,
  onClose,
  onPlaceOrder,
  onTrackOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal - discount >= 2999 ? 0 : 249;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: OrderRecord = {
      orderId: generateOrderId(),
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName,
      phone,
      email,
      address,
      city,
      pincode,
      paymentMethod,
      items,
      subtotal,
      discount,
      shipping,
      total,
      statusStage: 1, // Immediately enters UV Printing stage for studio demo
    };
    setConfirmedOrder(order);
    onPlaceOrder(order);
  };

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={handleCloseModal}
    >
      <div
        className="bg-[#FAF7F2] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#DFD5C5] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#141210] text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#E8D5A7]">Majin Studio Checkout</span>
            <h3 className="font-display text-2xl font-semibold">
              {confirmedOrder ? 'Order Confirmed' : 'Shipping & Payment'}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#EFE7DA] text-[#A67C24] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h4 className="font-display text-3xl font-semibold text-[#141210]">
                Thank you, {confirmedOrder.customerName}!
              </h4>
              <p className="text-sm text-[#5C5349] mt-1">
                Your Majin Studio order has been scheduled for UV acrylic production.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#E6DDD0] max-w-md mx-auto text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#7D6E5D]">Order ID</span>
                <span className="font-bold text-[#141210]">{confirmedOrder.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D6E5D]">Amount Paid ({confirmedOrder.paymentMethod})</span>
                <span className="font-bold text-[#A67C24]">{formatINR(confirmedOrder.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D6E5D]">Delivering To</span>
                <span className="font-medium text-[#141210] text-right">
                  {confirmedOrder.city} — {confirmedOrder.pincode}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.orderId;
                  handleCloseModal();
                  onTrackOrder(id);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141210] text-[#E8D5A7] text-sm font-semibold cursor-pointer"
              >
                <span>Track Live Production</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-6 py-3 rounded-full border border-[#DFD5C5] bg-white text-sm font-medium text-[#141210] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">Email for Invoice &amp; Proof *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">Street Address / Flat &amp; Landmark *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat 402, Jubilee Hills Road No. 12"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Hyderabad"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4138] mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="500033"
                  className="w-full bg-white border border-[#DFD5C5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
            </div>

            {/* Payment Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C5349] mb-2">
                Select Payment Method
              </label>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'UPI' as const, label: 'UPI / GPay / PhonePe', icon: Smartphone },
                  { id: 'Card' as const, label: 'Credit / Debit Card', icon: CreditCard },
                  { id: 'COD' as const, label: 'Cash on Delivery', icon: Truck },
                ].map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 text-xs font-semibold cursor-pointer transition-all ${
                        active
                          ? 'bg-[#141210] text-[#E8D5A7] border-[#141210]'
                          : 'bg-white text-[#141210] border-[#DFD5C5]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{method.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="bg-white rounded-2xl p-4 border border-[#E6DDD0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#7D6E5D]">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} Frame(s) • Insured Wooden Crate
                </div>
                <div className="text-2xl font-bold text-[#141210]">{formatINR(total)}</div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#D8AD4E] text-[#141210] font-semibold text-sm shadow-md cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Place Studio Order</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
