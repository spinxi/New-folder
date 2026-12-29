"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { CategorySlug } from "@/types/store";

const TONE_PALETTES: Record<
  string,
  { bgTop: string; bgBottom: string; fg: string; accent: string; soft: string }
> = {
  terracotta: {
    bgTop: "#F6EAE0",
    bgBottom: "#E6CBB8",
    fg: "#5C2719",
    accent: "#C25E44",
    soft: "#D9937E",
  },
  linen: {
    bgTop: "#F8F5EE",
    bgBottom: "#E9E0D0",
    fg: "#4A433A",
    accent: "#B8A58B",
    soft: "#D8CCB8",
  },
  charcoal: {
    bgTop: "#ECE9E3",
    bgBottom: "#D6D1C7",
    fg: "#1F1E1C",
    accent: "#4A4640",
    soft: "#9B9488",
  },
  olive: {
    bgTop: "#EFF2EA",
    bgBottom: "#D9DFCE",
    fg: "#38402C",
    accent: "#6B705C",
    soft: "#A7AE97",
  },
  sand: {
    bgTop: "#F6EFE2",
    bgBottom: "#E5D5BC",
    fg: "#594731",
    accent: "#B8956A",
    soft: "#D7C09E",
  },
  stone: {
    bgTop: "#F1EFEA",
    bgBottom: "#DDD9D0",
    fg: "#3F3D39",
    accent: "#8C867C",
    soft: "#C4BEB3",
  },
};

function EditorialArtwork({
  category,
  palette,
}: {
  category?: CategorySlug;
  palette: (typeof TONE_PALETTES)[string];
}) {
  switch (category) {
    case "tableware":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Warm sunlit arch */}
          <path
            d="M40 280V110C40 65.8 75.8 30 120 30C164.2 30 200 65.8 200 110V280H40Z"
            fill="#FFFFFF"
            fillOpacity="0.38"
          />
          {/* Stacked artisanal plates */}
          <ellipse cx="120" cy="212" rx="72" ry="18" fill={palette.soft} fillOpacity="0.45" />
          <circle cx="120" cy="148" r="56" fill="#FAF7F2" stroke={palette.fg} strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="120" cy="148" r="44" fill="none" stroke={palette.accent} strokeWidth="2.5" strokeOpacity="0.7" />
          <circle cx="120" cy="148" r="24" fill={palette.accent} fillOpacity="0.14" />
          {/* Olive sprig accent */}
          <path d="M158 190C172 172 184 152 192 130" stroke={palette.fg} strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
          <ellipse cx="174" cy="162" rx="6" ry="3" transform="rotate(-35 174 162)" fill={palette.accent} fillOpacity="0.65" />
          <ellipse cx="185" cy="145" rx="6" ry="3" transform="rotate(-25 185 145)" fill={palette.accent} fillOpacity="0.55" />
        </svg>
      );
    case "kitchen":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect x="34" y="42" width="172" height="238" rx="86" fill="#FFFFFF" fillOpacity="0.35" />
          {/* Moka silhouette */}
          <path d="M84 188L94 138H146L156 188H84Z" fill={palette.accent} fillOpacity="0.82" />
          <path d="M90 138L84 96H156L150 138H90Z" fill={palette.fg} fillOpacity="0.85" />
          <path d="M104 96L120 82L136 96H104Z" fill={palette.accent} />
          <circle cx="120" cy="78" r="5" fill={palette.fg} />
          <path d="M154 106H172C179 106 183 111 183 118V134C183 141 178 145 171 145H152" stroke={palette.fg} strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="120" cy="196" rx="54" ry="10" fill={palette.fg} fillOpacity="0.12" />
        </svg>
      );
    case "textiles":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Folded European linen layers */}
          <rect x="36" y="76" width="168" height="148" rx="14" fill="#FFFFFF" fillOpacity="0.48" />
          <rect x="48" y="96" width="144" height="44" rx="8" fill={palette.soft} fillOpacity="0.65" />
          <rect x="48" y="148" width="144" height="44" rx="8" fill={palette.accent} fillOpacity="0.55" />
          <path d="M48 118H192M48 170H192" stroke="#FAF7F2" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="120" cy="140" r="14" fill="#FAF7F2" fillOpacity="0.85" />
        </svg>
      );
    case "bedroom":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M36 240V108C36 62 73 26 120 26C167 26 204 62 204 108V240H36Z" fill="#FFFFFF" fillOpacity="0.38" />
          {/* Layered pillows & duvet fold */}
          <rect x="52" y="106" width="64" height="42" rx="10" fill="#FAF7F2" fillOpacity="0.9" />
          <rect x="124" y="106" width="64" height="42" rx="10" fill="#FAF7F2" fillOpacity="0.8" />
          <rect x="44" y="138" width="152" height="72" rx="14" fill={palette.soft} fillOpacity="0.72" />
          <path d="M44 166H196" stroke={palette.accent} strokeWidth="2.5" strokeOpacity="0.5" />
        </svg>
      );
    case "bathroom":
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="136" r="76" fill="#FFFFFF" fillOpacity="0.4" />
          {/* Marble dispenser + folded towel */}
          <rect x="74" y="104" width="44" height="84" rx="12" fill="#FAF7F2" stroke={palette.fg} strokeOpacity="0.2" strokeWidth="1.5" />
          <path d="M96 104V86M96 86H114" stroke={palette.accent} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="126" y="134" width="48" height="54" rx="10" fill={palette.soft} fillOpacity="0.8" />
          <path d="M126 154H174M126 170H174" stroke="#FAF7F2" strokeOpacity="0.7" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Italian colonnade arch + sculptural terracotta vase */}
          <path d="M42 260V104C42 60 77 26 120 26C163 26 198 60 198 104V260H42Z" fill="#FFFFFF" fillOpacity="0.4" />
          <path
            d="M92 204C92 168 104 148 108 118H132C136 148 148 168 148 204H92Z"
            fill={palette.accent}
            fillOpacity="0.85"
          />
          <rect x="103" y="110" width="34" height="8" rx="4" fill={palette.fg} fillOpacity="0.75" />
          {/* Botanical branch */}
          <path d="M120 110C122 86 134 68 148 56" stroke={palette.fg} strokeOpacity="0.55" strokeWidth="1.8" fill="none" />
          <ellipse cx="136" cy="76" rx="8" ry="4" transform="rotate(-30 136 76)" fill={palette.soft} />
          <ellipse cx="114" cy="84" rx="7" ry="3.5" transform="rotate(25 114 84)" fill={palette.soft} />
          <ellipse cx="120" cy="212" rx="44" ry="8" fill={palette.fg} fillOpacity="0.12" />
        </svg>
      );
  }
}

export function BrandImage({
  src,
  alt,
  tone = "sand",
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
  const palette = TONE_PALETTES[tone] || TONE_PALETTES.sand;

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
      <EditorialArtwork category={category} palette={palette} />
      {label ? (
        <span className="absolute bottom-2.5 left-3 right-3 text-center text-[10px] font-medium tracking-[0.14em] uppercase opacity-70 line-clamp-1">
          {label}
        </span>
      ) : null}
    </div>
  );
}
