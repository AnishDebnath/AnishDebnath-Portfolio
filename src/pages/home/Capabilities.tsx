import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Gauge,
  Layout,
  Layers,
  Monitor,
  MousePointerClick,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

interface CapabilitiesSectionProps {
  onNavigate?: (route: 'contact') => void;
  darkTheme?: boolean;
}

const BRAND_SWATCHES = [
  { name: 'Signal', hex: '#f2512d', role: 'Primary', textDark: false },
  { name: 'Forest', hex: '#133c23', role: 'Accent', textDark: false },
  { name: 'Ink', hex: '#0d130d', role: 'Text', textDark: false },
  { name: 'Cream', hex: '#f5f2eb', role: 'Surface', textDark: true },
] as const;

const COMPONENT_STATES = [
  {
    key: 'default',
    label: 'Default',
    bg: 'bg-[#0d130d]',
    text: 'text-white',
    border: 'border-[#0d130d]',
    ring: '',
    token: 'bg / ink-900',
    contrast: '18.2 : 1',
  },
  {
    key: 'hover',
    label: 'Accent',
    bg: 'bg-[#f2512d]',
    text: 'text-white',
    border: 'border-[#f2512d]',
    ring: 'ring-2 ring-[#f2512d]/25',
    token: 'bg / signal-500',
    contrast: '4.6 : 1',
  },
  {
    key: 'outline',
    label: 'Outline',
    bg: 'bg-white',
    text: 'text-[#0d130d]',
    border: 'border-neutral-300',
    ring: '',
    token: 'border / neutral-300',
    contrast: '16.4 : 1',
  },
] as const;

const CODE_LINES = [
  { num: 1, text: 'interface CardProps {', color: 'text-[#ff8566]' },
  { num: 2, text: '  title: string;', color: 'text-neutral-300' },
  { num: 3, text: '  tag: string;', color: 'text-neutral-300' },
  { num: 4, text: '}', color: 'text-[#ff8566]' },
  { num: 5, text: 'export function WorkCard(p: CardProps) {', color: 'text-neutral-100' },
  { num: 6, text: '  return (', color: 'text-neutral-400' },
  { num: 7, text: '    <article className="border p-5">', color: 'text-[#f2512d]' },
  { num: 8, text: '      <span>{p.tag}</span>', color: 'text-[#22c55e]' },
  { num: 9, text: '      <h3>{p.title}</h3>', color: 'text-neutral-100' },
  { num: 10, text: '    </article>', color: 'text-[#f2512d]' },
  { num: 11, text: '  );', color: 'text-neutral-400' },
  { num: 12, text: '}', color: 'text-neutral-100' },
] as const;

const BUILD_CHECKS = [
  { label: 'TypeScript', value: '0 errors', bar: 1, color: 'bg-[#133c23]' },
  { label: 'Bundle Size', value: '41.8 kB', bar: 0.92, color: 'bg-[#0d130d]' },
  { label: 'First Paint', value: '0.7s', bar: 0.96, color: 'bg-[#f2512d]' },
  { label: 'Accessibility', value: '100 / 100', bar: 1, color: 'bg-[#133c23]' },
] as const;

interface CursorTagProps {
  color: string;
  label: string;
  className?: string;
}

const CursorTag = React.forwardRef<HTMLDivElement, CursorTagProps>(
  ({ color, label, className = '' }, ref) => (
    <div
      ref={ref}
      className={`absolute pointer-events-none z-30 flex items-start gap-1 will-change-transform ${className}`}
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
        className="mt-3 text-white text-[8px] font-mono-tag font-semibold px-1.5 py-0.5 rounded-full shadow-sm whitespace-nowrap"
        style={{ backgroundColor: color }}
      >
        {label}
      </span>
    </div>
  ),
);
CursorTag.displayName = 'CursorTag';

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  darkTheme = false,
}) => {
  const rootRef = useRef<HTMLElement>(null);
  const swatchTrackRef = useRef<HTMLDivElement>(null);
  const swatchRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const brandCursorRef = useRef<HTMLDivElement>(null);
  const stateTrackRef = useRef<HTMLDivElement>(null);
  const stateRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prodCursorRef = useRef<HTMLDivElement>(null);
  const previewBtnRef = useRef<HTMLSpanElement>(null);
  const codeLineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const codeBoxRef = useRef<HTMLDivElement>(null);
  const devCursorRef = useRef<HTMLDivElement>(null);
  const togglePillRef = useRef<HTMLSpanElement>(null);
  const webFrameRef = useRef<HTMLDivElement>(null);

  const [mobilePreview, setMobilePreview] = useState(false);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [stateIdx, setStateIdx] = useState(1);
  const [activeLine, setActiveLine] = useState(6);

  // Subtle coordinated auto-cycle (single timer avoids layout jitter)
  useEffect(() => {
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      setActiveLine((i) => (i + 1) % CODE_LINES.length);
      if (tick % 2 === 0) {
        setStateIdx((i) => (i + 1) % COMPONENT_STATES.length);
        setSwatchIdx((i) => (i + 1) % BRAND_SWATCHES.length);
      }
      if (tick % 3 === 0) {
        setMobilePreview((v) => !v);
      }
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  // Scroll-reveal entrance via GSAP + GPU-only scaleX build bars
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cap-header', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.cap-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.cap-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.fromTo(
        '.cap-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '.cap-manifest',
            start: 'top 88%',
            once: true,
          },
        },
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  // Smooth GSAP toggle pill + browser width morph (Card 1)
  useLayoutEffect(() => {
    if (togglePillRef.current) {
      gsap.to(togglePillRef.current, {
        x: mobilePreview ? 28 : 0,
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (webFrameRef.current) {
      gsap.to(webFrameRef.current, {
        maxWidth: mobilePreview ? 192 : 470,
        duration: 0.5,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
  }, [mobilePreview]);

  // Smooth GSAP Color Picker cursor glide (Card 2)
  useLayoutEffect(() => {
    const track = swatchTrackRef.current;
    const btn = swatchRefs.current[swatchIdx];
    const cursor = brandCursorRef.current;
    if (!track || !btn || !cursor) return;

    const raf = requestAnimationFrame(() => {
      const tr = track.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      gsap.to(cursor, {
        x: br.left - tr.left + br.width * 0.55,
        y: br.top - tr.top + br.height * 0.32,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [swatchIdx]);

  // Smooth GSAP Anish cursor glide + button micro-pop (Card 3)
  useLayoutEffect(() => {
    const track = stateTrackRef.current;
    const btn = stateRefs.current[stateIdx];
    const cursor = prodCursorRef.current;
    if (track && btn && cursor) {
      const tr = track.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      gsap.to(cursor, {
        x: br.left - tr.left + br.width / 2 - 6,
        y: br.bottom - tr.top - 4,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (previewBtnRef.current) {
      gsap.fromTo(
        previewBtnRef.current,
        { scale: 0.96 },
        { scale: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' },
      );
    }
  }, [stateIdx]);

  // Smooth GSAP Dev cursor vertical glide (Card 4)
  useLayoutEffect(() => {
    const box = codeBoxRef.current;
    const row = codeLineRefs.current[activeLine];
    const cursor = devCursorRef.current;
    if (!box || !row || !cursor) return;

    const br = box.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    gsap.to(cursor, {
      y: rr.top - br.top + rr.height * 0.35,
      duration: 0.38,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [activeLine]);

  const activeSwatch = BRAND_SWATCHES[swatchIdx];
  const activeComponent = COMPONENT_STATES[stateIdx];

  const cardSurface = darkTheme
    ? 'bg-[#0d1322] border-neutral-800'
    : 'bg-white border-neutral-200/90';
  const visualSurface = darkTheme
    ? 'bg-[#141b2d] border-neutral-800'
    : 'bg-[#fafafa] border-neutral-200/80';
  const titleText = darkTheme ? 'text-white' : 'text-[#0d130d]';
  const bodyText = darkTheme ? 'text-neutral-300' : 'text-neutral-600';

  return (
    <section
      ref={rootRef}
      className={`relative py-12 sm:py-16 ${darkTheme ? 'bg-[#060913] text-white' : 'bg-[#f5f5f5] text-[#0d130d]'
        }`}
    >
      {darkTheme && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(242,81,45,0.12),rgba(255,255,255,0))]" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#f2512d]/10 rounded-full blur-3xl" />
        </div>
      )}

      <div className="max-w-[1085px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="cap-header">
          <SectionHeader
            title="What I Do"
            subtitle="Here's how I help businesses bring their ideas to life through design and technology."
            dark={darkTheme}
            icon={<Layers className="w-6 h-6 stroke-[2.2]" />}
          />
        </div>

        {/* Bento Grid (Row 1: 3/2, Row 2: 2/3) */}
        <div className="cap-grid grid grid-cols-1 md:grid-cols-5 gap-4 mt-6 sm:mt-8">
          {/* ==== CARD 1 — Web Design (3/5) ==== */}
          <div
            className={`cap-card md:col-span-3 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden`}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div
                  className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                    }`}
                >
                  01 / Web Design
                </div>
                <h3
                  className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight ${titleText}`}
                >
                  Responsive web design that converts
                </h3>
              </div>

              <div className="relative flex items-center gap-0.5 bg-neutral-100 border border-neutral-200/80 rounded-lg p-0.5 shrink-0">
                <span
                  ref={togglePillRef}
                  aria-hidden="true"
                  className="absolute left-0.5 top-0.5 w-[26px] h-[26px] bg-white rounded-md border border-neutral-200/70 will-change-transform"
                />
                <button
                  type="button"
                  onClick={() => setMobilePreview(false)}
                  aria-label="Desktop preview"
                  className={`relative z-10 w-[26px] h-[26px] flex items-center justify-center rounded-md transition-colors cursor-pointer ${!mobilePreview
                    ? 'text-[#0d130d]'
                    : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePreview(true)}
                  aria-label="Mobile preview"
                  className={`relative z-10 w-[26px] h-[26px] flex items-center justify-center rounded-md transition-colors cursor-pointer ${mobilePreview
                    ? 'text-[#0d130d]'
                    : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Real Editorial Mini Interface — fixed height prevents sibling shifts */}
            <div
              className={`relative h-[265px] rounded-2xl border ${visualSurface} bg-grid-pattern flex items-center justify-center p-3 sm:p-4 overflow-hidden`}
            >
              <div
                ref={webFrameRef}
                className="relative w-full max-w-[470px] bg-white rounded-xl border border-neutral-200 shadow-[0_8px_24px_rgba(13,19,13,0.06)] will-change-[max-width]"
              >
                <CursorTag
                  color="#f2512d"
                  label="User"
                  className="-right-1.5 top-1/2 -translate-y-1/2"
                />
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#f5f5f5] border-b border-neutral-200/90 rounded-t-xl">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f2512d]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                  </div>
                  <div className="font-mono-tag text-[8.5px] text-neutral-500 tracking-wide whitespace-nowrap">
                    {mobilePreview ? 'Mobile View' : 'Desktop View'}
                  </div>
                  <div className="font-mono-tag text-[8.5px] text-neutral-400">
                    {mobilePreview ? '390px' : '1440px'}
                  </div>
                </div>

                {/* Inner Page */}
                <div className={mobilePreview ? 'p-2.5 space-y-2' : 'p-3.5 space-y-2.5'}>
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                    <span className="font-display text-[11px] tracking-tight text-[#0d130d]">
                      STUDIO<span className="text-[#f2512d]">.</span>
                    </span>
                    {!mobilePreview && (
                      <div className="flex items-center gap-3 text-[8.5px] font-medium text-neutral-500">
                        <span>Work</span>
                        <span>Process</span>
                        <span>About</span>
                      </div>
                    )}
                    <span className="px-2 py-0.5 rounded bg-[#0d130d] text-white text-[8px] font-semibold whitespace-nowrap">
                      Book call
                    </span>
                  </div>

                  <div
                    className={`grid gap-2.5 items-stretch ${mobilePreview ? 'grid-cols-1' : 'grid-cols-[1.35fr_1fr]'
                      }`}
                  >
                    <div className="flex flex-col justify-between space-y-1.5">
                      <div className="font-sans font-bold text-[#0d130d] leading-[1.15] tracking-tight text-[13px]">
                        Sites built to turn visits into leads.
                      </div>
                      <p className="text-[8.5px] leading-[1.4] text-neutral-500">
                        Sharp layout, clean hierarchy, fast load on every screen.
                      </p>
                      <div className="pt-0.5 flex items-center gap-1.5">
                        <span className="px-2 py-1 rounded bg-[#f2512d] text-white text-[8px] font-semibold whitespace-nowrap">
                          See projects
                        </span>
                        <span className="px-2 py-1 rounded border border-neutral-200 text-[#0d130d] text-[8px] font-semibold whitespace-nowrap">
                          Pricing
                        </span>
                      </div>
                    </div>

                    {!mobilePreview && (
                      <div className="rounded-lg bg-[#f5f2eb] border border-neutral-200/80 p-2.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tag text-[7.5px] uppercase tracking-wider text-neutral-500">
                            Conversion
                          </span>
                          <span className="font-mono-tag text-[8px] font-bold text-[#133c23]">
                            +42%
                          </span>
                        </div>
                        <div className="flex items-end gap-1 h-10 pt-2">
                          {[34, 48, 42, 66, 58, 82, 100].map((h, i) => (
                            <span
                              key={i}
                              className={`flex-1 rounded-[2px] ${i === 6 ? 'bg-[#f2512d]' : i >= 4 ? 'bg-[#133c23]' : 'bg-neutral-300'
                                }`}
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={`grid gap-1.5 pt-0.5 ${mobilePreview ? 'grid-cols-2' : 'grid-cols-3'}`}>
                    <div className="flex items-center gap-1.5 rounded-md border border-neutral-200/80 bg-[#fafafa] px-2 py-1.5">
                      <Layout className="w-3 h-3 text-[#f2512d] shrink-0" />
                      <span className="text-[8px] font-semibold text-[#0d130d] truncate">
                        Grid Systems
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-md border border-neutral-200/80 bg-[#fafafa] px-2 py-1.5">
                      <Gauge className="w-3 h-3 text-[#133c23] shrink-0" />
                      <span className="text-[8px] font-semibold text-[#0d130d] truncate">
                        Fast Loads
                      </span>
                    </div>
                    {!mobilePreview && (
                      <div className="flex items-center gap-1.5 rounded-md border border-neutral-200/80 bg-[#fafafa] px-2 py-1.5">
                        <MousePointerClick className="w-3 h-3 text-[#0d130d] shrink-0" />
                        <span className="text-[8px] font-semibold text-[#0d130d] truncate">
                          Clear Flows
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 max-w-[92%] ${bodyText}`}
            >
              I design fast, mobile-friendly websites and landing pages that
              look sharp on every screen and turn visitors into customers.
            </p>
          </div>

          {/* ==== CARD 2 — Branding (2/5) ==== */}
          <div
            className={`cap-card md:col-span-2 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden`}
          >
            <div className="mb-4">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                  }`}
              >
                02 / Branding
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight ${titleText}`}
              >
                Brand identity, logos, and color systems
              </h3>
            </div>

            <div
              className={`h-[265px] rounded-2xl border ${visualSurface} p-3.5 flex flex-col justify-between gap-2.5 overflow-hidden`}
            >
              <div className="grid grid-cols-[1.2fr_1fr] gap-2.5 flex-1 min-h-0">
                <div className="bg-white rounded-xl border border-neutral-200/90 p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono-tag text-[8px] uppercase tracking-wider text-neutral-400">
                    <span>Typeface</span>
                    <span>Display</span>
                  </div>
                  <div className="font-display text-[40px] leading-none text-[#0d130d] tracking-tight">
                    Aa
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                    <span className="text-[9px] font-semibold text-[#0d130d]">
                      Bebas / Inter
                    </span>
                    <span className="font-mono-tag text-[8px] text-neutral-400">
                      -0.02em
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-neutral-200/90 p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono-tag text-[8px] uppercase tracking-wider text-neutral-400">
                    <span>Mark</span>
                    <span>1:1</span>
                  </div>
                  <div className="relative flex-1 my-1.5 flex items-center justify-center rounded-lg border border-dashed border-neutral-300 bg-[#fafafa]">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-neutral-200/80" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-neutral-200/80" />
                    <div
                      className="relative z-10 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300"
                      style={{
                        backgroundColor: activeSwatch.hex,
                        color: activeSwatch.textDark ? '#0d130d' : '#ffffff',
                        border: activeSwatch.textDark ? '1px solid #d4d4d4' : 'none',
                      }}
                    >
                      <span className="font-display text-lg leading-none">A</span>
                    </div>
                  </div>
                  <div className="font-mono-tag text-[7.5px] text-neutral-400 text-center">
                    Clear space 2x
                  </div>
                </div>
              </div>

              {/* Bottom Interactive Color Swatch Strip with smooth GSAP cursor */}
              <div className="bg-white rounded-xl border border-neutral-200/90 p-2 space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono-tag text-[8px] uppercase tracking-wider text-neutral-400">
                    Color System
                  </span>
                  <span className="font-mono-tag text-[8.5px] font-semibold text-[#0d130d]">
                    {activeSwatch.name} · {activeSwatch.hex.toUpperCase()}
                  </span>
                </div>
                <div ref={swatchTrackRef} className="relative flex gap-1.5 h-10">
                  <CursorTag
                    ref={brandCursorRef}
                    color={activeSwatch.textDark ? '#0d130d' : activeSwatch.hex}
                    label="Color Picker"
                    className="left-0 top-0"
                  />
                  {BRAND_SWATCHES.map((sw, idx) => {
                    const active = idx === swatchIdx;
                    return (
                      <button
                        key={sw.hex}
                        ref={(el) => {
                          swatchRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => setSwatchIdx(idx)}
                        aria-label={`Select ${sw.name} color`}
                        className={`relative rounded-md transition-[flex-grow,opacity] duration-300 cursor-pointer flex items-end p-1.5 ${sw.textDark ? 'border border-neutral-300' : ''
                          } ${active ? 'flex-[2.2]' : 'flex-1 opacity-85 hover:opacity-100'}`}
                        style={{ backgroundColor: sw.hex }}
                      >
                        {active && (
                          <span
                            className={`font-mono-tag text-[7.5px] uppercase tracking-wider font-semibold leading-none ${sw.textDark ? 'text-[#0d130d]' : 'text-white'
                              }`}
                          >
                            {sw.role}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className={`text-xs sm:text-[13px] leading-relaxed mt-4 ${bodyText}`}>
              Custom logo design, typography, and brand guidelines that give
              your business a clear, memorable look everywhere.
            </p>
          </div>

          {/* ==== CARD 3 — Product Design (2/5) ==== */}
          <div
            className={`cap-card md:col-span-2 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden`}
          >
            <div className="mb-4">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                  }`}
              >
                03 / Product Design
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight ${titleText}`}
              >
                UI/UX design built in Figma
              </h3>
            </div>

            <div
              className={`h-[240px] rounded-2xl border ${visualSurface} bg-grid-pattern p-3.5 flex flex-col justify-between gap-2.5 overflow-hidden`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tag text-[8.5px] uppercase tracking-wider text-neutral-500">
                  Button / Primary
                </span>
                <div
                  ref={stateTrackRef}
                  className="relative flex items-center gap-0.5 bg-white border border-neutral-200 rounded-md p-0.5"
                >
                  <CursorTag
                    ref={prodCursorRef}
                    color="#f2512d"
                    label="Anish"
                    className="left-0 top-0"
                  />
                  {COMPONENT_STATES.map((st, idx) => (
                    <button
                      key={st.key}
                      ref={(el) => {
                        stateRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setStateIdx(idx)}
                      className={`px-1.5 py-0.5 rounded text-[8px] font-mono-tag font-semibold transition-colors cursor-pointer ${idx === stateIdx
                        ? 'bg-[#0d130d] text-white'
                        : 'text-neutral-500 hover:text-[#0d130d]'
                        }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex-1 bg-white rounded-xl border border-neutral-200/90 flex items-center justify-center">
                <span className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-neutral-200 pointer-events-none" />
                <span className="absolute inset-y-3 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-neutral-200 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center gap-1.5">
                  <span
                    ref={previewBtnRef}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-[11px] font-sans font-semibold transition-colors duration-300 will-change-transform ${activeComponent.bg} ${activeComponent.text} ${activeComponent.border} ${activeComponent.ring}`}
                  >
                    Start Project
                    <Check className="w-3 h-3" />
                  </span>
                  <div className="flex items-center gap-3 font-mono-tag text-[8px] text-neutral-400">
                    <span>h: 36px</span>
                    <span>px: 16px</span>
                    <span>r: 8px</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-neutral-200/90 divide-y divide-neutral-100 text-[9px]">
                <div className="flex items-center justify-between px-3 py-1.5">
                  <span className="text-neutral-500">Token</span>
                  <span className="font-mono-tag font-semibold text-[#0d130d]">
                    {activeComponent.token}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-1.5">
                  <span className="text-neutral-500">Contrast</span>
                  <span className="font-mono-tag font-semibold text-[#133c23]">
                    {activeComponent.contrast} · AA+
                  </span>
                </div>
              </div>
            </div>

            <p className={`text-xs sm:text-[13px] leading-relaxed mt-4 ${bodyText}`}>
              Easy-to-use interfaces, wireframes, and reusable Figma components
              built for smooth user flows and faster handoff.
            </p>
          </div>

          {/* ==== CARD 4 — Development (3/5) ==== */}
          <div
            className={`cap-card md:col-span-3 ${cardSurface} rounded-2xl p-4 sm:p-5 border flex flex-col justify-between overflow-hidden`}
          >
            <div className="mb-4">
              <div
                className={`font-mono-tag text-[11px] font-bold uppercase tracking-[0.12em] mb-0.5 ${darkTheme ? 'text-[#ff7354]' : 'text-[#d93d1a]'
                  }`}
              >
                04 / Development
              </div>
              <h3
                className={`font-sans font-bold text-lg sm:text-xl leading-snug tracking-tight ${titleText}`}
              >
                Fast React and TypeScript development
              </h3>
            </div>

            <div
              className={`h-[240px] rounded-2xl border ${visualSurface} p-3.5 grid grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-3 items-stretch overflow-hidden`}
            >
              {/* Dark Code Editor with smooth GSAP cursor */}
              <div className="bg-[#0d130d] rounded-xl border border-neutral-800 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between px-3 py-1.5 border-b border-neutral-800 text-[9px] font-mono-tag">
                  <span className="flex items-center gap-1.5 text-neutral-200">
                    <Terminal className="w-3 h-3 text-[#f2512d]" />
                    WorkCard.tsx
                  </span>
                  <span className="text-neutral-500">TSX</span>
                </div>

                <div
                  ref={codeBoxRef}
                  className="relative py-2 font-mono-tag text-[9px] sm:text-[9.5px] leading-[1.45] flex-1 overflow-hidden"
                >
                  <CursorTag
                    ref={devCursorRef}
                    color="#22c55e"
                    label="Dev"
                    className="right-6 top-0"
                  />
                  {CODE_LINES.map((line, i) => {
                    const isActive = activeLine === i;
                    return (
                      <div
                        key={line.num}
                        ref={(el) => {
                          codeLineRefs.current[i] = el;
                        }}
                        className={`relative flex items-center gap-2.5 px-3 transition-colors duration-200 ${isActive ? 'bg-white/[0.06]' : ''
                          }`}
                      >
                        <span
                          className={`absolute left-0 inset-y-0 w-[2px] transition-colors duration-200 ${isActive ? 'bg-[#f2512d]' : 'bg-transparent'
                            }`}
                        />
                        <span className="w-3.5 text-right text-neutral-600 select-none shrink-0">
                          {line.num}
                        </span>
                        <span className={`${line.color} whitespace-pre truncate`}>
                          {line.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Technical Build Manifest */}
              <div className="cap-manifest bg-white rounded-xl border border-neutral-200/90 p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                  <span className="font-mono-tag text-[8.5px] uppercase tracking-wider text-neutral-500">
                    Build Check
                  </span>
                  <span className="font-mono-tag text-[8.5px] font-semibold text-[#133c23]">
                    Passed
                  </span>
                </div>

                <div className="space-y-2.5 py-1">
                  {BUILD_CHECKS.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between text-[9.5px]">
                        <span className="text-neutral-600 font-medium">
                          {item.label}
                        </span>
                        <span className="font-mono-tag font-semibold text-[#0d130d]">
                          {item.value}
                        </span>
                      </div>
                      <div className="h-[3px] w-full rounded-full bg-neutral-100 overflow-hidden">
                        <div
                          className={`cap-bar h-full rounded-full will-change-transform ${item.color}`}
                          style={{ width: `${item.bar * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-neutral-100 flex items-center justify-between font-mono-tag text-[8px] text-neutral-400">
                  <span>vite build</span>
                  <span>code-split</span>
                </div>
              </div>
            </div>

            <p
              className={`text-xs sm:text-[13px] leading-relaxed mt-4 max-w-[92%] ${bodyText}`}
            >
              Clean, SEO-friendly web apps built with React, TypeScript, and
              Tailwind CSS for quick load times and easy scaling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
