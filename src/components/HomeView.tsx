import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CurrencyCode, DiscoveryArticle, Product, SectionKey } from '../types/phaneros';
import { formatMoney, getProductTotalStock } from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface HomeViewProps {
  products: Product[];
  discoveries: DiscoveryArticle[];
  currency: CurrencyCode;
  onNavigate: (section: SectionKey) => void;
  onSelectProduct: (product: Product) => void;
  onSelectDiscovery: (article: DiscoveryArticle) => void;
}

const VENTURES_ROADMAP = [
  {
    code: '01',
    title: 'Fashion & Footwear',
    status: 'Active Flagship',
    detail: 'Architectural outerwear, heavyweight jersey forms, and Storm-welt footwear.',
  },
  {
    code: '02',
    title: 'Music & Sonic Direction',
    status: 'In Studio',
    detail: 'Original compositions, campaign soundtracks, and cultural listening rooms.',
  },
  {
    code: '03',
    title: 'Creative Arts & Film',
    status: 'Active Studio',
    detail: 'Editorial photography, short cinema, and movement direction.',
  },
  {
    code: '04',
    title: 'Architecture & Spatial Objects',
    status: 'Concept Phase',
    detail: 'Modular exhibition furniture, retail pavilions, and tactile home objects.',
  },
  {
    code: '05',
    title: 'Food & Botanical Beverages',
    status: 'Development',
    detail: 'West African botanical infusions and small-batch culinary packaging.',
  },
  {
    code: '06',
    title: 'Technology & Digital Products',
    status: 'In Architecture',
    detail: 'Design systems, commerce infrastructure, and creator utilities.',
  },
];

export function HomeView({
  products,
  discoveries,
  currency,
  onNavigate,
  onSelectProduct,
  onSelectDiscovery,
}: HomeViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const featuredDiscoveries = discoveries.slice(0, 2);

  const sectionReveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-24 pb-24">
      {/* Section 1: Cinematic Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] text-[#D4AF37] uppercase">
              <span>The Phaneros Order Ltd.</span>
              <span aria-hidden="true">·</span>
              <span>Port Harcourt</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
              THE INVISIBLE HAS BECOME INCREASINGLY INEVITABLE.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              <strong className="font-semibold text-white">PHANEROS!™ — Step Out. Be Seen.</strong>{' '}
              A multifunctional creative, commercial, and entrepreneurial universe where hidden convictions take physical form across fashion, discoveries, and enduring ventures.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-6 py-3.5 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] transition-colors cursor-pointer"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('forms')}
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Layers className="h-4 w-4 text-[#A37F3F]" aria-hidden="true" />
                <span>Explore Forms</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3 text-xs text-white/70">
              <div>
                <p className="font-semibold text-white">Awaken. Come Forth.</p>
                <p className="mt-1 text-white/55">Courage to be different. Power to be seen.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Nigeria & Worldwide</p>
                <p className="mt-1 text-white/55">NGN primary checkout with global DHL dispatch.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Phaneros says Go!</p>
                <p className="mt-1 text-white/55">The Unimaginable. The Unthinkable. Done.</p>
              </div>
            </div>
          </motion.div>

          {/* Gold Phi Emblem Centerpiece */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#A37F3F]/40 bg-[#123524]/55 p-5 shadow-2xl">
              <div className="aspect-square overflow-hidden rounded-xl border border-[#A37F3F]/30 bg-[#F7F5EE] p-7 flex items-center justify-center shadow-[inset_0_0_40px_rgba(163,127,63,0.12)]">
                <img
                  src="/assets/aistudio/Glossy_Gold_PHANEROS__Emblem_d38781ed.png"
                  alt="PHANEROS!™ Gold Phi Emblem and Official Wordmark"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_10px_24px_rgba(14,15,17,0.18)]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/80 px-1">
                <span>Official Insignia · Φ!</span>
                <button
                  type="button"
                  onClick={() => onNavigate('order')}
                  className="font-medium text-[#D4AF37] hover:underline cursor-pointer"
                >
                  Read The Order Manifesto
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Signal Cadence Strip */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-3">
          <div className="bg-[#0E0F11]/90 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-medium text-white/75">01. Red Signal</span>
            <span className="text-xs font-semibold text-[#E05A36]">Stop</span>
          </div>
          <div className="bg-[#0E0F11]/90 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-medium text-white/75">02. Amber Signal</span>
            <span className="text-xs font-semibold text-[#D4AF37]">Be Alert</span>
          </div>
          <div className="bg-[#123524]/85 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-medium text-white/85">03. Green Signal</span>
            <span className="text-xs font-bold text-white">Phanerooooo! — Go</span>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Apparel & Objects */}
      <motion.section
        {...sectionReveal}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
              Debut Commercial Release
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Pieces — Genesis Manifest
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View Full Storefront</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => {
            const totalStock = getProductTotalStock(product);
            const leadColor = product.colors[0];
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141716]/90 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#A37F3F]/50"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A37F3F]"
                >
                  <ProductVisual
                    silhouette={product.silhouette}
                    colorHex={leadColor?.hex ?? '#0E0F11'}
                    title={product.name}
                    imageUrl={product.imageUrl}
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-white/55">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.collection}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono-tabular text-sm font-semibold text-white">
                      {formatMoney(product.priceNgn, currency)}
                    </span>
                    <span className="text-xs text-white/60 tabular-nums">
                      {totalStock > 0 ? `${totalStock} in stock` : 'Sold Out'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </motion.section>

      {/* Section 3: Phaneros' Discoveries & Brand Philosophy */}
      <motion.section
        {...sectionReveal}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#A37F3F]/30 bg-[#123524]/75 p-8 backdrop-blur-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Philosophy & Manifestation</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl text-balance">
                You were made to stand out.
              </h2>
              <p className="text-sm leading-relaxed text-white/80">
                From the Greek <em>phanerōsis</em>—meaning disclosed, made visible, brought into light—Phaneros exists to turn unseen vision into unmistakable physical reality.
              </p>
              <p className="text-sm leading-relaxed text-white/75">
                Whether in tailored heavyweight silhouettes, original cultural works, or multi-industry ventures, every creation carries one mandate: Step Out. Be Seen.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('order')}
                className="rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-white/90 transition-colors cursor-pointer"
              >
                Explore The Phaneros Order
              </button>
              <button
                type="button"
                onClick={() => onNavigate('culture')}
                className="rounded-md border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Enter Culture
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#1F6E7A]">
                  Editorial Dispatch
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  PHANEROS&apos; DISCOVERIES.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discoveries')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-white cursor-pointer"
              >
                <span>All Discoveries</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {featuredDiscoveries.map((article) => (
                <article
                  key={article.id}
                  className="rounded-xl border border-white/10 bg-[#141716]/90 p-6 hover:border-[#A37F3F]/45 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-white/55">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectDiscovery(article)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:underline cursor-pointer"
                  >
                    <span>Read Discovery</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section 4: Multi-Industry Universe Architecture */}
      <motion.section
        {...sectionReveal}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
              Scalable Ecosystem
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              An Expanding Universe of Ventures
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Sparkles className="h-4 w-4 text-[#A37F3F]" aria-hidden="true" />
            <span>Fashion leads today; six industries share one infrastructure.</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VENTURES_ROADMAP.map((venture) => (
            <div
              key={venture.code}
              className="rounded-xl border border-white/10 bg-[#141716]/85 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tabular text-[#A37F3F]">{venture.code}</span>
                  <span className="text-white/55">{venture.status}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {venture.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {venture.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#141716]/95 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#A37F3F] mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white">
                Partner, collaborate, or enquire with The Phaneros Order Ltd.
              </p>
              <p className="text-xs text-white/65">
                Direct WhatsApp concierge, business commissions, and Nigerian & international fulfillment.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-white/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact The Order
          </button>
        </div>
      </motion.section>
    </div>
  );
}
