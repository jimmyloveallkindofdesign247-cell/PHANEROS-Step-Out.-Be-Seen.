import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { SEED_DISCOVERIES, SEED_FORMS, SEED_PRODUCTS, SEED_PROMOS } from './src/data/seed';
import type {
  CartItem,
  CurrencyCode,
  CustomerDetails,
  DiscoveryArticle,
  EnquiryRecord,
  FormBlueprint,
  NewsletterRecord,
  OrderRecord,
  OrderStatus,
  PaymentProvider,
  Product,
  PromoCode,
  ShippingZoneId,
} from './src/types/phaneros';
import {
  calculateCartTotals,
  getVariantStock,
  isValidEmail,
  ORDER_STATUS_SEQUENCE,
  SHIPPING_ZONES,
} from './src/utils/commerce';

interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface StoreData {
  products: Product[];
  forms: FormBlueprint[];
  discoveries: DiscoveryArticle[];
  promos: PromoCode[];
  orders: OrderRecord[];
  enquiries: EnquiryRecord[];
  newsletter: NewsletterRecord[];
  adminCredential: AdminCredential | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      products: SEED_PRODUCTS,
      forms: SEED_FORMS,
      discoveries: SEED_DISCOVERIES,
      promos: SEED_PROMOS,
      orders: [],
      enquiries: [],
      newsletter: [],
      adminCredential: null,
    };
    saveStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      products: Array.isArray(parsed.products) ? parsed.products : SEED_PRODUCTS,
      forms: Array.isArray(parsed.forms) ? parsed.forms : SEED_FORMS,
      discoveries: Array.isArray(parsed.discoveries) ? parsed.discoveries : SEED_DISCOVERIES,
      promos: Array.isArray(parsed.promos) ? parsed.promos : SEED_PROMOS,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
      adminCredential: parsed.adminCredential ?? null,
    };
  } catch {
    const fallback: StoreData = {
      products: SEED_PRODUCTS,
      forms: SEED_FORMS,
      discoveries: SEED_DISCOVERIES,
      promos: SEED_PROMOS,
      orders: [],
      enquiries: [],
      newsletter: [],
      adminCredential: null,
    };
    saveStore(fallback);
    return fallback;
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

let store: StoreData = ensureStore();

function hashPasscode(passcode: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPasscode(passcode: string, cred: AdminCredential): boolean {
  const candidate = crypto.scryptSync(passcode, cred.salt, 64);
  const stored = Buffer.from(cred.hash, 'hex');
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function issueToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 1000 * 60 * 60 * 12,
      jti: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyToken(token)) {
    res.status(401).json({ error: 'Invalid or expired admin session' });
    return;
  }
  next();
}

function sanitizeImageUrl(url: unknown): string | undefined {
  if (typeof url !== 'string') return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/assets/')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Public Catalog
  app.get('/api/catalog', (_req, res) => {
    res.json({
      products: store.products,
      forms: store.forms,
      discoveries: store.discoveries,
      activePromoDescriptions: store.promos
        .filter((p) => p.active)
        .map((p) => ({ code: p.code, discountPercent: p.discountPercent, description: p.description })),
    });
  });

  // Public Promo Check
  app.post('/api/promos/validate', (req, res) => {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';
    const found = store.promos.find((p) => p.active && p.code.toUpperCase() === code);
    if (!found) {
      res.status(404).json({ error: 'Promo code is invalid or inactive' });
      return;
    }
    res.json({ promo: found });
  });

  // Public Checkout & Order Creation
  app.post('/api/orders', (req, res) => {
    const body = req.body ?? {};
    const customer = body.customer as Partial<CustomerDetails> | undefined;
    const rawItems = Array.isArray(body.items) ? (body.items as Partial<CartItem>[]) : [];
    const shippingZone = body.shippingZone as ShippingZoneId;
    const paymentProvider = body.paymentProvider as PaymentProvider;
    const promoCodeInput = typeof body.promoCode === 'string' ? body.promoCode : '';
    const currencyPaid: CurrencyCode =
      body.currency === 'USD' || body.currency === 'GBP' ? body.currency : 'NGN';

    if (
      !customer ||
      typeof customer.fullName !== 'string' ||
      customer.fullName.trim().length < 2 ||
      typeof customer.email !== 'string' ||
      !isValidEmail(customer.email) ||
      typeof customer.phone !== 'string' ||
      customer.phone.trim().length < 7 ||
      typeof customer.address !== 'string' ||
      customer.address.trim().length < 5 ||
      typeof customer.city !== 'string' ||
      customer.city.trim().length < 2 ||
      typeof customer.stateOrRegion !== 'string' ||
      customer.stateOrRegion.trim().length < 2 ||
      typeof customer.country !== 'string' ||
      customer.country.trim().length < 2
    ) {
      res.status(400).json({ error: 'Please complete all required shipping details with a valid email and phone number.' });
      return;
    }

    if (!SHIPPING_ZONES[shippingZone]) {
      res.status(400).json({ error: 'Invalid shipping zone selected.' });
      return;
    }

    if (!['paystack', 'flutterwave', 'pod_lagos'].includes(paymentProvider)) {
      res.status(400).json({ error: 'Unsupported payment method selected.' });
      return;
    }

    if (paymentProvider === 'pod_lagos' && shippingZone !== 'lagos') {
      res.status(400).json({ error: 'Pay on Delivery is only available for Lagos Courier orders.' });
      return;
    }

    if (rawItems.length === 0) {
      res.status(400).json({ error: 'Your shopping bag is empty.' });
      return;
    }

    // Reconstruct authoritative line items from store catalog & validate stock
    const verifiedItems: CartItem[] = [];
    for (const entry of rawItems) {
      const productId = typeof entry.productId === 'string' ? entry.productId : '';
      const colorName = typeof entry.colorName === 'string' ? entry.colorName : '';
      const size = typeof entry.size === 'string' ? entry.size : '';
      const qty = typeof entry.quantity === 'number' && Number.isInteger(entry.quantity) ? entry.quantity : 0;

      if (!productId || !colorName || !size || qty <= 0 || qty > 20) {
        res.status(400).json({ error: 'Invalid item or quantity in bag.' });
        return;
      }

      const product = store.products.find((p) => p.id === productId);
      if (!product) {
        res.status(400).json({ error: 'One or more products are no longer available.' });
        return;
      }

      const available = getVariantStock(product, colorName, size);
      if (available < qty) {
        res.status(409).json({
          error: `Insufficient stock for ${product.name} (${colorName} · ${size}). Available: ${available}.`,
        });
        return;
      }

      const colorObj = product.colors.find((c) => c.name === colorName)!;
      verifiedItems.push({
        productId: product.id,
        productName: product.name,
        collection: product.collection,
        silhouette: product.silhouette,
        imageUrl: product.imageUrl,
        colorName: colorObj.name,
        colorHex: colorObj.hex,
        size,
        unitPriceNgn: product.priceNgn,
        quantity: qty,
      });
    }

    // Decrement stock
    for (const item of verifiedItems) {
      const product = store.products.find((p) => p.id === item.productId)!;
      const color = product.colors.find((c) => c.name === item.colorName)!;
      color.stockBySize[item.size] = Math.max(0, (color.stockBySize[item.size] ?? 0) - item.quantity);
    }

    const totals = calculateCartTotals(verifiedItems, shippingZone, promoCodeInput, store.promos);
    const refSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const order: OrderRecord = {
      id: crypto.randomUUID(),
      reference: `PHN-${refSuffix}`,
      customer: {
        fullName: customer.fullName.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        stateOrRegion: customer.stateOrRegion.trim(),
        country: customer.country.trim(),
      },
      items: verifiedItems.map((it) => ({
        productId: it.productId,
        productName: it.productName,
        colorName: it.colorName,
        size: it.size,
        unitPriceNgn: it.unitPriceNgn,
        quantity: it.quantity,
      })),
      shippingZone,
      paymentProvider,
      promoCode: totals.appliedPromo?.code,
      subtotalNgn: totals.subtotalNgn,
      discountNgn: totals.discountNgn,
      shippingFeeNgn: totals.shippingFeeNgn,
      totalNgn: totals.totalNgn,
      currencyPaid,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    store.orders.unshift(order);
    saveStore(store);

    res.status(201).json({ order, products: store.products });
  });

  // Public Order Tracking (requires exact reference + email match)
  app.get('/api/orders/track', (req, res) => {
    const reference = typeof req.query.ref === 'string' ? req.query.ref.trim().toUpperCase() : '';
    const email = typeof req.query.email === 'string' ? req.query.email.trim().toLowerCase() : '';

    if (!reference || !email) {
      res.status(400).json({ error: 'Provide both an order reference and email address.' });
      return;
    }

    const order = store.orders.find(
      (o) => o.reference.toUpperCase() === reference && o.customer.email.toLowerCase() === email
    );

    if (!order) {
      res.status(404).json({ error: 'No matching order found. Verify your reference and email.' });
      return;
    }

    res.json({ order });
  });

  // Public Enquiries
  app.post('/api/enquiries', (req, res) => {
    const { name, email, phone, enquiryType, message } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof email !== 'string' ||
      !isValidEmail(email) ||
      !['Business', 'Collaboration', 'Customer Support'].includes(enquiryType) ||
      typeof message !== 'string' ||
      message.trim().length < 10
    ) {
      res.status(400).json({
        error: 'Please enter your name, a valid email, enquiry category, and a detailed message (at least 10 characters).',
      });
      return;
    }

    const record: EnquiryRecord = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: typeof phone === 'string' ? phone.trim() : undefined,
      enquiryType,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    store.enquiries.unshift(record);
    saveStore(store);
    res.status(201).json({ enquiry: record });
  });

  // Public Newsletter
  app.post('/api/newsletter', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    const exists = store.newsletter.some((n) => n.email === email);
    if (!exists) {
      store.newsletter.unshift({
        id: crypto.randomUUID(),
        email,
        createdAt: new Date().toISOString(),
      });
      saveStore(store);
    }
    res.status(201).json({ subscribed: true, email });
  });

  // Admin Auth Status & First-Run Setup / Login
  app.get('/api/auth/status', (req, res) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    const needsSetup = !envConfigured && store.adminCredential === null;
    const authHeader = req.headers.authorization;
    const authenticated = Boolean(
      authHeader && authHeader.startsWith('Bearer ') && verifyToken(authHeader.slice(7).trim())
    );
    res.json({ needsSetup, envConfigured, authenticated });
  });

  app.post('/api/auth/setup', (req, res) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    if (envConfigured || store.adminCredential !== null) {
      res.status(403).json({ error: 'Admin passcode is already configured.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (passcode.trim().length < 6) {
      res.status(400).json({ error: 'Passcode must be at least 6 characters.' });
      return;
    }
    const hashed = hashPasscode(passcode);
    store.adminCredential = {
      salt: hashed.salt,
      hash: hashed.hash,
      claimedAt: new Date().toISOString(),
    };
    saveStore(store);
    res.status(201).json({ token: issueToken() });
  });

  app.post('/api/auth/login', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!passcode) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      if (!verifyEnvPasscode(passcode, envPass)) {
        res.status(401).json({ error: 'Incorrect passcode.' });
        return;
      }
      res.json({ token: issueToken() });
      return;
    }
    if (!store.adminCredential) {
      res.status(400).json({ error: 'Admin passcode has not been initialized yet.' });
      return;
    }
    if (!verifyPasscode(passcode, store.adminCredential)) {
      res.status(401).json({ error: 'Incorrect passcode.' });
      return;
    }
    res.json({ token: issueToken() });
  });

  // Protected Admin Routes
  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const totalRevenueNgn = store.orders.reduce((sum, o) => sum + o.totalNgn, 0);
    res.json({
      orders: store.orders,
      promos: store.promos,
      enquiries: store.enquiries,
      newsletterCount: store.newsletter.length,
      newsletter: store.newsletter,
      metrics: {
        totalRevenueNgn,
        orderCount: store.orders.length,
        productCount: store.products.length,
        discoveryCount: store.discoveries.length,
      },
    });
  });

  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const category = body.category;
    const collection = typeof body.collection === 'string' ? body.collection.trim() : '';
    const priceNgn = Number(body.priceNgn);
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const materialSpec = typeof body.materialSpec === 'string' ? body.materialSpec.trim() : '';
    const formNotes = typeof body.formNotes === 'string' ? body.formNotes.trim() : '';
    const silhouette = ['trench', 'tee', 'trouser', 'hoodie', 'boot', 'cap', 'tote'].includes(body.silhouette)
      ? body.silhouette
      : 'tee';

    if (
      name.length < 2 ||
      !['Apparel', 'Outerwear', 'Footwear', 'Accessories'].includes(category) ||
      collection.length < 2 ||
      !Number.isFinite(priceNgn) ||
      priceNgn <= 0 ||
      description.length < 5
    ) {
      res.status(400).json({ error: 'Invalid product details supplied.' });
      return;
    }

    const sizes: string[] = Array.isArray(body.sizes) && body.sizes.length > 0
      ? body.sizes.map((s: unknown) => String(s).trim()).filter(Boolean)
      : ['S', 'M', 'L', 'XL'];

    const stockPerSize = Math.max(0, Math.min(500, Math.floor(Number(body.initialStockPerSize ?? 5))));
    const colorName = typeof body.colorName === 'string' && body.colorName.trim() ? body.colorName.trim() : 'Rich Black';
    const colorHex = typeof body.colorHex === 'string' && /^#[0-9A-Fa-f]{6}$/.test(body.colorHex)
      ? body.colorHex
      : '#0E0F11';

    const stockBySize: Record<string, number> = {};
    for (const s of sizes) {
      stockBySize[s] = stockPerSize;
    }

    const newProduct: Product = {
      id: `phn-${crypto.randomBytes(3).toString('hex')}`,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name,
      category,
      collection,
      priceNgn: Math.round(priceNgn),
      silhouette,
      imageUrl: sanitizeImageUrl(body.imageUrl),
      description,
      formNotes: formNotes || 'Tailored within the Phaneros structural proportion system.',
      materialSpec: materialSpec || 'Curated heavyweight architectural textile',
      sizes,
      colors: [{ name: colorName, hex: colorHex, stockBySize }],
      featured: Boolean(body.featured),
      createdAt: new Date().toISOString(),
    };

    store.products.unshift(newProduct);
    saveStore(store);
    res.status(201).json({ product: newProduct, products: store.products });
  });

  app.patch('/api/admin/products/:id', requireAdmin, (req, res) => {
    const product = store.products.find((p) => p.id === req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    const body = req.body ?? {};
    if (typeof body.priceNgn === 'number' && Number.isFinite(body.priceNgn) && body.priceNgn > 0) {
      product.priceNgn = Math.round(body.priceNgn);
    }
    if (typeof body.featured === 'boolean') {
      product.featured = body.featured;
    }
    if (typeof body.stockAdjustment === 'number' && Number.isInteger(body.stockAdjustment)) {
      const targetColor = product.colors[0];
      if (targetColor) {
        for (const sz of Object.keys(targetColor.stockBySize)) {
          targetColor.stockBySize[sz] = Math.max(0, targetColor.stockBySize[sz] + body.stockAdjustment);
        }
      }
    }
    if (body.imageUrl !== undefined) {
      product.imageUrl = sanitizeImageUrl(body.imageUrl);
    }
    saveStore(store);
    res.json({ product, products: store.products });
  });

  app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    const before = store.products.length;
    store.products = store.products.filter((p) => p.id !== req.params.id);
    if (store.products.length === before) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    saveStore(store);
    res.json({ products: store.products });
  });

  app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const order = store.orders.find((o) => o.id === req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    const status = req.body?.status as OrderStatus;
    if (!ORDER_STATUS_SEQUENCE.includes(status)) {
      res.status(400).json({ error: 'Invalid order status.' });
      return;
    }
    order.status = status;
    saveStore(store);
    res.json({ order, orders: store.orders });
  });

  app.post('/api/admin/discoveries', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const subtitle = typeof body.subtitle === 'string' ? body.subtitle.trim() : '';
    const category = body.category;
    const excerpt = typeof body.excerpt === 'string' ? body.excerpt.trim() : '';
    const rawBody = typeof body.bodyText === 'string' ? body.bodyText.trim() : '';
    const relatedVenture = typeof body.relatedVenture === 'string' ? body.relatedVenture.trim() : 'The Phaneros Order';

    if (
      title.length < 3 ||
      subtitle.length < 5 ||
      !['Concepts', 'Campaigns', 'Materials', 'Stories'].includes(category) ||
      excerpt.length < 10 ||
      rawBody.length < 15
    ) {
      res.status(400).json({ error: 'Please complete all editorial discovery fields.' });
      return;
    }

    const article: DiscoveryArticle = {
      id: `disc-${crypto.randomBytes(3).toString('hex')}`,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      title,
      subtitle,
      category,
      publishedAt: new Date().toISOString().slice(0, 10),
      readTime: `${Math.max(2, Math.ceil(rawBody.split(/\s+/).length / 160))} min read`,
      excerpt,
      body: rawBody.split(/\n+/).map((p: string) => p.trim()).filter(Boolean),
      relatedVenture,
      accentHex: '#A37F3F',
      featured: Boolean(body.featured),
    };

    store.discoveries.unshift(article);
    saveStore(store);
    res.status(201).json({ article, discoveries: store.discoveries });
  });

  app.delete('/api/admin/discoveries/:id', requireAdmin, (req, res) => {
    const before = store.discoveries.length;
    store.discoveries = store.discoveries.filter((d) => d.id !== req.params.id);
    if (store.discoveries.length === before) {
      res.status(404).json({ error: 'Discovery not found.' });
      return;
    }
    saveStore(store);
    res.json({ discoveries: store.discoveries });
  });

  app.post('/api/admin/promos', requireAdmin, (req, res) => {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';
    const discountPercent = Number(req.body?.discountPercent);
    const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';

    if (code.length < 3 || !Number.isFinite(discountPercent) || discountPercent < 1 || discountPercent > 80) {
      res.status(400).json({ error: 'Provide a promo code (3+ chars) and discount between 1% and 80%.' });
      return;
    }

    const existing = store.promos.find((p) => p.code.toUpperCase() === code);
    if (existing) {
      res.status(409).json({ error: 'A promo code with that name already exists.' });
      return;
    }

    const promo: PromoCode = {
      code,
      discountPercent: Math.round(discountPercent),
      active: true,
      description: description || `${Math.round(discountPercent)}% promotional allocation`,
    };
    store.promos.unshift(promo);
    saveStore(store);
    res.status(201).json({ promos: store.promos });
  });

  app.patch('/api/admin/promos/:code', requireAdmin, (req, res) => {
    const targetCode = req.params.code.trim().toUpperCase();
    const promo = store.promos.find((p) => p.code.toUpperCase() === targetCode);
    if (!promo) {
      res.status(404).json({ error: 'Promo code not found.' });
      return;
    }
    promo.active = !promo.active;
    saveStore(store);
    res.json({ promos: store.promos });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`PHANEROS!™ server listening on http://localhost:${port}`);
  });
}

startServer();
