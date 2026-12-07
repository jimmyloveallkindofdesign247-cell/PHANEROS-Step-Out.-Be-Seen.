import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type {
  CartItem,
  CurrencyCode,
  PromoCode,
  ShippingZoneId,
} from '../types/phaneros';
import {
  calculateCartTotals,
  formatMoney,
  SHIPPING_ZONES,
} from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  shippingZone: ShippingZoneId;
  promoCodeInput: string;
  promos: PromoCode[];
  onClose: () => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onChangeShippingZone: (zone: ShippingZoneId) => void;
  onApplyPromoCode: (code: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  currency,
  shippingZone,
  promoCodeInput,
  promos,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onChangeShippingZone,
  onApplyPromoCode,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [draftPromo, setDraftPromo] = useState(promoCodeInput);
  const [promoError, setPromoError] = useState<string | null>(null);

  if (!open) return null;

  const totals = calculateCartTotals(items, shippingZone, promoCodeInput, promos);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftPromo.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromoCode('');
      setPromoError(null);
      return;
    }
    const found = promos.find((p) => p.active && p.code.toUpperCase() === cleaned);
    if (!found) {
      setPromoError('Code not recognized or inactive.');
      return;
    }
    setPromoError(null);
    onApplyPromoCode(cleaned);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#111312] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold">
            Shopping Bag ({totals.itemCount})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white hover:border-[#A37F3F] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-base font-semibold text-white">
                Your bag is currently empty.
              </p>
              <p className="text-xs text-white/60">
                Select garments or footwear from the storefront to initiate your order.
              </p>
            </div>
          ) : (
            <>
              <ul className="space-y-4">
                {items.map((item, idx) => (
                  <li
                    key={`${item.productId}-${item.colorName}-${item.size}`}
                    className="flex gap-4 rounded-lg border border-white/10 bg-[#0E0F11]/80 p-3.5"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-white/10">
                      <ProductVisual
                        silhouette={item.silhouette}
                        colorHex={item.colorHex}
                        title={item.productName}
                        imageUrl={item.imageUrl}
                        compact
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-white">{item.productName}</p>
                          <p className="text-xs text-white/60">
                            {item.colorName} · Size {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          aria-label={`Remove ${item.productName}`}
                          className="text-white/45 hover:text-[#E05A36] cursor-pointer p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-white/15 bg-[#141716]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(idx, -1)}
                            aria-label={`Decrease quantity of ${item.productName}`}
                            className="px-2.5 py-1 text-white/80 hover:text-white cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(idx, 1)}
                            aria-label={`Increase quantity of ${item.productName}`}
                            className="px-2.5 py-1 text-white/80 hover:text-white cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-white">
                          {formatMoney(item.unitPriceNgn * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Shipping Zone */}
              <div className="space-y-2 border-t border-white/10 pt-4">
                <label
                  htmlFor="cart-shipping-zone"
                  className="block text-xs font-semibold text-white/75"
                >
                  Delivery Zone
                </label>
                <select
                  id="cart-shipping-zone"
                  value={shippingZone}
                  onChange={(e) => onChangeShippingZone(e.target.value as ShippingZoneId)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2.5 text-xs text-white focus:border-[#A37F3F] focus:outline-none"
                >
                  {Object.values(SHIPPING_ZONES).map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.label} ({zone.eta}) — {formatMoney(zone.feeNgn, currency)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Promo Code */}
              <form onSubmit={handlePromoSubmit} className="space-y-2">
                <label htmlFor="promo-input" className="block text-xs font-semibold text-white/75">
                  Promotional Code (e.g. PHANEROS10)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-input"
                    type="text"
                    value={draftPromo}
                    onChange={(e) => setDraftPromo(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs uppercase text-white placeholder:normal-case placeholder:text-white/40 focus:border-[#A37F3F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handlePromoSubmit}
                    className="rounded-md border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-xs text-[#E05A36]">{promoError}</p>}
                {totals.appliedPromo && (
                  <p className="text-xs text-[#D4AF37]">
                    {totals.appliedPromo.code} applied ({totals.appliedPromo.discountPercent}% off)
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#0E0F11] px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-white/70">
                <span>Subtotal</span>
                <span className="font-mono-tabular">{formatMoney(totals.subtotalNgn, currency)}</span>
              </div>
              {totals.discountNgn > 0 && (
                <div className="flex justify-between text-[#D4AF37]">
                  <span>Discount</span>
                  <span className="font-mono-tabular">
                    -{formatMoney(totals.discountNgn, currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-white/70">
                <span>Delivery</span>
                <span className="font-mono-tabular">
                  {totals.shippingFeeNgn === 0
                    ? 'Complimentary'
                    : formatMoney(totals.shippingFeeNgn, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-white">
                <span>Total</span>
                <span className="font-mono-tabular">{formatMoney(totals.totalNgn, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full rounded-md bg-[#A37F3F] py-3 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
