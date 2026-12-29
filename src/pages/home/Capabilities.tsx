import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Layers,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';

interface CapabilitiesSectionProps {
  onNavigate?: (route: 'contact') => void;
  darkTheme?: boolean;
}

const BRAND_PALETTES = [
  { label: 'Cobalt', hex: '#2563EB', secondary: '#0F172A', surface: '#EFF6FF', soft: 'rgba(37,99,235,0.12)' },
  { label: 'Violet', hex: '#7C3AED', secondary: '#1E1B4B', surface: '#F5F3FF', soft: 'rgba(124,58,237,0.12)' },
  { label: 'Emerald', hex: '#059669', secondary: '#064E3B', surface: '#ECFDF5', soft: 'rgba(5,150,105,0.12)' },
  { label: 'Amber', hex: '#D97706', secondary: '#1C1917', surface: '#FFFBEB', soft: 'rgba(217,119,6,0.14)' },
] as const;

const BUILD_METRICS = [
  { label: 'Performance', value: 99 },
  { label: 'Accessibility', value: 100 },
  { label: 'SEO Score', value: 100 },
] as const;

const CODE_LINES = [
  { num: 1, text: 'export function Hero() {', color: 'text-purple-300' },
  { num: 2, text: '  return (', color: 'text-slate-400' },
  { num: 3, text: '    <section className="grid">', color: 'text-sky-300' },
  { num: 4, text: '      <Badge status="live" />', color: 'text-emerald-300' },
  { num: 5, text: '      <CTA>Start Project</CTA>', color: 'text-amber-300' },
  { num: 6, text: '    </section>', color: 'text-sky-300' },
  { num: 7, text: '  );', color: 'text-slate-400' },
  { num: 8, text: '}', color: 'text-purple-300' },
] as const;

interface DesignerCursorProps {
  color: string;
  label?: string;
  layoutId?: string;
  className?: string;
}

const DesignerCursor: React.FC<DesignerCursorProps> = ({
  color,
  label = 'Anish',
  layoutId,
  className = '',
}) => (
  <motion.div
    layoutId={layoutId}
    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
    className={`absolute pointer-events-none z-30 flex items-start gap-1 ${className}`}
  >
    <svg className="w-4 h-4 drop-shadow-sm shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M4.5 3.5L19.5 10.2C20.3 10.55 20.2 11.72 19.35 11.95L12.6 13.75L10.35 19.7C10.05 20.5 8.9 20.48 8.62 19.66L3.65 4.8C3.35 3.92 3.72 3.15 4.5 3.5Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
    <span
      className="mt-3 text-white text-[8px] font-mono-tag font-semibold px-1.5 py-0.5 rounded-full shadow-sm whitespace-nowrap transition-colors duration-300"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  </motion.div>
);

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  darkTheme = false,
}) => {
  const [mobilePreview, setMobilePreview] = useState(false);
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [activeLine, setActiveLine] = useState(3);
  const [activeFrame, setActiveFrame] = useState(0);

  useEffect(() => {
    const viewTimer = window.setInterval(() => setMobilePreview((v) => !v), 3200);
    const brandTimer = window.setInterval(
      () => setPaletteIdx((i) => (i + 1) % BRAND_PALETTES.length),
      2600,
    );
    const lineTimer = window.setInterval(
      () => setActiveLine((i) => (i + 1) % CODE_LINES.length),
      1100,
    );
    const frameTimer = window.setInterval(
      () => setActiveFrame((i) => (i + 1) % 2),
      2800,
    );
    return () => {
      window.clearInterval(viewTimer);
      window.clearInterval(brandTimer);
      window.clearInterval(lineTimer);
      window.clearInterval(frameTimer);
    };
  }, []);

  const palette = BRAND_PALETTES[paletteIdx];

  const cardSurface = darkTheme
    ? 'bg-[#0d1322] border-neutral-800'
    : 'bg-white border-neutral-200/90';
  const visualSurface = darkTheme
    ? 'bg-[#141b2d] border-neutral-800'
    : 'bg-[#fafafa] border-neutral-200/80';
  const titleText = darkTheme ? 'text-white' : 'text-[#0d130d]';
  const bodyText = darkTheme ? 'text-neutral-300' : 'text-neutral-600';
  const eyebrowText = darkTheme ? 'text-[#f2512d]' : 'text-[#e74723]';

  return (
    <section
      className={`relative py-12 sm:py-16 ${
        darkTheme ? 'bg-[#060913] text-white' : 'bg-[#f5f5f5] text-[#0d130d]'
      }`}
    >
      {darkTheme && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(242,81,45,0.12),rgba(255,255,255,0))]" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#f2512d]/10 rounded-full blur-3xl" />
        </div>
      )}

      <div className="max-w-[1085px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeader
            title="What I Do"
            subtitle="Here's how I help businesses bring their ideas to life through design and technology."
            dark={darkTheme}
            icon={<Layers className="w-6 h-6 stroke-[2.2]" />}
          />
        </motion.div>

        {/* Stacker-Style Bento Grid (Row 1: 3/2, Row 2: 2/3) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6 sm:mt-8"
        >
          {/* ==== CARD 1 — Web Design (Row 1 Left: 3/5) ==== */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className={`md:col-span-3 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden relative group hover:border-[#f2512d]/50 transition-colors duration-300 shadow-xs`}
          >
            <div className="mb-4 flex items-start justify-between gap-4 relative z-10">
              <div>
                <div
                  className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${
                    darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                  }`}
                >
                  01 / Web Design
                </div>
                <h3
                  className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight group-hover:text-[#f2512d] transition-colors ${titleText}`}
                >
                  Responsive websites built to convert
                </h3>
              </div>

              {/* Desktop / Mobile Switch with Framer Motion sliding pill */}
              <div className="flex items-center gap-0.5 bg-neutral-100 border border-neutral-200/80 rounded-lg p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobilePreview(false)}
                  aria-label="Desktop preview"
                  className={`relative p-1.5 rounded-md transition-colors cursor-pointer ${
                    !mobilePreview
                      ? 'text-[#0d130d]'
                      : 'text-neutral-400 hover:text-neutral-700'
                  }`}
                >
                  {!mobilePreview && (
                    <motion.span
                      layoutId="viewport-toggle-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                    />
                  )}
                  <Monitor className="w-3.5 h-3.5 relative z-10" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePreview(true)}
                  aria-label="Mobile preview"
                  className={`relative p-1.5 rounded-md transition-colors cursor-pointer ${
                    mobilePreview
                      ? 'text-[#0d130d]'
                      : 'text-neutral-400 hover:text-neutral-700'
                  }`}
                >
                  {mobilePreview && (
                    <motion.span
                      layoutId="viewport-toggle-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                    />
                  )}
                  <Smartphone className="w-3.5 h-3.5 relative z-10" />
                </button>
              </div>
            </div>

            {/* Live Browser Mockup — fixed height prevents card shifting */}
            <div
              className={`relative h-[265px] rounded-2xl border ${visualSurface} bg-grid-pattern flex items-center justify-center p-3 sm:p-4 overflow-hidden`}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                className={`relative bg-white rounded-xl border border-neutral-200/90 shadow-[0_16px_38px_rgba(13,19,13,0.10),0_4px_12px_rgba(13,19,13,0.04)] ${
                  mobilePreview ? 'w-[175px]' : 'w-full max-w-[460px]'
                }`}
              >
                {/* Cursor anchored to the browser resize edge */}
                <DesignerCursor
                  layoutId="web-cursor"
                  color="#4f46e5"
                  label="User"
                  className="-right-1.5 top-1/2 -translate-y-1/2"
                />
                {/* Browser Chrome */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#f8fafc] border-b border-neutral-200/80 rounded-t-xl">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                    <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                    <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="font-mono-tag text-[9px] text-neutral-400 truncate max-w-[140px]">
                    {mobilePreview ? 'Mobile View' : 'Desktop View'}
                  </div>
                  <span className="w-6" />
                </div>

                {/* Page Content Skeleton */}
                <div className={mobilePreview ? 'p-2.5 space-y-2' : 'p-3.5 sm:p-4 space-y-2.5'}>
                  {/* Mini Nav */}
                  <div className="flex items-center justify-between">
                    <div className="w-4 h-4 rounded-md bg-slate-900" />
                    {!mobilePreview && (
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-1.5 rounded-full bg-slate-200" />
                        <span className="w-7 h-1.5 rounded-full bg-slate-200" />
                        <span className="w-7 h-1.5 rounded-full bg-slate-200" />
                      </div>
                    )}
                    <div className="w-9 h-3.5 rounded-md bg-indigo-600" />
                  </div>

                  {/* Mini Hero */}
                  <div
                    className={`rounded-lg bg-slate-50 border border-slate-200/80 grid gap-2 items-center ${
                      mobilePreview ? 'p-2.5 grid-cols-1 text-center' : 'p-3 grid-cols-[1.2fr_1fr]'
                    }`}
                  >
                    <div className={`space-y-1.5 ${mobilePreview ? 'flex flex-col items-center' : ''}`}>
                      <span className="inline-block font-mono-tag text-[7.5px] uppercase tracking-wider text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                        New Launch
                      </span>
                      <div className="w-full max-w-[140px] h-2 rounded bg-slate-900" />
                      <div className="w-3/4 max-w-[105px] h-1.5 rounded bg-slate-300" />
                      <div className="pt-0.5 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[8px] font-semibold">
                          Explore
                        </span>
                        <span className="px-2 py-0.5 rounded border border-slate-300 text-slate-800 text-[8px] font-semibold">
                          Demo
                        </span>
                      </div>
                    </div>

                    {!mobilePreview && (
                      <div className="h-[72px] rounded-md bg-gradient-to-br from-indigo-500/20 via-sky-200/60 to-emerald-200/50 border border-slate-200/70 flex items-end p-1.5">
                        <div className="w-full h-3 rounded bg-white/95 border border-slate-200/70" />
                      </div>
                    )}
                  </div>

                  {/* Feature Grid */}
                  <div className={`grid gap-1.5 ${mobilePreview ? 'grid-cols-2' : 'grid-cols-3'}`}>
                    {(mobilePreview ? [0, 1] : [0, 1, 2]).map((idx) => (
                      <div
                        key={idx}
                        className="rounded-md border border-slate-200/80 p-1.5 space-y-1 bg-slate-50/70"
                      >
                        <div
                          className={`w-3 h-3 rounded ${
                            idx === 0 ? 'bg-indigo-200' : idx === 1 ? 'bg-sky-200' : 'bg-emerald-200'
                          }`}
                        />
                        <div className="w-4/5 h-1.5 rounded bg-slate-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 relative z-10 max-w-[92%] ${bodyText}`}
            >
              Designing crisp, responsive websites and landing pages that adapt
              seamlessly from desktop to mobile and drive real conversions.
            </p>
          </motion.div>

          {/* ==== CARD 2 — Branding (Row 1 Right: 2/5) ==== */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className={`md:col-span-2 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden relative group hover:border-[#f2512d]/50 transition-colors duration-300 shadow-xs`}
          >
            <div className="mb-4 relative z-10">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${
                  darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                }`}
              >
                02 / Branding
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight group-hover:text-[#f2512d] transition-colors ${titleText}`}
              >
                Identities built to stay memorable
              </h3>
            </div>

            {/* Layered Brand Identity Collateral: Logo Grid + Business Card + Pantone Chip */}
            <div
              className={`relative h-[265px] rounded-2xl border ${visualSurface} flex flex-col items-center justify-center p-4 overflow-hidden`}
            >
              <div className="relative w-full max-w-[290px] h-[196px] flex items-center justify-center">
                {/* Back Layer: Logo Construction Grid Card */}
                <div className="w-[152px] h-[126px] rounded-xl bg-white border border-neutral-200/90 shadow-[0_10px_24px_rgba(13,19,13,0.06)] p-2.5 flex flex-col justify-between -rotate-6 -translate-x-10 -translate-y-7">
                  <div className="flex items-center justify-between text-[7.5px] font-mono-tag text-neutral-400 uppercase tracking-wider">
                    <span>Logo Grid</span>
                    <span>1:1</span>
                  </div>
                  <div className="relative flex-1 my-1.5 rounded-lg border border-dashed border-neutral-300 flex items-center justify-center bg-neutral-50/70">
                    {/* Crosshair construction guides */}
                    <span className="absolute inset-x-0 top-1/2 h-px bg-neutral-200/90" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-neutral-200/90" />
                    <div
                      className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 shadow-xs"
                      style={{ backgroundColor: palette.hex }}
                    >
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 3L20 19H15.8L12 11.2L8.2 19H4L12 3Z"
                          fill="currentColor"
                        />
                        <circle cx="12" cy="17.5" r="1.8" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-[7.5px] font-mono-tag text-neutral-400">
                    Clear space: 2x
                  </div>
                </div>

                {/* Front Right Layer: Pantone Color Chip */}
                <motion.div
                  key={palette.hex}
                  initial={{ opacity: 0.7, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute right-0 top-2 w-[78px] rounded-lg bg-white border border-neutral-200/90 shadow-[0_12px_26px_rgba(13,19,13,0.10)] p-1.5 rotate-6 z-10"
                >
                  <div
                    className="h-12 rounded-md transition-colors duration-500"
                    style={{ backgroundColor: palette.hex }}
                  />
                  <div className="pt-1.5 px-0.5">
                    <div className="text-[8px] font-sans font-bold text-[#0d130d] leading-tight">
                      {palette.label}
                    </div>
                    <div className="text-[7px] font-mono-tag text-neutral-400">
                      {palette.hex}
                    </div>
                  </div>
                </motion.div>

                {/* Front Bottom Layer: Fixed Dark Gray Brand Identity Card */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[238px] rounded-xl bg-neutral-800 text-white p-3.5 shadow-[0_18px_36px_rgba(0,0,0,0.22)] border border-neutral-700 rotate-1 group-hover:rotate-0 transition-transform duration-300 z-20">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-500 shadow-xs"
                        style={{ backgroundColor: palette.hex }}
                      >
                        <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 3L20 19H15.8L12 11.2L8.2 19H4L12 3Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                      <span className="font-display text-xs tracking-wider uppercase text-white">
                        Atelier
                      </span>
                    </div>
                    <span className="font-mono-tag text-[7.5px] uppercase tracking-widest font-semibold text-neutral-400">
                      Brand Kit
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="font-sans font-bold text-[10.5px] leading-tight text-white">
                        Anish Debnath
                      </div>
                      <div className="font-mono-tag text-[7.5px] text-neutral-400">
                        Visual Identity
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {BRAND_PALETTES.map((item, i) => {
                        const isSelected = paletteIdx === i;
                        return (
                          <div key={item.hex} className="relative flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => setPaletteIdx(i)}
                              aria-label={`Select ${item.label} swatch`}
                              className={`w-3.5 h-3.5 rounded-full border border-white/40 shadow-xs transition-transform duration-200 ${
                                isSelected ? 'scale-125 ring-1 ring-white' : 'opacity-75 hover:opacity-100'
                              }`}
                              style={{ backgroundColor: item.hex }}
                            />
                            {isSelected && (
                              <DesignerCursor
                                layoutId="branding-cursor"
                                color={item.hex}
                                label="Color Picker"
                                className="left-1.5 top-2"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 relative z-10 ${bodyText}`}
            >
              Logo marks, typography pairings, color palettes, and reusable
              brand guidelines crafted for instant recognition.
            </p>
          </motion.div>

          {/* ==== CARD 3 — Product Design (Row 2 Left: 2/5) ==== */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className={`md:col-span-2 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden relative group hover:border-[#f2512d]/50 transition-colors duration-300 shadow-xs`}
          >
            <div className="mb-4 relative z-10">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${
                  darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                }`}
              >
                03 / Product Design
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight group-hover:text-[#f2512d] transition-colors ${titleText}`}
              >
                Intuitive UX crafted in Figma
              </h3>
            </div>

            {/* Figma Artboard Selection Canvas */}
            <div
              className={`relative flex-grow min-h-[240px] rounded-2xl border ${visualSurface} bg-grid-pattern flex items-center justify-center p-4 overflow-hidden`}
            >
              {/* Frame Label */}
              <div className="relative w-full max-w-[270px]">
                <div className="flex items-center justify-between mb-1.5 px-0.5">
                  <span className="font-mono-tag text-[9px] text-[#0D99FF] font-semibold">
                    {activeFrame === 0 ? 'Frame / Checkout' : 'Frame / Plan Card'}
                  </span>
                  <span className="font-mono-tag text-[8.5px] bg-[#0D99FF] text-white px-1.5 py-0.5 rounded">
                    320 × 188
                  </span>
                </div>

                {/* Selected Component with authentic Figma Blue Handles */}
                <div className="relative bg-white rounded-xl p-3.5 border-[1.5px] border-[#0D99FF] shadow-[0_14px_30px_rgba(13,153,255,0.12)]">
                  {/* 4 corner resize handles */}
                  <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border-[1.5px] border-[#0D99FF]" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border-[1.5px] border-[#0D99FF]" />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border-[1.5px] border-[#0D99FF]" />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border-[1.5px] border-[#0D99FF]" />

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#0d130d]">
                        {activeFrame === 0 ? 'Quick Checkout' : 'Pro Workspace'}
                      </span>
                      <span className="font-mono-tag text-[9px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full font-semibold">
                        {activeFrame === 0 ? '2 steps' : '$29/mo'}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div
                        className={`relative flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[10px] transition-colors duration-300 ${
                          activeFrame === 0
                            ? 'border-[#0D99FF]/50 bg-[#0D99FF]/8 text-[#0d130d] font-semibold'
                            : 'border-neutral-200 text-neutral-600'
                        }`}
                      >
                        <span>{activeFrame === 0 ? 'Express Pay' : 'Design System'}</span>
                        <Check className="w-3 h-3 text-[#0D99FF]" />
                        {activeFrame === 0 && (
                          <DesignerCursor
                            layoutId="product-cursor"
                            color="#0D99FF"
                            label="Anish"
                            className="right-6 top-3"
                          />
                        )}
                      </div>
                      <div
                        className={`relative flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[10px] transition-colors duration-300 ${
                          activeFrame === 1
                            ? 'border-[#0D99FF]/50 bg-[#0D99FF]/8 text-[#0d130d] font-semibold'
                            : 'border-neutral-200 text-neutral-600'
                        }`}
                      >
                        <span>{activeFrame === 0 ? 'Order Summary' : 'Dev Handoff'}</span>
                        <Check className="w-3 h-3 text-emerald-500" />
                        {activeFrame === 1 && (
                          <DesignerCursor
                            layoutId="product-cursor"
                            color="#0D99FF"
                            label="Anish"
                            className="right-6 top-3"
                          />
                        )}
                      </div>
                    </div>

                    <div className="w-full py-1.5 rounded-lg bg-[#0d130d] text-white text-[10px] font-semibold text-center">
                      {activeFrame === 0 ? 'Complete Order' : 'Upgrade Plan'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 relative z-10 ${bodyText}`}
            >
              User flows, wireframes, and scalable Figma components built for
              clarity, speed, and smooth developer handoff.
            </p>
          </motion.div>

          {/* ==== CARD 4 — Development (Row 2 Right: 3/5) ==== */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className={`md:col-span-3 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden relative group hover:border-[#f2512d]/50 transition-colors duration-300 shadow-xs`}
          >
            <div className="mb-4 relative z-10">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${
                  darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                }`}
              >
                04 / Development
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight group-hover:text-[#f2512d] transition-colors ${titleText}`}
              >
                Clean React & TypeScript built for speed
              </h3>
            </div>

            {/* Code Editor + Live Build Metrics Split */}
            <div
              className={`relative flex-grow min-h-[240px] rounded-2xl border ${visualSurface} p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-3 items-stretch overflow-hidden`}
            >
              {/* Dark Code Editor */}
              <div className="bg-[#0f172a] rounded-xl border border-slate-700/60 shadow-[0_14px_30px_rgba(15,23,42,0.22)] flex flex-col">
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700/60 text-[9.5px] font-mono-tag text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <Terminal className="w-3 h-3 text-sky-400" />
                    Hero.tsx
                  </span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    TS Strict
                  </span>
                </div>

                <div className="p-2.5 sm:p-3 font-mono-tag text-[9.5px] sm:text-[10px] leading-[1.65] space-y-0.5 flex-1">
                  {CODE_LINES.map((line, i) => {
                    const isHighlighted = activeLine === i;
                    return (
                      <div
                        key={line.num}
                        className={`relative flex items-center gap-2.5 px-1.5 rounded transition-colors duration-300 ${
                          isHighlighted ? 'bg-white/10' : 'bg-transparent'
                        }`}
                      >
                        <span className="w-3 text-right text-neutral-600 select-none shrink-0">
                          {line.num}
                        </span>
                        <span className={`${line.color} whitespace-pre truncate`}>
                          {line.text}
                        </span>
                        {isHighlighted && (
                          <DesignerCursor
                            layoutId="dev-cursor"
                            color="#10b981"
                            label="Dev"
                            className="right-2 top-1.5"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Build Output & Lighthouse Card */}
              <div className="bg-white rounded-xl border border-neutral-200/90 p-3.5 shadow-xs flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-tag text-[8.5px] uppercase tracking-wider text-neutral-400">
                      Production Build
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tag text-[8.5px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                      <Check className="w-2.5 h-2.5" />
                      Pass
                    </span>
                  </div>
                  <div className="font-display text-2xl text-[#0d130d] leading-none">
                    1.2s
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-0.5">
                    Zero errors · Code split
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-neutral-100">
                  {BUILD_METRICS.map((m, idx) => (
                    <div key={m.label}>
                      <div className="flex items-center justify-between text-[9.5px] font-medium mb-1">
                        <span className="text-neutral-600">{m.label}</span>
                        <span className="font-mono-tag font-bold text-[#0d130d]">
                          {m.value}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.value}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.9,
                            delay: 0.15 + idx * 0.12,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full rounded-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 relative z-10 max-w-[92%] ${bodyText}`}
            >
              Production-ready React, TypeScript, and Tailwind apps engineered
              for fast loads, clean architecture, and reliable deployment.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
