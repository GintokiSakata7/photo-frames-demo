import React, { useState } from 'react';
import { X, PackageSearch, CheckCircle2, Sparkles, Printer, Wrench, Truck } from 'lucide-react';
import type { OrderRecord } from '../types';
import { formatINR } from '../utils/format';

interface TrackOrderModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  initialOrderId?: string;
  onClose: () => void;
}

const PRODUCTION_STAGES = [
  { label: 'Artwork & Resolution Check', icon: Sparkles },
  { label: 'Flatbed UV & 3D Relief Printing', icon: Printer },
  { label: 'Curing, Kraft Seal & Standoff Fit', icon: Wrench },
  { label: 'Wooden Crate Dispatched', icon: Truck },
];

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  isOpen,
  orders,
  initialOrderId,
  onClose,
}) => {
  const [lookupId, setLookupId] = useState(initialOrderId ?? '');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(initialOrderId ?? null);

  if (!isOpen) return null;

  const activeOrder =
    orders.find((o) => o.orderId.toLowerCase() === (selectedOrderId ?? lookupId).trim().toLowerCase()) ??
    orders[0] ??
    null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7F2] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#DFD5C5] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#141210] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <PackageSearch className="w-5 h-5 text-[#E8D5A7]" />
            <h3 className="font-display text-2xl font-semibold">Track Majin Studio Order</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Search Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={lookupId}
              onChange={(e) => {
                setLookupId(e.target.value);
                setSelectedOrderId(e.target.value);
              }}
              placeholder="Enter Order ID (e.g., MJN-482910)"
              className="flex-1 bg-white border border-[#DFD5C5] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C89B3C]"
            />
          </div>

          {/* Recent Orders Pills */}
          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#7D6E5D]">Your recent orders:</span>
              {orders.map((ord) => (
                <button
                  key={ord.orderId}
                  type="button"
                  onClick={() => {
                    setLookupId(ord.orderId);
                    setSelectedOrderId(ord.orderId);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                    activeOrder?.orderId === ord.orderId
                      ? 'bg-[#141210] text-[#E8D5A7] border-[#141210]'
                      : 'bg-white text-[#141210] border-[#DFD5C5]'
                  }`}
                >
                  {ord.orderId}
                </button>
              ))}
            </div>
          )}

          {activeOrder ? (
            <div className="bg-white rounded-2xl p-5 border border-[#E6DDD0] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F1EAE0]">
                <div>
                  <div className="text-xs text-[#7D6E5D]">Order ID</div>
                  <div className="font-bold text-lg text-[#141210]">{activeOrder.orderId}</div>
                  <div className="text-xs text-[#6B5E50]">{activeOrder.createdAt}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#7D6E5D]">Total ({activeOrder.paymentMethod})</div>
                  <div className="font-bold text-lg text-[#A67C24]">{formatINR(activeOrder.total)}</div>
                  <div className="text-xs text-[#6B5E50]">
                    {activeOrder.city}, {activeOrder.pincode}
                  </div>
                </div>
              </div>

              {/* Production Pipeline */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5349]">
                  Live Studio Production Status
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {PRODUCTION_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const completed = idx <= activeOrder.statusStage;
                    return (
                      <div
                        key={stage.label}
                        className={`p-3 rounded-xl border flex items-center gap-3 ${
                          completed
                            ? 'bg-[#FAF7F2] border-[#C89B3C] text-[#141210]'
                            : 'bg-white border-[#EFE7DA] text-[#9B8E7E]'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            completed ? 'bg-[#141210] text-[#E8D5A7]' : 'bg-[#F1EAE0] text-[#9B8E7E]'
                          }`}
                        >
                          {completed ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                        </div>
                        <span className="text-xs font-semibold leading-tight">{stage.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items in Order */}
              <div className="space-y-2 pt-2 border-t border-[#F1EAE0]">
                <div className="text-xs font-semibold text-[#5C5349]">Ordered Frames</div>
                {activeOrder.items.map((item) => (
                  <div key={item.cartItemId} className="flex items-center justify-between text-xs gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={item.image} alt={item.name} className="w-9 h-10 rounded object-cover" />
                      <div className="truncate">
                        <div className="font-semibold text-[#141210] truncate">
                          {item.name} × {item.quantity}
                        </div>
                        <div className="text-[#7D6E5D] truncate">
                          {item.size} • {item.thickness}
                        </div>
                      </div>
                    </div>
                    <span className="font-semibold text-[#141210]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-[#E6DDD0] space-y-2">
              <p className="font-display text-xl text-[#141210]">No orders found yet</p>
              <p className="text-xs text-[#6B5E50]">
                Place an order from your bag to track live Majin Studio UV printing &amp; wooden-crate dispatch here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
