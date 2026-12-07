import { CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import type {
  CartItem,
  CurrencyCode,
  OrderRecord,
  PaymentProvider,
  Product,
  PromoCode,
  ShippingZoneId,
} from '../types/phaneros';
import {
  calculateCartTotals,
  formatMoney,
  isValidEmail,
  SHIPPING_ZONES,
} from '../utils/commerce';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  shippingZone: ShippingZoneId;
  promoCode: string;
  promos: PromoCode[];
  onClose: () => void;
  onOrderCompleted: (order: OrderRecord, updatedProducts: Product[]) => void;
}

export function CheckoutModal({
  open,
  items,
  currency,
  shippingZone,
  promoCode,
  promos,
  onClose,
  onOrderCompleted,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateOrRegion, setStateOrRegion] = useState('');
  const [country, setCountry] = useState(shippingZone === 'international' ? '' : 'Nigeria');
  const [paymentProvider, setPaymentProvider] = useState<PaymentProvider>('paystack');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const totals = calculateCartTotals(items, shippingZone, promoCode, promos);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address for order confirmation.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter an active delivery phone or WhatsApp number.');
      return;
    }
    if (address.trim().length < 5 || city.trim().length < 2 || stateOrRegion.trim().length < 2 || country.trim().length < 2) {
      setErrorMsg('Please complete your full street address, city, state/region, and country.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            fullName,
            email,
            phone,
            address,
            city,
            stateOrRegion,
            country,
          },
          items,
          shippingZone,
          paymentProvider,
          promoCode,
          currency,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        order?: OrderRecord;
        products?: Product[];
      };

      if (!res.ok || !data.order || !data.products) {
        setErrorMsg(data.error ?? 'Unable to complete checkout. Please check your details.');
        setSubmitting(false);
        return;
      }

      setConfirmedOrder(data.order);
      onOrderCompleted(data.order, data.products);
    } catch {
      setErrorMsg('Network interruption while submitting order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#111312] p-6 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setConfirmedOrder(null);
            onClose();
          }}
          aria-label="Close checkout"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white hover:border-[#A37F3F] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedOrder ? (
          <div className="space-y-6 py-4">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-8 w-8 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
                  Order Confirmed
                </p>
                <h2 id="checkout-heading" className="mt-1 font-display text-2xl font-bold text-white">
                  Reference {confirmedOrder.reference} — {confirmedOrder.status}
                </h2>
                <p className="mt-1 text-sm text-white/75">
                  Confirmation recorded for {confirmedOrder.customer.email}. Save your reference code to track fulfillment progress at any time.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0E0F11] p-5 space-y-3 text-sm">
              <div className="flex justify-between text-xs text-white/60">
                <span>Fulfillment Route</span>
                <span>{SHIPPING_ZONES[confirmedOrder.shippingZone].label}</span>
              </div>
              <div className="flex justify-between text-xs text-white/60">
                <span>Payment Channel</span>
                <span className="uppercase">{confirmedOrder.paymentProvider.replace('_', ' ')}</span>
              </div>
              <div className="border-t border-white/10 pt-3 space-y-1.5">
                {confirmedOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-white/85">
                      {item.quantity}x {item.productName} ({item.colorName} · {item.size})
                    </span>
                    <span className="font-mono-tabular text-white">
                      {formatMoney(item.unitPriceNgn * item.quantity, currency)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 font-bold">
                <span>Total Paid / Authorized</span>
                <span className="font-mono-tabular text-[#D4AF37]">
                  {formatMoney(confirmedOrder.totalNgn, currency)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onClose();
              }}
              className="w-full rounded-md bg-[#A37F3F] py-3 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
                Secure Commercial Checkout
              </p>
              <h2 id="checkout-heading" className="mt-1 font-display text-2xl font-bold text-white">
                Complete Your Allocation
              </h2>
            </div>

            {errorMsg && (
              <div role="alert" className="rounded-md border border-[#E05A36]/50 bg-[#E05A36]/15 px-4 py-3 text-xs text-white">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="co-name" className="block text-xs font-medium text-white/75 mb-1.5">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-email" className="block text-xs font-medium text-white/75 mb-1.5">
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-medium text-white/75 mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234..."
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-country" className="block text-xs font-medium text-white/75 mb-1.5">
                  Country
                </label>
                <input
                  id="co-country"
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="co-address" className="block text-xs font-medium text-white/75 mb-1.5">
                  Street Delivery Address
                </label>
                <input
                  id="co-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-city" className="block text-xs font-medium text-white/75 mb-1.5">
                  City
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-state" className="block text-xs font-medium text-white/75 mb-1.5">
                  State / Region
                </label>
                <input
                  id="co-state"
                  type="text"
                  required
                  value={stateOrRegion}
                  onChange={(e) => setStateOrRegion(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-white/75">Payment Gateway</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setPaymentProvider('paystack')}
                  className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                    paymentProvider === 'paystack'
                      ? 'border-[#A37F3F] bg-[#A37F3F]/15'
                      : 'border-white/15 bg-[#0E0F11]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <CreditCard className="h-4 w-4 text-[#A37F3F]" aria-hidden="true" />
                    <span>Paystack</span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">Card, Bank Transfer, USSD</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentProvider('flutterwave')}
                  className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                    paymentProvider === 'flutterwave'
                      ? 'border-[#A37F3F] bg-[#A37F3F]/15'
                      : 'border-white/15 bg-[#0E0F11]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <CreditCard className="h-4 w-4 text-[#1F6E7A]" aria-hidden="true" />
                    <span>Flutterwave</span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">NGN & Multi-Currency Cards</p>
                </button>

                <button
                  type="button"
                  disabled={shippingZone !== 'lagos'}
                  onClick={() => setPaymentProvider('pod_lagos')}
                  className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    paymentProvider === 'pod_lagos'
                      ? 'border-[#A37F3F] bg-[#A37F3F]/15'
                      : 'border-white/15 bg-[#0E0F11]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Pay on Delivery</span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">Lagos Courier orders only</p>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-white/60">
                  {SHIPPING_ZONES[shippingZone].label}
                </p>
                <p className="font-mono-tabular text-lg font-bold text-white">
                  Total: {formatMoney(totals.totalNgn, currency)}
                </p>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-md bg-[#A37F3F] px-6 py-3 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Processing Order...' : 'Place Order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
