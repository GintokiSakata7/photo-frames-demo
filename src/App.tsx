import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromoSpotlight } from './components/PromoSpotlight';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomFrameStudio, type StudioPresetTrigger } from './components/CustomFrameStudio';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { BulkInquirySection } from './components/BulkInquirySection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TrackOrderModal } from './components/TrackOrderModal';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { PRODUCTS } from './data/products';
import type { CartItem, OrderRecord, Product, ProductCategory } from './types';

const STORAGE_CART = 'majin_studio_cart_v1';
const STORAGE_WISHLIST = 'majin_studio_wishlist_v1';
const STORAGE_ORDERS = 'majin_studio_orders_v1';

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackOrderOpen, setTrackOrderOpen] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState<string | undefined>(undefined);
  const [couponApplied, setCouponApplied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [studioPreset, setStudioPreset] = useState<StudioPresetTrigger | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors on large custom image data URLs
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const scrollToSection = (id: string) => {
    const targetId = id === 'custom-studio' ? 'custom-frame-preview' : id;
    const el = document.getElementById(targetId) ?? document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenStudioWithCampaign = (preset?: Omit<StudioPresetTrigger, 'timestamp'>) => {
    if (preset) {
      setStudioPreset({ ...preset, timestamp: Date.now() });
    }
    scrollToSection('custom-frame-preview');
  };

  const handleCategoryFromPromo = (category: ProductCategory) => {
    setSelectedCategory(category);
    scrollToSection('catalog');
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cartItemId === newItem.cartItemId);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === newItem.cartItemId
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    showToast(`Added "${newItem.name}" to your Studio Bag`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[0];
    const defaultThickness = product.thicknessOptions[0];
    const defaultHardware = product.hardwareOptions[0];
    handleAddToCart({
      cartItemId: `${product.id}-${defaultSize.label}-${defaultThickness}-${defaultHardware}`,
      productId: product.id,
      name: product.name,
      subtitle: `${defaultSize.dimensions} • ${product.finish}`,
      image: product.image,
      unitPrice: defaultSize.price,
      quantity: 1,
      size: `${defaultSize.label} (${defaultSize.dimensions})`,
      thickness: defaultThickness,
      hardware: defaultHardware,
      finish: product.finish,
    });
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleApplyCoupon = (code: string) => {
    if (code.toUpperCase() === 'MAJIN10') {
      setCouponApplied(true);
      return true;
    }
    return false;
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setCouponApplied(false);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#181512] overflow-x-hidden">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => {
          setTrackOrderId(orders[0]?.orderId);
          setTrackOrderOpen(true);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <Hero
          onExploreCatalog={() => scrollToSection('catalog')}
          onOpenStudio={() => handleOpenStudioWithCampaign()}
        />

        <div id="promo-offers" className="scroll-mt-24">
          <PromoSpotlight
            onSelectCategory={handleCategoryFromPromo}
            onOpenStudio={(preset) => handleOpenStudioWithCampaign(preset)}
          />
        </div>

        <ProductCatalog
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          wishlist={wishlist}
          searchQuery={searchQuery}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onOpenCustomStudio={() => handleOpenStudioWithCampaign()}
        />

        <CustomFrameStudio
          presetTrigger={studioPreset}
          onAddCustomToCart={(item) => {
            handleAddToCart(item);
          }}
        />

        <CraftsmanshipSection />

        <BulkInquirySection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenOrders={() => {
          setTrackOrderId(orders[0]?.orderId);
          setTrackOrderOpen(true);
        }}
      />

      <WhatsAppFloat />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        couponApplied={couponApplied}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setCouponApplied(false)}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        couponApplied={couponApplied}
        onClose={() => setCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={(orderId) => {
          setTrackOrderId(orderId);
          setTrackOrderOpen(true);
        }}
      />

      <TrackOrderModal
        isOpen={trackOrderOpen}
        orders={orders}
        initialOrderId={trackOrderId}
        onClose={() => setTrackOrderOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:bottom-24 sm:right-6 z-50 flex items-center justify-between gap-2.5 bg-[#141210] text-[#FAF7F2] px-4 py-3 rounded-2xl shadow-2xl border border-[#C89B3C]/50 text-xs sm:text-sm animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#E8D5A7] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-2 text-[#E8D5A7] font-semibold underline cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
