export type ProductCategory =
  | 'All'
  | '3D Embossed UV'
  | 'LED Backlit'
  | 'Couple & Gift Collage'
  | 'Family Tree & Gallery'
  | 'Ornate Gold & Brass'
  | 'Custom Standoff'
  | 'Devotional Art';

export type FrameFinish =
  | '3D Raised UV Gloss'
  | 'LED Backlit Halo'
  | 'Diamond Crystal Gloss'
  | 'LED Fairy Shadow Box'
  | 'Sculpted Gold & Brass'
  | 'Matte Gallery Black & White';

export interface ProductSizeOption {
  label: string;
  dimensions: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'All'>;
  finish: FrameFinish;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
  isNewModel?: boolean;
  offerTag?: string;
  rating: number;
  reviewCount: number;
  basePrice: number;
  compareAtPrice?: number;
  sizes: ProductSizeOption[];
  thicknessOptions: string[];
  hardwareOptions: string[];
  isBacklitCapable?: boolean;
}

export interface CustomFrameConfig {
  imageUrl: string;
  imageName: string;
  style:
    | 'standoff'
    | 'led-backlit'
    | 'gold-emboss'
    | 'teak-gallery'
    | 'matte-black'
    | 'ornate-gold'
    | 'shadow-box';
  sizeLabel: string;
  orientation: 'portrait' | 'landscape' | 'square';
  thickness: '5mm Cast' | '8mm Gallery' | '12mm Diamond Edge';
  hardware:
    | 'Brushed Gold Standoffs'
    | 'Polished Chrome Standoffs'
    | 'Matte Black Standoffs'
    | 'Concealed LED Box';
  uvFinish: 'Crystal High-Gloss' | '3D Tactile Emboss' | 'Satin Anti-Glare';
  wallTheme: 'ivory-plaster' | 'mandir-sandstone' | 'obsidian-slate' | 'warm-oak';
  engravingText: string;
  ledGlowOn: boolean;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  size: string;
  thickness: string;
  hardware: string;
  finish: string;
  isCustom?: boolean;
  customConfig?: CustomFrameConfig;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  statusStage: 0 | 1 | 2 | 3; // 0: Artwork Check, 1: UV Printing, 2: Curing & Standoffs, 3: Crate Dispatched
}
