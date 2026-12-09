import React, { useState } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Sparkles,
  PackageSearch,
  Menu,
  X,
} from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenOrders,
  searchQuery,
  onSearchChange,
  onNavigate,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Offers & New', id: 'promo-offers' },
    { label: 'Collection', id: 'catalog' },
    { label: 'Custom Studio', id: 'custom-studio' },
    { label: 'Craftsmanship', id: 'craftsmanship' },
    { label: 'Bulk & Trade', id: 'bulk-inquiry' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Clean Centered Announcement Strip */}
      <div className="bg-[#141210] text-[#FAF7F2] text-[10px] sm:text-xs py-1.5 sm:py-2 px-3 text-center border-b border-white/10">
        <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E8D5A7] shrink-0" />
          <span>
            <strong className="text-[#E8D5A7] tracking-wide">FESTIVE OFFER:</strong> Up to 25% OFF New 2026 Models • Code{' '}
            <strong className="text-[#E8D5A7] font-semibold tracking-wider">MAJIN10</strong>
          </span>
        </span>
      </div>

      {/* Main Nav */}
      <nav className="bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E6DDD0]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#141210] border border-[#C89B3C]/70 flex items-center justify-center relative shadow-sm group-hover:border-[#C89B3C] transition-colors shrink-0">
              <div className="w-4 h-5 sm:w-5 sm:h-6 border border-[#E8D5A7] rounded-[2px] relative flex items-center justify-center">
                <span className="font-display text-[10px] sm:text-xs font-bold text-[#E8D5A7] tracking-tight">M</span>
                <span className="absolute -top-0.5 -left-0.5 w-1 h-1 rounded-full bg-[#C89B3C]" />
                <span className="absolute -top-0.5 -right-0.5 w-1 h-1 rounded-full bg-[#C89B3C]" />
                <span className="absolute -bottom-0.5 -left-0.5 w-1 h-1 rounded-full bg-[#C89B3C]" />
                <span className="absolute -bottom-0.5 -right-0.5 w-1 h-1 rounded-full bg-[#C89B3C]" />
              </div>
            </div>
            <div className="whitespace-nowrap">
              <div className="font-display text-lg sm:text-2xl font-bold tracking-wide text-[#141210] leading-none">
                MAJIN STUDIO
              </div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#7D6E5D] mt-0.5 sm:mt-1 leading-none">
                Acrylic UV &amp; Framing
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="text-sm font-medium text-[#3A322A] hover:text-[#A67C24] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {searchOpen ? (
              <div className="hidden sm:flex items-center bg-white border border-[#D9CEBE] rounded-full px-3 py-1.5 shadow-inner">
                <Search className="w-4 h-4 text-[#7D6E5D] mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    onNavigate('catalog');
                  }}
                  placeholder="Search frames..."
                  className="bg-transparent text-sm text-[#181512] placeholder-[#9B8E7E] focus:outline-none w-40"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
                  className="text-[#7D6E5D] hover:text-[#181512] ml-1 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (window.innerWidth < 640) {
                    setMobileMenuOpen(true);
                  } else {
                    setSearchOpen(true);
                  }
                }}
                className="p-2 rounded-full text-[#3A322A] hover:bg-[#EFE7DA] transition-colors cursor-pointer"
                aria-label="Search frames"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOrders}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#3A322A] border border-[#DFD5C5] bg-white hover:border-[#C89B3C] transition-all cursor-pointer whitespace-nowrap"
              title="Track your orders"
            >
              <PackageSearch className="w-4 h-4 text-[#A67C24]" />
              <span>Track Order</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('catalog')}
              className="hidden sm:inline-flex relative p-2 rounded-full text-[#3A322A] hover:bg-[#EFE7DA] transition-colors cursor-pointer"
              aria-label="Wishlist count"
              title="Saved frames"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#A67C24] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#141210] text-[#FAF7F2] hover:bg-[#2A241E] transition-colors text-xs sm:text-sm font-medium shadow-sm cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 text-[#E8D5A7]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-4 h-4 sm:min-w-5 sm:h-5 px-1 sm:px-1.5 rounded-full bg-[#C89B3C] text-[#141210] text-[10px] sm:text-xs font-bold">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-1.5 rounded-lg text-[#3A322A] hover:bg-[#EFE7DA] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6DDD0] bg-[#FAF7F2] px-4 py-4 space-y-3 shadow-lg">
            <div className="flex items-center bg-white border border-[#D9CEBE] rounded-xl px-3 py-2.5">
              <Search className="w-4 h-4 text-[#7D6E5D] mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  onNavigate('catalog');
                }}
                placeholder="Search Kamadhenu, Shadow Box, Tree..."
                className="bg-transparent text-sm w-full focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#E6DDD0] text-xs font-semibold text-[#181512]"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrders();
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#EFE7DA] text-xs font-semibold text-[#181512]"
              >
                <PackageSearch className="w-4 h-4 text-[#A67C24]" />
                <span>Track Order</span>
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('catalog')}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#E6DDD0] text-xs font-semibold text-[#181512]"
              >
                <Heart className="w-4 h-4 text-[#A67C24]" />
                <span>Saved ({wishlistCount})</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
