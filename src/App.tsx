import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { AdminView } from './components/AdminView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ContactView } from './components/ContactView';
import { CultureView } from './components/CultureView';
import { DiscoveriesView } from './components/DiscoveriesView';
import { FluidBackground } from './components/FluidBackground';
import { Footer } from './components/Footer';
import { FormsView } from './components/FormsView';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { OrderView } from './components/OrderView';
import { ProductModal } from './components/ProductModal';
import { ShopView } from './components/ShopView';
import {
  SEED_DISCOVERIES,
  SEED_FORMS,
  SEED_PRODUCTS,
  SEED_PROMOS,
} from './data/seed';
import type {
  CartItem,
  CurrencyCode,
  DiscoveryArticle,
  FormBlueprint,
  OrderRecord,
  Product,
  PromoCode,
  SectionKey,
  ShippingZoneId,
} from './types/phaneros';

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<SectionKey>('home');
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [forms, setForms] = useState<FormBlueprint[]>(SEED_FORMS);
  const [discoveries, setDiscoveries] = useState<DiscoveryArticle[]>(SEED_DISCOVERIES);
  const [promos, setPromos] = useState<PromoCode[]>(SEED_PROMOS);

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('phaneros_currency');
      if (saved === 'USD' || saved === 'GBP' || saved === 'NGN') return saved;
    } catch {
      // ignore storage failure
    }
    return 'NGN';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('phaneros_cart');
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('phaneros_wishlist');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [shippingZone, setShippingZone] = useState<ShippingZoneId>('lagos');
  const [promoCodeInput, setPromoCodeInput] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedDiscovery, setSelectedDiscovery] = useState<DiscoveryArticle | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [lastOrderRef, setLastOrderRef] = useState('');

  // Admin auth token held strictly in memory
  const [adminToken, setAdminToken] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/catalog')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            products?: Product[];
            forms?: FormBlueprint[];
            discoveries?: DiscoveryArticle[];
            activePromoDescriptions?: PromoCode[];
          } | null
        ) => {
          if (!data) return;
          if (Array.isArray(data.products)) setProducts(data.products);
          if (Array.isArray(data.forms)) setForms(data.forms);
          if (Array.isArray(data.discoveries)) setDiscoveries(data.discoveries);
          if (Array.isArray(data.activePromoDescriptions)) {
            setPromos(
              data.activePromoDescriptions.map((p) => ({
                ...p,
                active: true,
              }))
            );
          }
        }
      )
      .catch(() => {
        // retain seed state cleanly
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('phaneros_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('phaneros_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('phaneros_currency', currency);
    } catch {
      // ignore
    }
  }, [currency]);

  const navigateTo = (section: SectionKey) => {
    setActiveSection(section);
    if (section !== 'discoveries') {
      setSelectedDiscovery(null);
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (incoming: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === incoming.productId &&
          item.colorName === incoming.colorName &&
          item.size === incoming.size
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + incoming.quantity,
        };
        return updated;
      }
      return [...prev, incoming];
    });
  };

  const handleUpdateCartQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const target = next[index];
      if (!target) return prev;
      const newQty = target.quantity + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...target, quantity: newQty };
      }
      return next;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOrderCompleted = (order: OrderRecord, updatedProducts: Product[]) => {
    setCart([]);
    setPromoCodeInput('');
    setProducts(updatedProducts);
    setLastOrderRef(order.reference);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#0E0F11] text-white flex flex-col">
      <FluidBackground activeSection={activeSection} />

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && (
              <HomeView
                products={products}
                discoveries={discoveries}
                currency={currency}
                onNavigate={navigateTo}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onSelectDiscovery={(article) => {
                  setSelectedDiscovery(article);
                  navigateTo('discoveries');
                }}
              />
            )}

            {activeSection === 'shop' && (
              <ShopView
                products={products}
                currency={currency}
                onChangeCurrency={setCurrency}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onOpenTracking={() => setTrackingOpen(true)}
              />
            )}

            {activeSection === 'forms' && (
              <FormsView
                forms={forms}
                products={products}
                currency={currency}
                onSelectProduct={(p) => setSelectedProduct(p)}
              />
            )}

            {activeSection === 'discoveries' && (
              <DiscoveriesView
                discoveries={discoveries}
                products={products}
                selectedArticle={selectedDiscovery}
                onSelectArticle={setSelectedDiscovery}
                onSelectProduct={(p) => setSelectedProduct(p)}
              />
            )}

            {activeSection === 'order' && <OrderView onNavigate={navigateTo} />}

            {activeSection === 'culture' && <CultureView />}

            {activeSection === 'contact' && <ContactView />}

            {activeSection === 'admin' && (
              <AdminView
                products={products}
                discoveries={discoveries}
                currency={currency}
                adminToken={adminToken}
                onSetAdminToken={setAdminToken}
                onProductsUpdated={setProducts}
                onDiscoveriesUpdated={setDiscoveries}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenTracking={() => setTrackingOpen(true)}
      />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          currency={currency}
          isSaved={wishlistIds.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        currency={currency}
        shippingZone={shippingZone}
        promoCodeInput={promoCodeInput}
        promos={promos}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onChangeShippingZone={setShippingZone}
        onApplyPromoCode={setPromoCodeInput}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        currency={currency}
        shippingZone={shippingZone}
        promoCode={promoCodeInput}
        promos={promos}
        onClose={() => setCheckoutOpen(false)}
        onOrderCompleted={handleOrderCompleted}
      />

      <OrderTrackingModal
        open={trackingOpen}
        currency={currency}
        initialReference={lastOrderRef}
        onClose={() => setTrackingOpen(false)}
      />
    </div>
  );
}
