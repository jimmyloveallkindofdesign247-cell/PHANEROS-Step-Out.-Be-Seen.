import { useState } from 'react';
import type { ProductSilhouette } from '../types/phaneros';

interface ProductVisualProps {
  silhouette: ProductSilhouette;
  colorHex: string;
  title: string;
  imageUrl?: string;
  compact?: boolean;
}

export function ProductVisual({
  silhouette,
  colorHex,
  title,
  imageUrl,
  compact = false,
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#141716]">
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isLightFill =
    colorHex.toLowerCase() === '#f4f4f2' || colorHex.toLowerCase() === '#ffffff';
  const strokeTone = isLightFill ? '#0E0F11' : '#D5B26E';
  const seamTone = isLightFill ? 'rgba(14,15,17,0.28)' : 'rgba(255,255,255,0.24)';

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141816] via-[#101312] to-[#0B0C0E]"
      aria-label={`${title} architectural garment plate`}
    >
      {/* Architectural proportion grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(163, 127, 63, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(163, 127, 63, 0.16) 1px, transparent 1px)',
          backgroundSize: compact ? '24px 24px' : '40px 40px',
        }}
      />

      <svg
        viewBox="0 0 240 260"
        className={`relative z-10 ${compact ? 'h-4/5 w-4/5' : 'h-[78%] w-[78%]'} drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]`}
        fill="none"
      >
        {silhouette === 'trench' && (
          <g>
            <path
              d="M78 34 L104 24 L120 44 L136 24 L162 34 L198 68 L184 196 L154 202 L150 236 L90 236 L86 202 L56 196 L42 68 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M90 30 L120 74 L150 30"
              stroke={strokeTone}
              strokeWidth="2"
            />
            <line x1="120" y1="74" x2="120" y2="236" stroke={seamTone} strokeWidth="1.6" />
            <rect x="82" y="128" width="76" height="10" rx="2" fill={strokeTone} fillOpacity="0.88" />
            <path d="M56 84 L42 186 L62 190 L74 96" stroke={seamTone} strokeWidth="1.4" />
            <path d="M184 84 L198 186 L178 190 L166 96" stroke={seamTone} strokeWidth="1.4" />
          </g>
        )}

        {silhouette === 'tee' && (
          <g>
            <path
              d="M76 42 C90 54 150 54 164 42 L206 70 L188 118 L166 106 L166 220 L74 220 L74 106 L52 118 L34 70 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M90 42 C104 60 136 60 150 42"
              stroke={strokeTone}
              strokeWidth="3"
              fill="none"
            />
            <circle cx="136" cy="96" r="8" stroke={strokeTone} strokeWidth="1.8" />
            <line x1="136" y1="84" x2="136" y2="112" stroke={strokeTone} strokeWidth="1.8" />
            <line x1="74" y1="208" x2="166" y2="208" stroke={seamTone} strokeWidth="1.2" strokeDasharray="4 4" />
          </g>
        )}

        {silhouette === 'trouser' && (
          <g>
            <path
              d="M72 34 L168 34 L182 228 L134 228 L120 112 L106 228 L58 228 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="72" y1="52" x2="168" y2="52" stroke={strokeTone} strokeWidth="1.8" />
            <path d="M94 52 L92 104" stroke={seamTone} strokeWidth="1.4" />
            <path d="M146 52 L148 104" stroke={seamTone} strokeWidth="1.4" />
            <rect x="64" y="114" width="20" height="44" rx="2" stroke={strokeTone} strokeWidth="1.5" />
            <rect x="156" y="114" width="20" height="44" rx="2" stroke={strokeTone} strokeWidth="1.5" />
          </g>
        )}

        {silhouette === 'hoodie' && (
          <g>
            <path
              d="M84 52 C84 22 156 22 156 52 L198 76 L186 176 L168 176 L166 220 L74 220 L72 176 L54 176 L42 76 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M88 54 C104 72 136 72 152 54" stroke={strokeTone} strokeWidth="2.2" />
            <path d="M84 152 L156 152 L162 198 L78 198 Z" stroke={seamTone} strokeWidth="1.6" />
            <line x1="84" y1="152" x2="84" y2="162" stroke="#E05A36" strokeWidth="2.6" />
            <line x1="156" y1="152" x2="156" y2="162" stroke="#E05A36" strokeWidth="2.6" />
          </g>
        )}

        {silhouette === 'boot' && (
          <g>
            <path
              d="M78 44 L132 44 L138 142 C156 154 188 158 196 184 L196 206 L58 206 L58 176 L72 146 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M54 206 L200 206 L200 224 L172 224 L166 218 L142 218 L136 224 L96 224 L90 218 L54 224 Z" fill="#18191C" stroke={strokeTone} strokeWidth="1.8" />
            <line x1="114" y1="68" x2="128" y2="68" stroke={strokeTone} strokeWidth="2" />
            <line x1="115" y1="88" x2="129" y2="88" stroke={strokeTone} strokeWidth="2" />
            <line x1="116" y1="108" x2="130" y2="108" stroke={strokeTone} strokeWidth="2" />
            <line x1="118" y1="128" x2="132" y2="128" stroke={strokeTone} strokeWidth="2" />
          </g>
        )}

        {silhouette === 'cap' && (
          <g>
            <path
              d="M52 146 C52 84 102 64 140 68 C176 72 188 112 186 146 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
            />
            <path
              d="M48 146 C96 134 152 138 206 164 C166 174 96 172 48 146 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
            />
            <path d="M126 68 C126 98 122 126 116 142" stroke={seamTone} strokeWidth="1.4" />
            <circle cx="98" cy="112" r="9" stroke={strokeTone} strokeWidth="2" />
            <line x1="98" y1="98" x2="98" y2="128" stroke={strokeTone} strokeWidth="2" />
          </g>
        )}

        {silhouette === 'tote' && (
          <g>
            <path d="M88 86 C88 42 152 42 152 86" stroke={strokeTone} strokeWidth="4.5" fill="none" />
            <path
              d="M56 86 L184 86 L192 220 L48 220 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="92" y1="86" x2="90" y2="220" stroke={seamTone} strokeWidth="2" />
            <line x1="148" y1="86" x2="150" y2="220" stroke={seamTone} strokeWidth="2" />
            <rect x="100" y="132" width="40" height="44" rx="2" stroke={strokeTone} strokeWidth="1.6" />
          </g>
        )}
      </svg>

      {!compact && (
        <span className="absolute bottom-3 right-3 font-mono-tabular text-[11px] tracking-[0.18em] text-[#A37F3F]/80">
          Φ · PHANEROS!™
        </span>
      )}
    </div>
  );
}
