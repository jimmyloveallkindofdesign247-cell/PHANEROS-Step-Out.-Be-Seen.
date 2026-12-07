import type { SectionKey } from '../types/phaneros';

interface FooterProps {
  onNavigate: (section: SectionKey) => void;
  onOpenTracking: () => void;
}

export function Footer({ onNavigate, onOpenTracking }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0E0F11]/95">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                PHANEROS!™
              </span>
              <span className="text-xs text-[#A37F3F]">The Phaneros Order Ltd.</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              Step Out. Be Seen. A multifunctional creative, commercial, and entrepreneurial universe originating physical forms, ideas, and ventures from Port Harcourt to the world.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-white/60">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E05A36]" aria-hidden="true" />
              <span>Red: Stop</span>
              <span aria-hidden="true">·</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <span>Amber: Alert</span>
              <span aria-hidden="true">·</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#123524] ring-1 ring-[#A37F3F]" aria-hidden="true" />
              <span className="text-white">Green: Phanerooooo!</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Universe
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="hover:text-[#D4AF37] cursor-pointer">
                  Shop Apparel
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('forms')} className="hover:text-[#D4AF37] cursor-pointer">
                  Product Forms
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('discoveries')} className="hover:text-[#D4AF37] cursor-pointer">
                  Discoveries
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('order')} className="hover:text-[#D4AF37] cursor-pointer">
                  The Phaneros Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('culture')} className="hover:text-[#D4AF37] cursor-pointer">
                  Culture
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Operations
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <button type="button" onClick={onOpenTracking} className="hover:text-[#D4AF37] cursor-pointer">
                  Track Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#D4AF37] cursor-pointer">
                  Contact & Support
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admin')} className="hover:text-[#D4AF37] cursor-pointer">
                  Admin Studio
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              Official Channels
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a
                  href="https://wa.me/2348007426376"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D4AF37]"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li>
                <a href="mailto:order@phaneros.com" className="hover:text-[#D4AF37]">
                  order@phaneros.com
                </a>
              </li>
              <li className="text-xs text-white/55 pt-1">
                Instagram · TikTok · YouTube · Facebook (@phanerosorder)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Phaneros Order Ltd. All rights reserved.</p>
          <p>Lagos, Nigeria · Global Fulfillment Architecture</p>
        </div>
      </div>
    </footer>
  );
}
