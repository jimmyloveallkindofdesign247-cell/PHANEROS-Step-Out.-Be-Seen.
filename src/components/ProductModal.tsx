import { Check, Heart, X } from 'lucide-react';
import { useState } from 'react';
import type { CartItem, CurrencyCode, Product } from '../types/phaneros';
import { formatMoney, getVariantStock } from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product;
  currency: CurrencyCode;
  isSaved: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (item: CartItem) => void;
  onClose: () => void;
}

export function ProductModal({
  product,
  currency,
  isSaved,
  onToggleWishlist,
  onAddToCart,
  onClose,
}: ProductModalProps) {
  const [selectedColorName, setSelectedColorName] = useState(
    product.colors[0]?.name ?? 'Rich Black'
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? 'M');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedColor =
    product.colors.find((c) => c.name === selectedColorName) ?? product.colors[0];
  const variantStock = getVariantStock(product, selectedColor?.name ?? '', selectedSize);

  const handleAdd = () => {
    if (variantStock <= 0 || !selectedColor) return;
    onAddToCart({
      productId: product.id,
      productName: product.name,
      collection: product.collection,
      silhouette: product.silhouette,
      imageUrl: product.imageUrl,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      unitPriceNgn: product.priceNgn,
      quantity: 1,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#111312] text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0E0F11]/90 text-white hover:border-[#A37F3F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[460px] border-b border-white/10 lg:border-b-0 lg:border-r">
            <ProductVisual
              silhouette={product.silhouette}
              colorHex={selectedColor?.hex ?? '#0E0F11'}
              title={product.name}
              imageUrl={product.imageUrl}
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#A37F3F]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.collection}</span>
              </div>

              <h2 id="pdp-title" className="font-display text-2xl font-bold text-white">
                {product.name}
              </h2>

              <p className="font-mono-tabular text-xl font-semibold text-white">
                {formatMoney(product.priceNgn, currency)}
              </p>

              <p className="text-sm leading-relaxed text-white/75">
                {product.description}
              </p>

              <div className="rounded-lg border border-white/10 bg-[#0E0F11]/70 p-3.5 text-xs space-y-1.5">
                <p className="font-semibold text-white">Form & Textile Architecture</p>
                <p className="text-white/70">{product.formNotes}</p>
                <p className="text-[#D4AF37]">{product.materialSpec}</p>
              </div>

              {/* Color Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Colorway</span>
                  <span className="font-medium text-white">{selectedColor?.name}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => {
                    const active = c.name === selectedColor?.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColorName(c.name)}
                        className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? 'border-[#A37F3F] bg-[#A37F3F]/15 text-white'
                            : 'border-white/15 bg-[#0E0F11] text-white/75 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/30"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Size</span>
                  <span
                    className={`tabular-nums ${
                      variantStock > 0 ? 'text-white/75' : 'text-[#E05A36]'
                    }`}
                  >
                    {variantStock > 0
                      ? `${variantStock} available in ${selectedSize}`
                      : `Out of stock in ${selectedSize}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => {
                    const qty = getVariantStock(product, selectedColor?.name ?? '', sz);
                    const active = sz === selectedSize;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`min-w-[44px] rounded-md border px-3 py-2 text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                          active
                            ? 'border-[#A37F3F] bg-[#A37F3F] text-[#0E0F11]'
                            : qty > 0
                              ? 'border-white/15 bg-[#0E0F11] text-white hover:border-white/40'
                              : 'border-white/10 bg-[#0E0F11]/40 text-white/35'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={variantStock <= 0}
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#A37F3F] px-5 py-3 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : variantStock > 0 ? (
                  <span>Add to Bag</span>
                ) : (
                  <span>Unavailable</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#0E0F11] hover:border-[#A37F3F] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${isSaved ? 'fill-[#E05A36] text-[#E05A36]' : 'text-white'}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
