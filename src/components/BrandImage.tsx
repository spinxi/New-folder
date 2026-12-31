"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { CategorySlug } from "@/types/store";

const TONE_PALETTES: Record<
  string,
  { bgTop: string; bgBottom: string; fg: string; accent: string; soft: string }
> = {
  blue: {
    bgTop: "#EFF6FF",
    bgBottom: "#DBEAFE",
    fg: "#0F172A",
    accent: "#0071E3",
    soft: "#93C5FD",
  },
  slate: {
    bgTop: "#F8FAFC",
    bgBottom: "#E2E8F0",
    fg: "#1E293B",
    accent: "#475569",
    soft: "#CBD5E1",
  },
  charcoal: {
    bgTop: "#E2E8F0",
    bgBottom: "#CBD5E1",
    fg: "#0F172A",
    accent: "#1E293B",
    soft: "#94A3B8",
  },
  emerald: {
    bgTop: "#ECFDF5",
    bgBottom: "#D1FAE5",
    fg: "#064E3B",
    accent: "#059669",
    soft: "#6EE7B7",
  },
  indigo: {
    bgTop: "#EEF2FF",
    bgBottom: "#E0E7FF",
    fg: "#1E1B4B",
    accent: "#4F46E5",
    soft: "#A5B4FC",
  },
  titanium: {
    bgTop: "#F4F4F5",
    bgBottom: "#E4E4E7",
    fg: "#18181B",
    accent: "#52525B",
    soft: "#A1A1AA",
  },
};

function TechArtwork({
  category,
  palette,
}: {
  category?: CategorySlug;
  palette: (typeof TONE_PALETTES)[string];
}) {
  switch (category) {
    case "smartphones":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="140" r="92" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Flagship Smartphone */}
          <rect x="74" y="42" width="92" height="196" rx="20" fill={palette.fg} />
          <rect x="79" y="47" width="82" height="186" rx="16" fill="#0F172A" />
          {/* Dynamic Island */}
          <rect x="103" y="55" width="34" height="8" rx="4" fill="#1E293B" />
          {/* Wallpaper Gradient */}
          <circle cx="120" cy="136" r="38" fill={palette.accent} fillOpacity="0.85" />
          <circle cx="136" cy="158" r="28" fill={palette.soft} fillOpacity="0.65" />
          {/* Home bar */}
          <rect x="102" y="222" width="36" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.55" />
        </svg>
      );
    case "audio":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="140" r="88" fill="#FFFFFF" fillOpacity="0.42" />
          {/* Over-ear ANC Headphones */}
          <path
            d="M66 150V126C66 92 90 66 120 66C150 66 174 92 174 126V150"
            stroke={palette.fg}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="52" y="138" width="24" height="52" rx="12" fill={palette.accent} />
          <rect x="164" y="138" width="24" height="52" rx="12" fill={palette.accent} />
          {/* Soundwave rings */}
          <path d="M96 170C106 180 134 180 144 170" stroke={palette.fg} strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M104 184C112 191 128 191 136 184" stroke={palette.accent} strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "charging":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect x="34" y="44" width="172" height="192" rx="28" fill="#FFFFFF" fillOpacity="0.4" />
          {/* GaN Power Adapter */}
          <rect x="78" y="88" width="84" height="96" rx="18" fill={palette.fg} />
          <rect x="92" y="106" width="24" height="8" rx="4" fill={palette.accent} />
          <rect x="92" y="122" width="24" height="8" rx="4" fill={palette.soft} />
          {/* Lightning bolt */}
          <path
            d="M126 132L114 152H124L120 170L136 148H126L126 132Z"
            fill={palette.accent}
          />
          {/* Cable */}
          <path d="M120 184V216C120 226 134 232 148 232" stroke={palette.fg} strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "cases":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="140" r="88" fill="#FFFFFF" fillOpacity="0.45" />
          {/* MagSafe Case */}
          <rect x="74" y="46" width="92" height="188" rx="20" fill={palette.soft} fillOpacity="0.55" stroke={palette.fg} strokeWidth="2.5" />
          {/* Camera bump */}
          <rect x="84" y="56" width="32" height="32" rx="8" fill={palette.fg} fillOpacity="0.85" />
          {/* MagSafe ring */}
          <circle cx="120" cy="142" r="24" stroke="#FFFFFF" strokeWidth="6" fill="none" />
          <rect x="117" y="172" width="6" height="16" rx="3" fill="#FFFFFF" />
        </svg>
      );
    case "wearables":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="140" r="86" fill="#FFFFFF" fillOpacity="0.4" />
          {/* Watch Band */}
          <rect x="98" y="44" width="44" height="192" rx="14" fill={palette.soft} />
          {/* Watch Case */}
          <rect x="82" y="92" width="76" height="96" rx="22" fill={palette.fg} />
          <rect x="88" y="98" width="64" height="84" rx="18" fill="#0F172A" />
          {/* Activity Rings */}
          <circle cx="120" cy="140" r="22" stroke={palette.accent} strokeWidth="5" fill="none" />
          <circle cx="120" cy="140" r="14" stroke={palette.soft} strokeWidth="4" fill="none" strokeDasharray="64 24" />
          {/* Digital Crown */}
          <rect x="158" y="114" width="6" height="16" rx="3" fill={palette.accent} />
        </svg>
      );
    case "gaming":
    default:
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="140" r="88" fill="#FFFFFF" fillOpacity="0.42" />
          {/* Wireless Game Controller */}
          <path
            d="M72 118C72 104 84 96 98 96H142C156 96 168 104 168 118L178 168C180 180 168 188 158 180L142 166H98L82 180C72 188 60 180 62 168L72 118Z"
            fill={palette.fg}
          />
          {/* D-pad */}
          <path d="M90 124V140M82 132H98" stroke={palette.soft} strokeWidth="4" strokeLinecap="round" />
          {/* Action buttons */}
          <circle cx="146" cy="126" r="3.5" fill={palette.accent} />
          <circle cx="154" cy="134" r="3.5" fill={palette.soft} />
          <circle cx="138" cy="134" r="3.5" fill={palette.soft} />
          <circle cx="146" cy="142" r="3.5" fill={palette.accent} />
          {/* Touchpad */}
          <rect x="106" y="102" width="28" height="16" rx="4" fill="#334155" />
        </svg>
      );
  }
}

export function BrandImage({
  src,
  alt,
  tone = "slate",
  category,
  label,
  className = "",
}: {
  src?: string;
  alt: string;
  tone?: string;
  category?: CategorySlug;
  label?: string;
  className?: string;
}) {
  const { availableBrandFiles } = useStore();
  const [failed, setFailed] = useState(false);

  const hasExactFile = src && availableBrandFiles.includes(src);
  const palette = TONE_PALETTES[tone] || TONE_PALETTES.slate;

  if (hasExactFile && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(160deg, ${palette.bgTop} 0%, ${palette.bgBottom} 100%)`,
        color: palette.fg,
      }}
      aria-label={alt}
    >
      <TechArtwork category={category} palette={palette} />
      {label ? (
        <span className="absolute bottom-2.5 left-3 right-3 text-center text-[10px] font-medium tracking-[0.14em] uppercase opacity-70 line-clamp-1">
          {label}
        </span>
      ) : null}
    </div>
  );
}
