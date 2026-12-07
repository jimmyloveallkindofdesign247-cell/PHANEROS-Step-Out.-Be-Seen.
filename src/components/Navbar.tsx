import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { SectionKey } from '../types/phaneros';

interface NavbarProps {
  activeSection: SectionKey;
  onNavigate: (section: SectionKey) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const PRIMARY_LINKS: { key: SectionKey; label: string }[] = [
  { key: 'shop', label: 'Shop' },
  { key: 'forms', label: 'Forms' },
  { key: 'discoveries', label: 'Discoveries' },
  { key: 'order', label: 'The Order' },
  { key: 'culture', label: 'Culture' },
];

export function Navbar({
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: SectionKey) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0F11]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg font-extrabold tracking-tight text-white hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A37F3F]"
        >
          PHANEROS!™
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_LINKS.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNav(item.key)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A37F3F] ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#A37F3F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-4 py-2 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0E0F11]/95 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`min-h-[44px] text-left px-3 py-2 text-sm font-medium rounded-md ${
                activeSection === 'home' ? 'bg-[#123524] text-white' : 'text-white/80 hover:bg-white/5'
              }`}
            >
              Home
            </button>
            {PRIMARY_LINKS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNav(item.key)}
                className={`min-h-[44px] text-left px-3 py-2 text-sm font-medium rounded-md ${
                  activeSection === item.key
                    ? 'bg-[#123524] text-white'
                    : 'text-white/80 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`min-h-[44px] text-left px-3 py-2 text-sm font-medium rounded-md ${
                activeSection === 'contact' ? 'bg-[#123524] text-white' : 'text-white/80 hover:bg-white/5'
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`min-h-[44px] text-left px-3 py-2 text-sm font-medium rounded-md ${
                activeSection === 'admin' ? 'bg-[#123524] text-white' : 'text-white/80 hover:bg-white/5'
              }`}
            >
              Admin Studio
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
