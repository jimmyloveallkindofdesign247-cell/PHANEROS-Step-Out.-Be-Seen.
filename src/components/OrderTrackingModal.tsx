import { PackageCheck, X } from 'lucide-react';
import { useState } from 'react';
import type { CurrencyCode, OrderRecord } from '../types/phaneros';
import { formatMoney, ORDER_STATUS_SEQUENCE } from '../utils/commerce';

interface OrderTrackingModalProps {
  open: boolean;
  currency: CurrencyCode;
  initialReference?: string;
  onClose: () => void;
}

export function OrderTrackingModal({
  open,
  currency,
  initialReference = '',
  onClose,
}: OrderTrackingModalProps) {
  const [reference, setReference] = useState(initialReference);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOrder(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        ref: reference.trim(),
        email: email.trim(),
      });
      const res = await fetch(`/api/orders/track?${params.toString()}`);
      const data = (await res.json()) as { error?: string; order?: OrderRecord };
      if (!res.ok || !data.order) {
        setError(data.error ?? 'Order not found.');
      } else {
        setOrder(data.order);
      }
    } catch {
      setError('Unable to reach order tracking service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-white/15 bg-[#111312] p-6 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order tracking"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white hover:border-[#A37F3F] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
          <PackageCheck className="h-4 w-4" aria-hidden="true" />
          <span>Fulfillment Verification</span>
        </div>
        <h2 id="tracking-title" className="mt-2 font-display text-2xl font-bold">
          Track Your Order
        </h2>

        <form onSubmit={handleLookup} className="mt-5 space-y-4">
          <div>
            <label htmlFor="track-ref" className="block text-xs font-medium text-white/75 mb-1.5">
              Order Reference
            </label>
            <input
              id="track-ref"
              type="text"
              required
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="PHN-XXXXXX"
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm uppercase text-white focus:border-[#A37F3F] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="track-email" className="block text-xs font-medium text-white/75 mb-1.5">
              Customer Email
            </label>
            <input
              id="track-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#A37F3F] py-2.5 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
          >
            {loading ? 'Checking Status...' : 'Check Status'}
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-4 text-xs text-[#E05A36]">
            {error}
          </p>
        )}

        {order && (
          <div className="mt-6 rounded-lg border border-white/10 bg-[#0E0F11] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-sm font-bold text-[#D4AF37]">
                {order.reference}
              </span>
              <span className="text-xs font-semibold text-white">{order.status}</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {ORDER_STATUS_SEQUENCE.map((step, idx) => {
                const currentIdx = ORDER_STATUS_SEQUENCE.indexOf(order.status);
                const reached = idx <= currentIdx;
                return (
                  <div key={step} className="space-y-1">
                    <div
                      className={`h-1.5 rounded-full ${
                        reached ? 'bg-[#A37F3F]' : 'bg-white/15'
                      }`}
                    />
                    <p className="text-[10px] text-white/65 leading-tight">{step}</p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-3 text-xs space-y-1 text-white/75">
              <p>
                Destination: {order.customer.city}, {order.customer.country}
              </p>
              <p className="font-mono-tabular text-white">
                Order Total: {formatMoney(order.totalNgn, currency)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
