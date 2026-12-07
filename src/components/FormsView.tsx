import { ArrowRight, Layers, Ruler } from 'lucide-react';
import { useState } from 'react';
import type { CurrencyCode, FormBlueprint, Product } from '../types/phaneros';
import { formatMoney } from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface FormsViewProps {
  forms: FormBlueprint[];
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

export function FormsView({
  forms,
  products,
  currency,
  onSelectProduct,
}: FormsViewProps) {
  const [selectedFormId, setSelectedFormId] = useState(forms[0]?.id ?? '');
  const activeForm = forms.find((f) => f.id === selectedFormId) ?? forms[0];
  const linkedProduct = products.find((p) => p.id === activeForm?.linkedProductId);
  const [previewColorHex, setPreviewColorHex] = useState<string | null>(null);

  if (!activeForm) return null;

  const displayHex =
    previewColorHex ??
    linkedProduct?.colors[0]?.hex ??
    activeForm.primaryColorHex;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-white/10 pb-8 space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Design Architecture</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PHANEROS FORMS — Silhouette &amp; Construction
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-white/75">
          In Phaneros, <strong className="text-white">FORM</strong> defines the physical and visual configuration of a creation: its silhouette, structural geometry, textile weight, seam language, and surface presence. Select any form below to examine its blueprint and available colorways.
        </p>
      </div>

      {/* Form Selector Tabs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {forms.map((form) => {
          const isSelected = form.id === activeForm.id;
          return (
            <button
              key={form.id}
              type="button"
              onClick={() => {
                setSelectedFormId(form.id);
                setPreviewColorHex(null);
              }}
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#A37F3F] bg-[#123524]/70 text-white'
                  : 'border-white/10 bg-[#141716]/85 text-white/75 hover:border-white/30'
              }`}
            >
              <span className="font-mono-tabular text-xs text-[#D4AF37]">
                {form.code}
              </span>
              <p className="mt-1.5 font-display text-sm font-semibold text-white">
                {form.name}
              </p>
            </button>
          );
        })}
      </div>

      {/* Architectural Inspection Stage */}
      <div className="grid grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#141716]/90 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden rounded-lg border border-white/10">
          <ProductVisual
            silhouette={activeForm.silhouette}
            colorHex={displayHex}
            title={activeForm.name}
            imageUrl={linkedProduct?.imageUrl}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/60">
              <span className="font-mono-tabular text-[#D4AF37]">{activeForm.code}</span>
              <span aria-hidden="true">·</span>
              <span>{activeForm.gsmWeight}</span>
              <span aria-hidden="true">·</span>
              <span>{activeForm.fitProfile}</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-white">
              {activeForm.name}
            </h2>

            <p className="text-sm leading-relaxed text-white/80">
              {activeForm.architectureSummary}
            </p>

            <div className="space-y-2.5 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A37F3F]">
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Construction Specifications</span>
              </div>
              <ul className="space-y-2 text-sm text-white/75">
                {activeForm.constructionDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#A37F3F] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0E0F11]/80 p-4 text-xs">
              <p className="font-semibold text-white">Material Architecture</p>
              <p className="mt-1 text-white/70">{activeForm.materialBreakdown}</p>
            </div>

            {linkedProduct && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-white/70">
                  Available Color Variations
                </p>
                <div className="flex flex-wrap gap-2">
                  {linkedProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setPreviewColorHex(c.hex)}
                      className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs cursor-pointer transition-colors ${
                        displayHex === c.hex
                          ? 'border-[#A37F3F] bg-[#A37F3F]/15 text-white'
                          : 'border-white/15 bg-[#0E0F11] text-white/75'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/30"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {linkedProduct && (
            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-white/55">Commercial Release</p>
                <p className="font-display text-base font-semibold text-white">
                  {linkedProduct.name} —{' '}
                  <span className="font-mono-tabular text-[#D4AF37]">
                    {formatMoney(linkedProduct.priceNgn, currency)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(linkedProduct)}
                className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-5 py-2.5 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer whitespace-nowrap"
              >
                <span>Acquire This Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
