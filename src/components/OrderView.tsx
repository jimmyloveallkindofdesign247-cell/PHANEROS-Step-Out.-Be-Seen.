import { ArrowRight, Globe2 } from 'lucide-react';
import type { SectionKey } from '../types/phaneros';

interface OrderViewProps {
  onNavigate: (section: SectionKey) => void;
}

const BUILD_PRINCIPLES = [
  {
    index: '01',
    title: 'Originate Before Repeating',
    body: 'We begin with first-principles clarity—defining why an object, garment, or venture must exist before shaping its form.',
  },
  {
    index: '02',
    title: 'Spiritual Roots, Universal Reach',
    body: 'Grounded in conviction, purpose, and manifestation while communicating cleanly to creators, builders, and buyers across every background.',
  },
  {
    index: '03',
    title: 'Commercial Discipline',
    body: 'Ideas must stand in real markets. From Naira-first Nigerian operations to international fulfillment, creativity is paired with operational rigor.',
  },
  {
    index: '04',
    title: 'Cross-Industry Architecture',
    body: 'Every discipline—fashion, footwear, music, food, technology, architecture—reinforces a single recognizable standard.',
  },
];

export function OrderView({ onNavigate }: OrderViewProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center border-b border-white/10 pb-12">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>The Phaneros Order Ltd.</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl text-balance">
            Where the Unseen Becomes Fully Visible.
          </h1>
          <p className="text-base leading-relaxed text-white/80">
            PHANEROS!™ is owned and operated by <strong className="text-white">The Phaneros Order Ltd.</strong>—a multifunctional creative, commercial, and entrepreneurial house built to discover, design, manufacture, and commercialize original ideas, products, and identities across industries.
          </p>
          <p className="text-sm leading-relaxed text-white/70">
            Drawn from the Greek term for becoming manifest and brought into daylight, Phaneros captures the decisive moment when something hidden, restrained, or forming steps forward and commands visibility.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#A37F3F]/30 bg-[#141716] p-6 space-y-4">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-white/10">
              <img
                src="/assets/aistudio/Phaneros_brand_Image_6180f4b6.jpg"
                alt="PHANEROS!™ Official Brand Identity System"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-xs leading-relaxed text-white/70">
              Official visual constitution: Rich Black (#0E0F11), Forest Green (#123524), Brownish Gold (#A37F3F), Snow White (#FFFFFF), Accent Orange (#E05A36), and Accent Teal (#1F6E7A).
            </p>
          </div>
        </div>
      </div>

      {/* Approach to Creating & Building */}
      <div className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          How The Order Builds
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {BUILD_PRINCIPLES.map((item) => (
            <div
              key={item.index}
              className="rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-2"
            >
              <span className="font-mono-tabular text-xs font-semibold text-[#A37F3F]">
                {item.index}.
              </span>
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/75">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Vision & Ambitions CTA */}
      <div className="rounded-xl border border-[#A37F3F]/35 bg-[#123524]/70 p-8 sm:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
            The Ultimate Objective
          </p>
          <h2 className="font-display text-2xl font-bold text-white">
            The Unimaginable. The Unthinkable. The Impossible Done!
          </h2>
          <p className="text-sm text-white/80">
            Step into our current fashion and footwear release or initiate a direct partnership conversation with The Phaneros Order Ltd.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-5 py-3 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
          >
            <span>Enter Storefront</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="rounded-md border border-white/25 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
}
