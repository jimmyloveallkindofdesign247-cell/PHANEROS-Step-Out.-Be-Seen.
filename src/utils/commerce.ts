import type {
  CartItem,
  CurrencyCode,
  OrderStatus,
  Product,
  ProductCategory,
  PromoCode,
  ShippingZone,
  ShippingZoneId,
} from '../types/phaneros';

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  NGN: 1,
  USD: 1 / 1600,
  GBP: 1 / 2020,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  NGN: '₦',
  USD: '$',
  GBP: '£',
};

export const SHIPPING_ZONES: Record<ShippingZoneId, ShippingZone> = {
  lagos: {
    id: 'lagos',
    label: 'Lagos Same/Next-Day Courier',
    eta: '1–2 business days',
    feeNgn: 5000,
    freeThresholdNgn: 180000,
  },
  nigeria_nationwide: {
    id: 'nigeria_nationwide',
    label: 'Nigeria Nationwide Express',
    eta: '2–5 business days',
    feeNgn: 9500,
    freeThresholdNgn: 250000,
  },
  international: {
    id: 'international',
    label: 'International DHL Priority',
    eta: '4–8 business days',
    feeNgn: 65000,
    freeThresholdNgn: null,
  },
};

export const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  'Confirmed',
  'Preparing Shipment',
  'In Transit',
  'Delivered',
];

export function convertFromNgn(amountNgn: number, currency: CurrencyCode): number {
  const converted = amountNgn * CURRENCY_RATES[currency];
  if (currency === 'NGN') {
    return Math.round(converted);
  }
  return Math.round(converted * 100) / 100;
}

export function formatMoney(amountNgn: number, currency: CurrencyCode): string {
  const value = convertFromNgn(amountNgn, currency);
  const symbol = CURRENCY_SYMBOLS[currency];
  if (currency === 'NGN') {
    return `${symbol}${value.toLocaleString('en-NG')}`;
  }
  return `${symbol}${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getProductTotalStock(product: Product): number {
  return product.colors.reduce((colorAcc, color) => {
    const sizeSum = Object.values(color.stockBySize).reduce((sum, qty) => sum + Math.max(0, qty), 0);
    return colorAcc + sizeSum;
  }, 0);
}

export function getVariantStock(product: Product, colorName: string, size: string): number {
  const color = product.colors.find((c) => c.name === colorName);
  if (!color) return 0;
  return Math.max(0, color.stockBySize[size] ?? 0);
}

export function calculateSubtotalNgn(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceNgn * Math.max(0, item.quantity), 0);
}

export function validatePromoCode(
  rawCode: string,
  promos: PromoCode[]
): PromoCode | null {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) return null;
  const match = promos.find(
    (p) => p.active && p.code.trim().toUpperCase() === normalized
  );
  return match ?? null;
}

export function calculateShippingFeeNgn(
  subtotalAfterDiscountNgn: number,
  zoneId: ShippingZoneId,
  itemCount: number
): number {
  if (itemCount <= 0) return 0;
  const zone = SHIPPING_ZONES[zoneId];
  if (!zone) return SHIPPING_ZONES.lagos.feeNgn;
  if (zone.freeThresholdNgn !== null && subtotalAfterDiscountNgn >= zone.freeThresholdNgn) {
    return 0;
  }
  return zone.feeNgn;
}

export interface CartTotals {
  subtotalNgn: number;
  discountNgn: number;
  shippingFeeNgn: number;
  totalNgn: number;
  itemCount: number;
  appliedPromo: PromoCode | null;
}

export function calculateCartTotals(
  items: CartItem[],
  zoneId: ShippingZoneId,
  promoInput: string,
  promos: PromoCode[]
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotalNgn = calculateSubtotalNgn(items);
  const appliedPromo = itemCount > 0 ? validatePromoCode(promoInput, promos) : null;
  const discountNgn = appliedPromo
    ? Math.round((subtotalNgn * appliedPromo.discountPercent) / 100)
    : 0;
  const afterDiscount = Math.max(0, subtotalNgn - discountNgn);
  const shippingFeeNgn = calculateShippingFeeNgn(afterDiscount, zoneId, itemCount);
  const totalNgn = afterDiscount + shippingFeeNgn;

  return {
    subtotalNgn,
    discountNgn,
    shippingFeeNgn,
    totalNgn,
    itemCount,
    appliedPromo,
  };
}

export type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function filterAndSortProducts(
  products: Product[],
  options: {
    search?: string;
    category?: ProductCategory | 'All';
    collection?: string | 'All';
    sort?: SortMode;
  }
): Product[] {
  const query = (options.search ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const collection = options.collection ?? 'All';
  const sort = options.sort ?? 'featured';

  const filtered = products.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (collection !== 'All' && p.collection !== collection) return false;
    if (query) {
      const haystack = `${p.name} ${p.collection} ${p.category} ${p.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sort === 'featured') {
    sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  } else if (sort === 'price-asc') {
    sorted.sort((a, b) => a.priceNgn - b.priceNgn);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.priceNgn - a.priceNgn);
  } else if (sort === 'newest') {
    sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return sorted;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
