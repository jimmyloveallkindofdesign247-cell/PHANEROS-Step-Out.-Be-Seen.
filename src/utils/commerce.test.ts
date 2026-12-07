import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateShippingFeeNgn,
  filterAndSortProducts,
  formatMoney,
  getProductTotalStock,
  getVariantStock,
  isValidEmail,
  validatePromoCode,
} from './commerce';
import { SEED_PRODUCTS, SEED_PROMOS } from '../data/seed';

test('formatMoney formats NGN and international currencies cleanly', () => {
  assert.equal(formatMoney(160000, 'NGN'), '₦160,000');
  assert.equal(formatMoney(160000, 'USD'), '$100.00');
});

test('stock helpers accurately sum total and variant stock', () => {
  const first = SEED_PRODUCTS[0];
  const total = getProductTotalStock(first);
  assert.ok(total > 0);
  const firstColor = first.colors[0];
  const firstSize = first.sizes[0];
  assert.equal(
    getVariantStock(first, firstColor.name, firstSize),
    firstColor.stockBySize[firstSize]
  );
  assert.equal(getVariantStock(first, 'Nonexistent', 'M'), 0);
});

test('validatePromoCode matches case-insensitively only when active', () => {
  const valid = validatePromoCode(' phaneros10 ', SEED_PROMOS);
  assert.ok(valid);
  assert.equal(valid?.discountPercent, 10);

  const inactive = validatePromoCode('EXPIRED50', [
    { code: 'EXPIRED50', discountPercent: 50, active: false, description: 'Old' },
  ]);
  assert.equal(inactive, null);
});

test('calculateCartTotals applies discount and free shipping threshold in Lagos', () => {
  const cart = [
    {
      productId: 'p1',
      productName: 'Test Trench',
      collection: 'Genesis Manifest',
      silhouette: 'trench' as const,
      colorName: 'Forest Green',
      colorHex: '#123524',
      size: 'L',
      unitPriceNgn: 100000,
      quantity: 2,
    },
  ];
  const totals = calculateCartTotals(cart, 'lagos', 'PHANEROS10', SEED_PROMOS);
  assert.equal(totals.subtotalNgn, 200000);
  assert.equal(totals.discountNgn, 20000);
  // 180,000 meets Lagos free shipping threshold of 180,000
  assert.equal(totals.shippingFeeNgn, 0);
  assert.equal(totals.totalNgn, 180000);
});

test('calculateShippingFeeNgn charges fee below threshold and for international', () => {
  assert.equal(calculateShippingFeeNgn(50000, 'lagos', 1), 5000);
  assert.equal(calculateShippingFeeNgn(500000, 'international', 2), 65000);
  assert.equal(calculateShippingFeeNgn(0, 'lagos', 0), 0);
});

test('filterAndSortProducts filters by category and search query', () => {
  const outerwear = filterAndSortProducts(SEED_PRODUCTS, {
    category: 'Outerwear',
    sort: 'price-desc',
  });
  assert.ok(outerwear.length >= 1);
  assert.ok(outerwear.every((p) => p.category === 'Outerwear'));

  const searched = filterAndSortProducts(SEED_PRODUCTS, {
    search: 'Phi',
  });
  assert.ok(searched.length >= 1);
});

test('isValidEmail validates standard email strings', () => {
  assert.equal(isValidEmail('founder@phaneros.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});
