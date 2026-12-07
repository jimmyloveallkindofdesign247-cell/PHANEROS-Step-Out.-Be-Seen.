import { Lock, LogOut, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  CurrencyCode,
  DiscoveryArticle,
  DiscoveryCategory,
  EnquiryRecord,
  OrderRecord,
  OrderStatus,
  Product,
  ProductCategory,
  ProductSilhouette,
  PromoCode,
} from '../types/phaneros';
import {
  formatMoney,
  getProductTotalStock,
  ORDER_STATUS_SEQUENCE,
} from '../utils/commerce';

interface AdminViewProps {
  products: Product[];
  discoveries: DiscoveryArticle[];
  currency: CurrencyCode;
  adminToken: string | null;
  onSetAdminToken: (token: string | null) => void;
  onProductsUpdated: (products: Product[]) => void;
  onDiscoveriesUpdated: (discoveries: DiscoveryArticle[]) => void;
}

interface OverviewData {
  orders: OrderRecord[];
  promos: PromoCode[];
  enquiries: EnquiryRecord[];
  newsletterCount: number;
  metrics: {
    totalRevenueNgn: number;
    orderCount: number;
    productCount: number;
    discoveryCount: number;
  };
}

export function AdminView({
  products,
  discoveries,
  currency,
  adminToken,
  onSetAdminToken,
  onProductsUpdated,
  onDiscoveriesUpdated,
}: AdminViewProps) {
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<'products' | 'orders' | 'discoveries' | 'promos' | 'inbox'>('products');
  const [overview, setOverview] = useState<OverviewData | null>(null);

  // New product form
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState<ProductCategory>('Apparel');
  const [pCollection, setPCollection] = useState('Genesis Manifest');
  const [pPrice, setPPrice] = useState('65000');
  const [pSilhouette, setPSilhouette] = useState<ProductSilhouette>('tee');
  const [pDesc, setPDesc] = useState('');
  const [pStock, setPStock] = useState('8');
  const [pImageUrl, setPImageUrl] = useState('');
  const [formMsg, setFormMsg] = useState<string | null>(null);

  // New discovery form
  const [dTitle, setDTitle] = useState('');
  const [dSubtitle, setDSubtitle] = useState('');
  const [dCategory, setDCategory] = useState<DiscoveryCategory>('Concepts');
  const [dExcerpt, setDExcerpt] = useState('');
  const [dBody, setDBody] = useState('');

  // New promo form
  const [promoCode, setPromoCode] = useState('');
  const [promoPercent, setPromoPercent] = useState('10');

  useEffect(() => {
    fetch('/api/auth/status', {
      headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {},
    })
      .then((r) => r.json())
      .then((data: { needsSetup: boolean; authenticated: boolean }) => {
        setNeedsSetup(data.needsSetup);
        if (adminToken && !data.authenticated) {
          onSetAdminToken(null);
        }
      })
      .catch(() => setNeedsSetup(false));
  }, [adminToken, onSetAdminToken]);

  const loadOverview = async (token: string) => {
    const res = await fetch('/api/admin/overview', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = (await res.json()) as OverviewData;
      setOverview(data);
    }
  };

  useEffect(() => {
    if (adminToken) {
      loadOverview(adminToken);
    }
  }, [adminToken]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const endpoint = needsSetup ? '/api/auth/setup' : '/api/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'Authentication failed.');
      } else {
        setPasscode('');
        setNeedsSetup(false);
        onSetAdminToken(data.token);
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setFormMsg(null);
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        name: pName,
        category: pCategory,
        collection: pCollection,
        priceNgn: Number(pPrice),
        silhouette: pSilhouette,
        description: pDesc,
        initialStockPerSize: Number(pStock),
        imageUrl: pImageUrl.trim() || undefined,
      }),
    });
    const data = (await res.json()) as { products?: Product[]; error?: string };
    if (res.ok && data.products) {
      onProductsUpdated(data.products);
      setPName('');
      setPDesc('');
      setPImageUrl('');
      setFormMsg('Product added to live catalog.');
      loadOverview(adminToken);
    } else {
      setFormMsg(data.error ?? 'Could not save product.');
    }
  };

  const handleAdjustStock = async (productId: string, delta: number) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/products/${productId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ stockAdjustment: delta }),
    });
    const data = (await res.json()) as { products?: Product[] };
    if (res.ok && data.products) {
      onProductsUpdated(data.products);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/products/${productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const data = (await res.json()) as { products?: Product[] };
    if (res.ok && data.products) {
      onProductsUpdated(data.products);
      loadOverview(adminToken);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      loadOverview(adminToken);
    }
  };

  const handlePublishDiscovery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/discoveries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: dTitle,
        subtitle: dSubtitle,
        category: dCategory,
        excerpt: dExcerpt,
        bodyText: dBody,
      }),
    });
    const data = (await res.json()) as { discoveries?: DiscoveryArticle[] };
    if (res.ok && data.discoveries) {
      onDiscoveriesUpdated(data.discoveries);
      setDTitle('');
      setDSubtitle('');
      setDExcerpt('');
      setDBody('');
      loadOverview(adminToken);
    }
  };

  const handleDeleteDiscovery = async (id: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/discoveries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const data = (await res.json()) as { discoveries?: DiscoveryArticle[] };
    if (res.ok && data.discoveries) {
      onDiscoveriesUpdated(data.discoveries);
    }
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/promos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ code: promoCode, discountPercent: Number(promoPercent) }),
    });
    if (res.ok) {
      setPromoCode('');
      loadOverview(adminToken);
    }
  };

  const handleTogglePromo = async (code: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/promos/${encodeURIComponent(code)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      loadOverview(adminToken);
    }
  };

  if (!adminToken) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <div className="rounded-xl border border-white/15 bg-[#141716]/95 p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>The Phaneros Order · Operations</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            {needsSetup ? 'Initialize Admin Passcode' : 'Admin Studio Sign In'}
          </h1>
          <p className="text-xs leading-relaxed text-white/70">
            {needsSetup
              ? 'First-time setup: choose a secure admin passphrase (6+ characters) to lock product, order, and editorial management.'
              : 'Enter the studio admin passphrase to manage products, inventory, orders, and discoveries.'}
          </p>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-xs font-medium text-white/75 mb-1.5">
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={6}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs text-[#E05A36]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-md bg-[#A37F3F] py-2.5 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
            >
              {authLoading
                ? 'Verifying...'
                : needsSetup
                  ? 'Claim Admin Studio'
                  : 'Unlock Admin Studio'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
            Operations Console
          </p>
          <h1 className="font-display text-3xl font-extrabold text-white">
            PHANEROS!™ Admin Studio
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onSetAdminToken(null)}
          className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#141716] px-4 py-2 text-xs font-semibold text-white hover:border-[#E05A36] cursor-pointer self-start"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Live Metrics */}
      {overview && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#141716]/90 p-5">
            <p className="text-xs text-white/60">Recorded Revenue</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-[#D4AF37]">
              {formatMoney(overview.metrics.totalRevenueNgn, currency)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#141716]/90 p-5">
            <p className="text-xs text-white/60">Orders Processed</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-white">
              {overview.metrics.orderCount}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#141716]/90 p-5">
            <p className="text-xs text-white/60">Active Products</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-white">
              {products.length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#141716]/90 p-5">
            <p className="text-xs text-white/60">Newsletter Subscribers</p>
            <p className="mt-1 font-mono-tabular text-xl font-bold text-white">
              {overview.newsletterCount}
            </p>
          </div>
        </div>
      )}

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {(
          [
            ['products', 'Products & Inventory'],
            ['orders', 'Orders'],
            ['discoveries', 'Discoveries'],
            ['promos', 'Promo Codes'],
            ['inbox', 'Enquiries'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-md px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === key
                ? 'bg-[#A37F3F] text-[#0E0F11]'
                : 'border border-white/15 bg-[#141716] text-white/75 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab 1: Products */}
      {tab === 'products' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddProduct}
            className="lg:col-span-5 rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-[#A37F3F]" aria-hidden="true" />
              <span>Add Product</span>
            </h2>
            {formMsg && <p className="text-xs text-[#D4AF37]">{formMsg}</p>}
            <div>
              <label htmlFor="adm-pname" className="block text-xs text-white/70 mb-1">
                Product Name
              </label>
              <input
                id="adm-pname"
                required
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="adm-pcat" className="block text-xs text-white/70 mb-1">
                  Category
                </label>
                <select
                  id="adm-pcat"
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value as ProductCategory)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
                >
                  <option value="Apparel">Apparel</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>
              <div>
                <label htmlFor="adm-psil" className="block text-xs text-white/70 mb-1">
                  Form Silhouette
                </label>
                <select
                  id="adm-psil"
                  value={pSilhouette}
                  onChange={(e) => setPSilhouette(e.target.value as ProductSilhouette)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
                >
                  <option value="tee">Tee</option>
                  <option value="trench">Trench</option>
                  <option value="hoodie">Hoodie</option>
                  <option value="trouser">Trouser</option>
                  <option value="boot">Boot</option>
                  <option value="cap">Cap</option>
                  <option value="tote">Tote</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="adm-pprice" className="block text-xs text-white/70 mb-1">
                  Price (NGN)
                </label>
                <input
                  id="adm-pprice"
                  type="number"
                  min={1000}
                  required
                  value={pPrice}
                  onChange={(e) => setPPrice(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label htmlFor="adm-pstock" className="block text-xs text-white/70 mb-1">
                  Initial Stock / Size
                </label>
                <input
                  id="adm-pstock"
                  type="number"
                  min={1}
                  required
                  value={pStock}
                  onChange={(e) => setPStock(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <div>
              <label htmlFor="adm-pcol" className="block text-xs text-white/70 mb-1">
                Collection
              </label>
              <input
                id="adm-pcol"
                required
                value={pCollection}
                onChange={(e) => setPCollection(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label htmlFor="adm-pimg" className="block text-xs text-white/70 mb-1">
                Image URL (Optional)
              </label>
              <input
                id="adm-pimg"
                value={pImageUrl}
                onChange={(e) => setPImageUrl(e.target.value)}
                placeholder="/assets/... or https://..."
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label htmlFor="adm-pdesc" className="block text-xs text-white/70 mb-1">
                Description
              </label>
              <textarea
                id="adm-pdesc"
                rows={3}
                required
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#A37F3F] py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
            >
              Publish Product
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#141716]/90 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{product.name}</p>
                  <p className="text-xs text-white/60 tabular-nums">
                    {product.category} · {formatMoney(product.priceNgn, currency)} ·{' '}
                    {getProductTotalStock(product)} units
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAdjustStock(product.id, 5)}
                    className="rounded border border-white/15 bg-[#0E0F11] px-2.5 py-1.5 text-xs text-white hover:border-[#A37F3F] cursor-pointer"
                  >
                    +5 Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(product.id)}
                    aria-label={`Delete ${product.name}`}
                    className="rounded border border-white/15 p-1.5 text-white/60 hover:text-[#E05A36] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Orders */}
      {tab === 'orders' && overview && (
        <div className="space-y-4">
          {overview.orders.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-[#141716]/90 p-8 text-center text-sm text-white/65">
              No orders recorded yet. Complete a storefront checkout to test live order management.
            </p>
          ) : (
            overview.orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-white/10 bg-[#141716]/90 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="font-mono-tabular text-sm font-bold text-[#D4AF37]">
                    {order.reference} · {formatMoney(order.totalNgn, currency)}
                  </p>
                  <p className="text-xs text-white/80">
                    {order.customer.fullName} ({order.customer.email}) — {order.customer.city},{' '}
                    {order.customer.country}
                  </p>
                  <p className="text-xs text-white/55">
                    {order.items.map((i) => `${i.quantity}x ${i.productName}`).join(', ')}
                  </p>
                </div>
                <div>
                  <label htmlFor={`status-${order.id}`} className="sr-only">
                    Order status for {order.reference}
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
                  >
                    {ORDER_STATUS_SEQUENCE.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Discoveries */}
      {tab === 'discoveries' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handlePublishDiscovery}
            className="lg:col-span-5 rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Publish Discovery
            </h2>
            <input
              required
              placeholder="Article Title"
              value={dTitle}
              onChange={(e) => setDTitle(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            />
            <input
              required
              placeholder="Subtitle"
              value={dSubtitle}
              onChange={(e) => setDSubtitle(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            />
            <select
              value={dCategory}
              onChange={(e) => setDCategory(e.target.value as DiscoveryCategory)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            >
              <option value="Concepts">Concepts</option>
              <option value="Campaigns">Campaigns</option>
              <option value="Materials">Materials</option>
              <option value="Stories">Stories</option>
            </select>
            <textarea
              required
              rows={2}
              placeholder="Short editorial excerpt"
              value={dExcerpt}
              onChange={(e) => setDExcerpt(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            />
            <textarea
              required
              rows={4}
              placeholder="Full article paragraphs"
              value={dBody}
              onChange={(e) => setDBody(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[#A37F3F] py-2.5 text-xs font-semibold text-[#0E0F11] cursor-pointer"
            >
              Publish Discovery
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {discoveries.map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141716]/90 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{article.title}</p>
                  <p className="text-xs text-white/55">
                    {article.category} · {article.publishedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteDiscovery(article.id)}
                  aria-label={`Delete ${article.title}`}
                  className="text-white/55 hover:text-[#E05A36] p-1 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Promos */}
      {tab === 'promos' && overview && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreatePromo}
            className="lg:col-span-4 rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-lg font-bold text-white">Create Promo Code</h2>
            <input
              required
              placeholder="CODE (e.g. LAGOS20)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs uppercase text-white"
            />
            <input
              type="number"
              min={1}
              max={80}
              required
              value={promoPercent}
              onChange={(e) => setPromoPercent(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[#A37F3F] py-2.5 text-xs font-semibold text-[#0E0F11] cursor-pointer"
            >
              Add Promo Code
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {overview.promos.map((p) => (
              <div
                key={p.code}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141716]/90 p-4"
              >
                <div>
                  <p className="font-mono-tabular text-sm font-bold text-white">
                    {p.code} · {p.discountPercent}% off
                  </p>
                  <p className="text-xs text-white/60">{p.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePromo(p.code)}
                  className={`rounded px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    p.active
                      ? 'bg-[#123524] text-white'
                      : 'bg-white/10 text-white/50'
                  }`}
                >
                  {p.active ? 'Active' : 'Paused'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Enquiries */}
      {tab === 'inbox' && overview && (
        <div className="space-y-3">
          {overview.enquiries.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-[#141716]/90 p-8 text-center text-sm text-white/65">
              No incoming enquiries yet.
            </p>
          ) : (
            overview.enquiries.map((enq) => (
              <div
                key={enq.id}
                className="rounded-xl border border-white/10 bg-[#141716]/90 p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#D4AF37]">
                    {enq.enquiryType} — {enq.name}
                  </span>
                  <span className="text-white/55">{enq.email}</span>
                </div>
                <p className="text-sm text-white/80">{enq.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
