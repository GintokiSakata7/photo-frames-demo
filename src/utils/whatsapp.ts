import type { CartItem } from '../types';
import { formatINR } from './format';

export const STUDIO_PHONE_DISPLAY = '+91 94915 54114';
export const STUDIO_PHONE_TEL = 'tel:+919491554114';
export const STUDIO_WHATSAPP_NUMBER = '919491554114';

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(params: {
  name: string;
  size: string;
  thickness: string;
  hardware: string;
  price: number;
  quantity?: number;
}): string {
  const qty = params.quantity ?? 1;
  const msg = [
    `Hello Majin Studio! I would like to order / inquire about:`,
    `*Model:* ${params.name}`,
    `*Size:* ${params.size}`,
    `*Material/Thickness:* ${params.thickness}`,
    `*Hardware/Finish:* ${params.hardware}`,
    `*Quantity:* ${qty}`,
    `*Estimated Total:* ${formatINR(params.price * qty)}`,
    ``,
    `Please share mockup / payment details.`,
  ].join('\n');
  return getWhatsAppUrl(msg);
}

export function buildCartWhatsAppUrl(params: {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponApplied: boolean;
}): string {
  const lines = params.items.map(
    (item, idx) =>
      `${idx + 1}. *${item.name}* (×${item.quantity}) — ${item.size}, ${item.thickness}, ${item.hardware} = ${formatINR(
        item.unitPrice * item.quantity
      )}`
  );

  const msg = [
    `Hello Majin Studio! I want to place my frame order via WhatsApp:`,
    ``,
    ...lines,
    ``,
    `Subtotal: ${formatINR(params.subtotal)}`,
    ...(params.couponApplied ? [`Promo MAJIN10 Discount: -${formatINR(params.discount)}`] : []),
    `Shipping: ${params.shipping === 0 ? 'FREE' : formatINR(params.shipping)}`,
    `*Final Payable:* ${formatINR(params.total)}`,
  ].join('\n');

  return getWhatsAppUrl(msg);
}
