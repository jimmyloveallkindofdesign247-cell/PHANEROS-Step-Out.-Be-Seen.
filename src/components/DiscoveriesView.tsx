import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import type {
  DiscoveryArticle,
  DiscoveryCategory,
  Product,
} from '../types/phaneros';

interface DiscoveriesViewProps {
  discoveries: DiscoveryArticle[];
  products: Product[];
  selectedArticle: DiscoveryArticle | null;
  onSelectArticle: (article: DiscoveryArticle | null) => void;
  onSelectProduct: (product: Product) => void;
}

const DISCOVERY_CATEGORIES: (DiscoveryCategory | 'All')[] = [
  'All',
  'Concepts',
  'Campaigns',
  'Materials',
  'Stories',
];

export function DiscoveriesView({
  discoveries,
  products,
  selectedArticle,
  onSelectArticle,
  onSelectProduct,
}: DiscoveriesViewProps) {
  const [filter, setFilter] = useState<DiscoveryCategory | 'All'>('All');

  if (selectedArticle) {
    const relatedProduct = selectedArticle.relatedProductId
      ? products.find((p) => p.id === selectedArticle.relatedProductId)
      : undefined;

    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to PHANEROS&apos; DISCOVERIES.</span>
        </button>

        <header className="space-y-4 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <span className="text-[#D4AF37] font-semibold">{selectedArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.relatedVenture}</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl text-balance">
            {selectedArticle.title}
          </h1>
          <p className="text-base leading-relaxed text-white/75">
            {selectedArticle.subtitle}
          </p>
        </header>

        <div className="space-y-5 text-base leading-relaxed text-white/85">
          {selectedArticle.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {relatedProduct && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#A37F3F]/35 bg-[#123524]/60 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                Connected Commercial Piece
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {relatedProduct.name}
              </p>
              <p className="text-xs text-white/70">{relatedProduct.collection}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectProduct(relatedProduct)}
              className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-5 py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer whitespace-nowrap"
            >
              <span>Inspect in Storefront</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </article>
    );
  }

  const visible =
    filter === 'All'
      ? discoveries
      : discoveries.filter((d) => d.category === filter);

  const lead = visible[0];
  const rest = visible.slice(1);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#1F6E7A]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Ideas, Experiments &amp; Manifestations</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            PHANEROS&apos; DISCOVERIES.
          </h1>
          <p className="max-w-2xl text-sm text-white/70">
            Original concepts, textile breakthroughs, campaign doctrines, and short essays originating inside The Phaneros Order.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DISCOVERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#A37F3F] text-[#0E0F11]'
                  : 'border border-white/15 bg-[#141716] text-white/75 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {lead && (
        <article className="grid grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#141716]/90 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-white/55">
              <span className="text-[#D4AF37] font-semibold">{lead.category}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.readTime}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl text-balance">
              {lead.title}
            </h2>
            <p className="text-sm leading-relaxed text-white/75">{lead.subtitle}</p>
            <p className="text-sm leading-relaxed text-white/70">{lead.excerpt}</p>
            <button
              type="button"
              onClick={() => onSelectArticle(lead)}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-white/90 cursor-pointer"
            >
              <span>Open Full Discovery</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-[#123524]/45 p-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A37F3F]">
                Venture Alignment
              </p>
              <p className="font-display text-lg font-semibold text-white">
                {lead.relatedVenture}
              </p>
            </div>
            <p className="mt-6 text-xs italic text-white/70">
              &ldquo;Awaken. Come Forth. Step Out. Be Seen.&rdquo;
            </p>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141716]/90 p-6 hover:border-[#A37F3F]/45 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-white/55">
                  <span className="text-[#D4AF37]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {article.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:underline cursor-pointer"
              >
                <span>Read Essay</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
