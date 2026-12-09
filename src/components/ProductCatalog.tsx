import React, { useMemo, useState } from 'react';
import {
  Heart,
  Star,
  Sparkles,
  SlidersHorizontal,
  Eye,
  ShoppingBag,
} from 'lucide-react';
import type { Product, ProductCategory } from '../types';
import { formatINR } from '../utils/format';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  wishlist: string[];
  searchQuery: string;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOpenCustomStudio: () => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Couple & Gift Collage',
  'Family Tree & Gallery',
  'Ornate Gold & Brass',
  '3D Embossed UV',
  'LED Backlit',
  'Devotional Art',
  'Custom Standoff',
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  wishlist,
  searchQuery,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onOpenCustomStudio,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'new'>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.finish.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'new') return [...list].sort((a, b) => Number(Boolean(b.isNewModel)) - Number(Boolean(a.isNewModel)));
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="scroll-mt-24 py-10 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-9">
        <div>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#A67C24] font-semibold">
            Curated Gallery &amp; Gift Collection
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141210] mt-1.5">
            All Photo Frame Collections
          </h2>
          <p className="text-xs sm:text-base text-[#5C5349] mt-1.5 max-w-2xl">
            3D embossed devotional UV panels, personalized couple mosaic collages, family tree walls, and golden relief frames.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#141210] text-[#FAF7F2] text-xs sm:text-sm font-medium hover:bg-[#2A241E] transition-colors cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 text-[#E8D5A7]" />
          <span>Design Custom Frame</span>
        </button>
      </div>

      {/* Category Tabs & Sort Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 sm:pb-7 border-b border-[#E6DDD0]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#141210] text-[#FAF7F2] shadow-sm'
                    : 'bg-white text-[#4A4138] border border-[#E2D8C8] hover:border-[#C89B3C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
          <span className="text-xs text-[#7D6E5D] lg:hidden">
            {filteredProducts.length} frame{filteredProducts.length === 1 ? '' : 's'}
          </span>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#7D6E5D]" />
            <label htmlFor="sort-select" className="text-xs text-[#6B5E50] font-medium">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-white border border-[#DFD5C5] rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-[#181512] focus:outline-none focus:border-[#C89B3C]"
            >
              <option value="featured">Featured</option>
              <option value="new">New 2026 Models</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Structured 2-Column Mobile / 4-Column Desktop Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-2xl border border-[#E6DDD0] mt-6">
          <p className="font-display text-2xl text-[#141210]">No frames match "{searchQuery}"</p>
          <p className="text-sm text-[#6B5E50] mt-1">
            Try clearing your search or switching to All categories.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="mt-4 px-5 py-2 rounded-full bg-[#141210] text-white text-sm cursor-pointer"
          >
            Show All Frames
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-6 sm:mt-8">
          {filteredProducts.map((product) => {
            const isSaved = wishlist.includes(product.id);
            const discountPct = product.compareAtPrice
              ? Math.round(((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100)
              : 0;

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#E6DDD0] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C89B3C]/60 transition-all duration-300 flex flex-col"
              >
                {/* Clean Product Photo — No overlaid buttons on mobile! */}
                <div className="relative aspect-square sm:aspect-[4/4.2] bg-[#EFE8DC] overflow-hidden acrylic-sheen">
                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => onSelectProduct(product)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                  />

                  {product.badge && (
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                      <span
                        className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-semibold tracking-wide backdrop-blur-sm shadow-xs ${
                          product.isNewModel
                            ? 'bg-[#C89B3C] text-[#141210]'
                            : 'bg-[#141210]/85 text-[#E8D5A7]'
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Wishlist Heart */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save frame'}
                    className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
                      isSaved
                        ? 'bg-[#A67C24] text-white'
                        : 'bg-white/85 text-[#3A322A] hover:bg-white'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>

                  {/* Desktop Hover Quick Action Overlay (hidden on mobile to keep photo crisp) */}
                  <div className="hidden sm:flex absolute inset-x-3 bottom-3 gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/95 text-[#141210] text-xs font-semibold shadow hover:bg-white cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Configure</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#141210] text-[#E8D5A7] text-xs font-semibold shadow hover:bg-[#2A241E] cursor-pointer"
                      title="Quick add default size"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Structured Details */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#7D6E5D] mb-1 gap-1">
                      <span className="uppercase tracking-wider font-medium truncate">{product.category}</span>
                      <span className="inline-flex items-center gap-0.5 text-[#181512] font-semibold shrink-0">
                        <Star className="w-3 h-3 fill-[#C89B3C] text-[#C89B3C]" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-display text-sm sm:text-lg font-semibold text-[#141210] leading-snug group-hover:text-[#A67C24] transition-colors cursor-pointer line-clamp-2"
                    >
                      {product.name}
                    </h3>
                    <p className="hidden sm:block text-xs text-[#6B5E50] mt-1 line-clamp-1">{product.subtitle}</p>
                  </div>

                  <div className="pt-2 border-t border-[#F1EAE0] space-y-2">
                    <div className="flex items-baseline flex-wrap gap-1.5">
                      <span className="text-sm sm:text-base font-bold text-[#141210]">
                        {formatINR(product.basePrice)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-[11px] sm:text-xs text-[#9B8E7E] line-through">
                          {formatINR(product.compareAtPrice)}
                        </span>
                      )}
                      {discountPct > 0 && (
                        <span className="text-[9px] sm:text-[10px] font-bold text-[#158742] bg-emerald-50 px-1.5 py-0.5 rounded">
                          {discountPct}% OFF
                        </span>
                      )}
                    </div>

                    {/* Clean Mobile Action Row + Desktop Size Link */}
                    <div className="flex items-center justify-between gap-1.5 sm:hidden">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="flex-1 py-1.5 rounded-lg bg-[#141210] text-[#E8D5A7] text-[11px] font-semibold text-center cursor-pointer"
                      >
                        Select Size
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="p-1.5 rounded-lg border border-[#DFD5C5] text-[#141210] cursor-pointer"
                        aria-label="Quick add to bag"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="hidden sm:flex items-center justify-between">
                      <span className="text-[11px] text-[#7D6E5D]">
                        {product.sizes.length} sizes • {product.sizes[0].dimensions}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-xs font-semibold text-[#A67C24] hover:underline cursor-pointer"
                      >
                        Select →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
