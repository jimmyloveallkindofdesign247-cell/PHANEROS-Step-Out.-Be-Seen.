import { Heart, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CurrencyCode, Product, ProductCategory } from '../types/phaneros';
import {
  filterAndSortProducts,
  formatMoney,
  getProductTotalStock,
  type SortMode,
} from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface ShopViewProps {
  products: Product[];
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenTracking: () => void;
}

const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Outerwear',
  'Apparel',
  'Footwear',
  'Accessories',
];

export function ShopView({
  products,
  currency,
  onChangeCurrency,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onOpenTracking,
}: ShopViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'All'>('All');
  const [collection, setCollection] = useState<string>('All');
  const [sort, setSort] = useState<SortMode>('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const collections = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.collection)));
    return ['All', ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    const base = filterAndSortProducts(products, {
      search,
      category,
      collection,
      sort,
    });
    if (wishlistOnly) {
      return base.filter((p) => wishlistIds.includes(p.id));
    }
    return base;
  }, [products, search, category, collection, sort, wishlistOnly, wishlistIds]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
            PHANEROS!™ Storefront
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Commercial Objects & Apparel
          </h1>
          <p className="max-w-2xl text-sm text-white/70">
            Nigeria launch pricing in NGN with configurable international currency display and live inventory tracking across every variant.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-md border border-white/15 bg-[#141716] p-1">
            {(['NGN', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  currency === code
                    ? 'bg-[#A37F3F] text-[#0E0F11]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenTracking}
            className="rounded-md border border-white/15 bg-[#141716] px-4 py-2 text-xs font-semibold text-white hover:border-[#A37F3F] transition-colors cursor-pointer whitespace-nowrap"
          >
            Track Existing Order
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        <div className="relative lg:col-span-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
            aria-hidden="true"
          />
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pieces, collections, materials..."
            className="w-full rounded-md border border-white/15 bg-[#141716] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#A37F3F] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:col-span-5 lg:flex-wrap lg:overflow-visible lg:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white text-[#0E0F11]'
                  : 'border border-white/15 bg-[#141716] text-white/75 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-white/50" aria-hidden="true" />
            <label htmlFor="collection-filter" className="sr-only">
              Collection
            </label>
            <select
              id="collection-filter"
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              className="rounded-md border border-white/15 bg-[#141716] px-3 py-2 text-xs text-white focus:border-[#A37F3F] focus:outline-none"
            >
              {collections.map((col) => (
                <option key={col} value={col}>
                  {col === 'All' ? 'All Collections' : col}
                </option>
              ))}
            </select>
          </div>

          <label htmlFor="sort-select" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            className="rounded-md border border-white/15 bg-[#141716] px-3 py-2 text-xs text-white focus:border-[#A37F3F] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Wishlist filter strip */}
      <div className="mt-4 flex items-center justify-between text-xs text-white/60">
        <span className="tabular-nums">
          Showing {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
        </span>
        <button
          type="button"
          onClick={() => setWishlistOnly((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors cursor-pointer ${
            wishlistOnly ? 'bg-[#A37F3F]/20 text-[#D4AF37]' : 'hover:text-white'
          }`}
        >
          <Heart className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Saved Wishlist ({wishlistIds.length})</span>
        </button>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-white/10 bg-[#141716]/90 p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-white/65">
            Adjust your category, collection, or search terms to view available inventory.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All');
              setCollection('All');
              setWishlistOnly(false);
            }}
            className="mt-5 rounded-md bg-[#A37F3F] px-4 py-2 text-xs font-semibold text-[#0E0F11] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const stock = getProductTotalStock(product);
            const isSaved = wishlistIds.includes(product.id);
            const leadColor = product.colors[0];

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141716]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A37F3F]/55"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A37F3F]"
                    aria-label={`View ${product.name}`}
                  >
                    <ProductVisual
                      silhouette={product.silhouette}
                      colorHex={leadColor?.hex ?? '#0E0F11'}
                      title={product.name}
                      imageUrl={product.imageUrl}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#0E0F11]/80 text-white hover:border-[#A37F3F] cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${isSaved ? 'fill-[#E05A36] text-[#E05A36]' : 'text-white/80'}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-white/55">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.collection}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-semibold text-white">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/65">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-base font-semibold text-white">
                        {formatMoney(product.priceNgn, currency)}
                      </span>
                      <span
                        className={`text-xs tabular-nums ${
                          stock > 0 ? 'text-white/65' : 'text-[#E05A36]'
                        }`}
                      >
                        {stock > 0 ? `${stock} units available` : 'Out of stock'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        {product.colors.map((c) => (
                          <span
                            key={c.name}
                            title={c.name}
                            className="h-3.5 w-3.5 rounded-full border border-white/30"
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="rounded-md bg-[#A37F3F] px-3.5 py-2 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Select Variant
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
}
