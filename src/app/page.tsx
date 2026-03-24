'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label }  from '@/components/ui/label';
import { Moon, Sun } from 'lucide-react';

// ── Feature Demo: Selective Element Blur ──────────────────────────────────────
function SelectiveBlurDemo() {
  const [blurred, setBlurred] = useState<Set<number>>(new Set());

  const cards = [
    { id: 1, icon: 'payments', label: 'Revenue',  value: '$48,291.00',    color: '#6ee7b7' },
    { id: 2, icon: 'mail',     label: 'CEO Email', value: 'ceo@acme.com', color: '#7dd3fc' },
    { id: 3, icon: 'key',      label: 'API Key',  value: 'sk-proj-Ab3Xz9',color: '#fde68a' },
    { id: 4, icon: 'badge',    label: 'SSN',      value: '•••-••-4821',   color: '#c4b5fd' },
  ];

  const toggle = (id: number) =>
    setBlurred(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const allBlurred = blurred.size === cards.length;
  const toggleAll  = () => setBlurred(allBlurred ? new Set() : new Set(cards.map(c => c.id)));

  return (
    <div className="bg-surface-container-high p-4 rounded-xl shadow-2xl">
      <div className="rounded-xl overflow-hidden" style={{ background: '#0d1117' }}>

        {/* Header bar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/5" style={{ background: '#161b22' }}>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>shield</span>
            <span className="font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>sensitive-data.dashboard</span>
          </div>
          <button
            onClick={toggleAll}
            className="font-mono text-[9px] px-2 py-0.5 rounded-full border transition-all duration-200 cursor-pointer"
            style={allBlurred ? {
              background: 'rgba(172,199,255,0.10)', borderColor: 'rgba(172,199,255,0.25)', color: 'rgba(172,199,255,0.75)',
            } : {
              background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.30)',
            }}
          >
            {allBlurred ? 'reveal all' : 'blur all'}
          </button>
        </div>

        {/* 2×2 card grid */}
        <div className="grid grid-cols-2 gap-2 p-3">
          {cards.map(c => {
            const on = blurred.has(c.id);
            return (
              <div
                key={c.id}
                onClick={() => toggle(c.id)}
                className="relative rounded-lg p-2.5 cursor-pointer border transition-all duration-250 select-none"
                style={on ? {
                  background: 'rgba(172,199,255,0.05)', borderColor: 'rgba(172,199,255,0.22)',
                } : {
                  background: '#161b22', borderColor: 'rgba(255,255,255,0.07)',
                }}
              >
                {/* Label */}
                <div className="flex items-center gap-1 mb-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>{c.icon}</span>
                  <span className="font-mono text-[9px] uppercase tracking-wide" style={{ color: 'rgba(255,255,255,0.25)' }}>{c.label}</span>
                </div>

                {/* Value + blur overlay */}
                <div className="relative">
                  <span
                    className="font-mono text-[11px] font-semibold block"
                    style={{ color: c.color, filter: on ? 'blur(6px)' : 'none', transition: 'filter 0.25s ease', userSelect: 'none' }}
                  >
                    {c.value}
                  </span>
                  {on && (
                    <div className="absolute inset-0 flex items-center gap-1">
                      <span className="material-symbols-outlined" style={{ fontSize: '10px', color: 'rgba(172,199,255,0.5)' }}>visibility_off</span>
                      <span className="font-mono text-[9px]" style={{ color: 'rgba(172,199,255,0.4)' }}>hidden</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-3 pb-2.5">
          <div className="flex items-center gap-1 font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.20)' }}>
            <span className="px-1.5 py-0.5 rounded border" style={{ borderColor: 'rgba(255,255,255,0.10)', background: 'rgba(255,255,255,0.04)' }}>click</span>
            <span>to toggle blur</span>
          </div>
          {blurred.size > 0 && (
            <span className="font-mono text-[9px]" style={{ color: 'rgba(172,199,255,0.50)' }}>
              {blurred.size}/{cards.length} hidden
            </span>
          )}
        </div>

      </div>
    </div>
  );
}

// ── Feature Demo: Full-Page Blur Overlay (drag reveal) ────────────────────────
function BlurRevealDemo() {
  const [pos, setPos]         = useState(36);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Auto-hint: slide handle right then back so the user knows it's draggable
  useEffect(() => {
    const t1 = setTimeout(() => setPos(64), 800);
    const t2 = setTimeout(() => setPos(36), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const move = (clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };

  const envLines = [
    { key: 'API_KEY',   val: '"sk-prod-x9AbcDef1234"', color: 'text-yellow-300/80'  },
    { key: 'DB_HOST',   val: '"db.internal.acme.io"',  color: 'text-sky-300/70'     },
    { key: 'DB_PASS',   val: '"H@rdT0Gu3ss!99"',       color: 'text-red-300/80'     },
    { key: 'OWNER',     val: '"j.smith@corp.com"',      color: 'text-emerald-300/80' },
    { key: 'BUDGET',    val: '1_240_000',               color: 'text-violet-300/70'  },
  ];

  const ease = dragging ? 'none' : 'left 0.55s cubic-bezier(.4,0,.2,1)';
  const clipEase = dragging ? 'none' : 'clip-path 0.55s cubic-bezier(.4,0,.2,1)';

  return (
    <div className="bg-surface-container-high p-4 rounded-xl shadow-2xl">
      {/* Terminal window */}
      <div
        ref={ref}
        className="relative rounded-lg overflow-hidden aspect-video select-none touch-none"
        style={{ background: '#0d1117' }}
        onPointerMove={e => dragging && move(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        {/* Title bar */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5" style={{ background: '#161b22' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          <span className="ml-2 font-mono text-[10px] text-white/25 tracking-wide">.env.production</span>
        </div>

        {/* Code body */}
        <div className="p-3 pt-2.5 space-y-2 font-mono text-[11px] leading-relaxed">
          <p className="text-white/15 text-[10px] mb-3"># Production secrets — do not share</p>
          {envLines.map((l, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-white/40 w-16 shrink-0">{l.key}</span>
              <span className="text-white/25">=</span>
              <span className={l.color}>{l.val}</span>
            </div>
          ))}
        </div>

        {/* Frosted glass overlay (left / blurred side) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            backdropFilter: 'blur(14px) brightness(0.7)',
            WebkitBackdropFilter: 'blur(14px) brightness(0.7)',
            background: 'rgba(13,17,23,0.55)',
            transition: clipEase,
          }}
        />

        {/* Drag handle */}
        <div
          className="absolute inset-y-0 z-20 flex items-center cursor-ew-resize"
          style={{ left: `${pos}%`, transform: 'translateX(-50%)', transition: ease }}
          onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); }}
        >
          {/* Divider line */}
          <div className="w-px h-full bg-primary/70 shadow-[0_0_8px_2px_rgba(172,199,255,0.25)]" />
          {/* Pill knob */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-0.5 bg-primary px-2.5 py-1.5 rounded-full shadow-[0_0_16px_4px_rgba(172,199,255,0.3)] cursor-ew-resize">
            <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '13px' }}>chevron_left</span>
            <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '13px' }}>chevron_right</span>
          </div>
        </div>

        {/* LEFT badge — blurred side */}
        {pos > 16 && (
          <div
            className="absolute z-30 flex items-center gap-1 font-mono text-[9px] text-white/40 bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-sm"
            style={{ top: '38px', left: '8px', transition: 'opacity 0.2s' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '9px' }}>lock</span>
            BLURRED
          </div>
        )}

        {/* RIGHT badge — visible side */}
        <div className="absolute z-5 flex items-center gap-1 font-mono text-[9px] text-white/40 bg-black/30 px-2 py-0.5 rounded-full"
          style={{ top: '38px', right: '8px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '9px' }}>visibility</span>
          VISIBLE
        </div>

        {/* Drag hint label below the handle knob */}
        {!dragging && (
          <div
            className="absolute z-20 bottom-3 font-mono text-[9px] text-white/30 -translate-x-1/2 pointer-events-none"
            style={{ left: `${pos}%`, transition: ease }}
          >
            drag
          </div>
        )}
      </div>
    </div>
  );
}

// ── Feature Demo: Meeting Mode ────────────────────────────────────────────────
function MeetingModeDemo() {
  const [step, setStep] = useState(0); // 0=off 1=tabs 2=cam 3=mic

  const activate = () => {
    if (step > 0) {
      setStep(0);
    } else {
      setStep(1);
      setTimeout(() => setStep(2), 500);
      setTimeout(() => setStep(3), 1000);
    }
  };

  const active = step > 0;

  const tabs = [
    { title: 'Q4 Salary Review.xlsx', fav: '📊' },
    { title: 'CEO Dashboard',         fav: '🏢' },
    { title: 'Private Messages',      fav: '✉️' },
  ];

  return (
    <div className="bg-surface-container-high p-4 rounded-xl shadow-2xl space-y-3">
      {/* Browser chrome mock */}
      <div className="rounded-xl overflow-hidden border border-white/5" style={{ background: '#161b22' }}>

        {/* Title bar: window dots + tab strip */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5" style={{ background: '#1f2328' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/55" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/55" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/55" />

          {/* Tabs */}
          <div className="flex items-end gap-0.5 ml-2 overflow-hidden">
            {tabs.map((t, i) => (
              <div
                key={i}
                className={`shrink-0 flex items-center gap-1 px-2 py-1 text-[9px] transition-all duration-500 rounded-t
                  ${i === 0 ? 'border-x border-t border-white/8 text-white/70' : 'text-white/30'}`}
                style={{ background: i === 0 ? '#161b22' : 'transparent' }}
              >
                <span className="text-[10px] transition-all duration-300">
                  {active && step >= 1 ? '🔒' : t.fav}
                </span>
                <span
                  className="max-w-[52px] truncate transition-all duration-500"
                  style={{
                    filter: active && step >= 1 ? 'blur(4px)' : 'none',
                    opacity: active && step >= 1 ? 0.25 : 1,
                  }}
                >
                  {t.title}
                </span>
              </div>
            ))}
          </div>

          {/* Live badge */}
          {active && (
            <div className="ml-auto flex items-center gap-1.5 bg-red-500/15 border border-red-500/25 px-2 py-0.5 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              <span className="text-[9px] font-mono text-red-400">LIVE</span>
            </div>
          )}
        </div>

        {/* Address bar */}
        <div className="px-3 py-2 border-b border-white/5" style={{ background: '#161b22' }}>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: '#0d1117' }}>
            <span className="material-symbols-outlined text-emerald-400/60" style={{ fontSize: '10px' }}>lock</span>
            <span
              className="font-mono text-[10px] transition-all duration-500 flex-1 truncate"
              style={{
                color: 'rgba(255,255,255,0.35)',
                filter: active ? 'blur(5px)' : 'none',
                opacity: active ? 0.2 : 1,
              }}
            >
              dashboard.internal-corp.com/payroll/2024
            </span>
          </div>
        </div>

        {/* Status rows */}
        <div className="px-3 py-2.5 space-y-1.5 min-h-[76px]">
          {!active ? (
            /* Idle: show what's exposed */
            tabs.map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px]" style={{ color: 'rgba(255,255,255,0.28)' }}>
                <span>{t.fav}</span>
                <span className="truncate">{t.title}</span>
              </div>
            ))
          ) : (
            /* Active: staggered status pills */
            <div className="space-y-1.5">
              {step >= 1 && (
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg text-[10px] transition-all duration-300 border"
                  style={{ background: 'rgba(172,199,255,0.06)', borderColor: 'rgba(172,199,255,0.15)', color: 'rgba(172,199,255,0.75)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '11px' }}>tab</span>
                  <span>3 tabs masked</span>
                  <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'rgba(172,199,255,0.5)' }} />
                </div>
              )}
              {step >= 2 && (
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg text-[10px] transition-all duration-300 border"
                  style={{ background: 'rgba(172,199,255,0.06)', borderColor: 'rgba(172,199,255,0.15)', color: 'rgba(172,199,255,0.75)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '11px' }}>videocam</span>
                  <span>Camera detected & hidden</span>
                  <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'rgba(172,199,255,0.5)' }} />
                </div>
              )}
              {step >= 3 && (
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg text-[10px] transition-all duration-300 border"
                  style={{ background: 'rgba(172,199,255,0.06)', borderColor: 'rgba(172,199,255,0.15)', color: 'rgba(172,199,255,0.75)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '11px' }}>mic</span>
                  <span>Microphone detected</span>
                  <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'rgba(172,199,255,0.5)' }} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={activate}
        className="w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2 border cursor-pointer"
        style={active ? {
          background: 'rgba(239,68,68,0.08)',
          color: 'rgba(248,113,113,0.9)',
          borderColor: 'rgba(239,68,68,0.2)',
        } : {
          background: 'rgba(172,199,255,0.08)',
          color: 'rgba(172,199,255,0.85)',
          borderColor: 'rgba(172,199,255,0.18)',
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
          {active ? 'meeting_room' : 'video_call'}
        </span>
        {active ? 'Exit Meeting Mode' : 'Enter Meeting Mode'}
      </button>
    </div>
  );
}

// ── Feature Demo: Fully Customizable ─────────────────────────────────────────
function CustomizableDemo() {
  const [blurIntensity, setBlurIntensity] = useState<number>(50);
  const [isDarkTheme, setIsDarkTheme]     = useState<boolean>(true);

  const sampleText = 'Sensitive: SSN 123-45-6789 · key sk-x9Abc';

  // Theme-aware token sets
  const card    = isDarkTheme ? 'bg-[#282a2e] border-white/8'      : 'bg-white border-black/8';
  const heading = isDarkTheme ? 'text-[#e2e2e8]'                    : 'text-[#1a1c20]';
  const preview = isDarkTheme ? 'bg-[#0c0e12] border-white/8'       : 'bg-[#f4f4f7] border-black/8';
  const previewLabel = isDarkTheme ? 'text-white/30'                 : 'text-black/30';
  const previewText  = isDarkTheme ? 'text-[#e2e2e8]'               : 'text-[#1a1c20]';
  const trackEmpty   = isDarkTheme ? 'rgba(255,255,255,0.07)'        : 'rgba(0,0,0,0.10)';
  const labelText    = isDarkTheme ? 'text-[#e2e2e8]'               : 'text-[#1a1c20]';

  return (
    <div
      className={`${card} p-8 rounded-3xl border flex flex-col gap-6 shadow-2xl transition-colors duration-300`}
    >
      {/* Blur intensity header + live badge */}
      <div className="flex items-center justify-between">
        <h3 className={`text-sm font-semibold transition-colors duration-300 ${heading}`}>
          Blur Intensity
        </h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/25 font-mono tabular-nums">
          {blurIntensity}%
        </span>
      </div>

      {/* Geist-style native range (track fill adapts per theme) */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={blurIntensity}
        onChange={e => setBlurIntensity(e.target.valueAsNumber)}
        className="blur-intensity-slider"
        style={{
          background: `linear-gradient(to right, var(--color-primary) ${blurIntensity}%, ${trackEmpty} ${blurIntensity}%)`
        }}
      />

      {/* Live blur preview */}
      <div className={`relative p-4 rounded-xl border transition-colors duration-300 ${preview}`}>
        <p className={`text-[10px] mb-2 font-mono uppercase tracking-widest transition-colors duration-300 ${previewLabel}`}>
          Preview
        </p>
        <p
          className={`text-sm font-mono transition-colors duration-300 ${previewText}`}
          style={{ filter: `blur(${blurIntensity / 20}px)`, transition: 'filter 0.15s ease-out' }}
        >
          {sampleText}
        </p>
      </div>

      {/* Theme toggle: Sun ── Switch ── Moon */}
      <div className="flex items-center justify-between">
        <Label
          htmlFor="theme-switch"
          className={`text-sm font-semibold cursor-pointer transition-colors duration-300 ${labelText}`}
        >
          Theme
        </Label>
        <div className="flex items-center gap-2.5">
          <Sun className={`w-4 h-4 transition-colors duration-200 ${isDarkTheme ? 'text-white/20' : 'text-yellow-500'}`} />
          <Switch
            id="theme-switch"
            checked={isDarkTheme}
            onCheckedChange={(checked) => setIsDarkTheme(checked)}
          />
          <Moon className={`w-4 h-4 transition-colors duration-200 ${isDarkTheme ? 'text-primary' : 'text-black/20'}`} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-surface-dim text-on-surface font-body antialiased selection:bg-primary/30 selection:text-primary">
      {/* Premium Floating Glass Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 transition-all duration-500">
        <nav className={`w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled
            ? 'bg-surface-container-lowest/80 backdrop-blur-2xl border-outline-variant/25 shadow-[0_8px_40px_rgba(0,0,0,0.4)]'
            : 'bg-surface-container-high/40 backdrop-blur-xl border-outline-variant/10 shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
        }`}>
          <div className="flex justify-between items-center px-6 py-3">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <img src="/logo-eye.png" alt="logo" className="w-9 h-9 object-contain drop-shadow-[0_0_8px_rgba(172,199,255,0.3)] group-hover:drop-shadow-[0_0_14px_rgba(172,199,255,0.55)] transition-all duration-300" />
              <span className="text-lg font-bold text-on-surface tracking-tight">Privacy Shield</span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              <a className="relative px-4 py-2 text-sm font-semibold text-primary transition-colors rounded-lg hover:bg-primary/5" href="#home">
                Home
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-primary rounded-full"></span>
              </a>
              <a className="relative px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-white/5 group" href="#features">
                Features
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary/50 rounded-full transition-all duration-300 group-hover:w-4"></span>
              </a>
              <a className="relative px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-white/5 group" href="#privacy">
                Privacy
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary/50 rounded-full transition-all duration-300 group-hover:w-4"></span>
              </a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a className="relative group bg-gradient-to-r from-primary-container to-primary text-on-primary px-5 py-2.5 rounded-xl font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2 shadow-[0_0_20px_rgba(80,143,248,0.3)] hover:shadow-[0_0_35px_rgba(80,143,248,0.5)]" href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml" target="_blank" rel="noopener noreferrer">
                <span className="material-symbols-outlined text-sm" data-icon="download">download</span>
                Add to Chrome — Free
                <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-[5px]">
                <span className={`block w-5 h-[2px] bg-on-surface rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
                <span className={`block w-5 h-[2px] bg-on-surface rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
                <span className={`block w-5 h-[2px] bg-on-surface rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Dropdown */}
          <div className={`md:hidden overflow-hidden transition-all duration-400 ease-out ${mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="px-6 pb-5 pt-2 border-t border-outline-variant/15 space-y-1">
              <a className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-primary rounded-xl bg-primary/5" href="#home" onClick={() => setMobileMenuOpen(false)}>
                <span className="material-symbols-outlined text-sm" data-icon="home" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
                Home
              </a>
              <a className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-xl transition-colors" href="#features" onClick={() => setMobileMenuOpen(false)}>
                <span className="material-symbols-outlined text-sm" data-icon="auto_awesome">auto_awesome</span>
                Features
              </a>
              <a className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-xl transition-colors" href="#privacy" onClick={() => setMobileMenuOpen(false)}>
                <span className="material-symbols-outlined text-sm" data-icon="lock" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                Privacy
              </a>
              <div className="pt-2">
                <a className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-primary-container to-primary text-on-primary px-5 py-3 rounded-xl font-semibold text-sm shadow-[0_0_20px_rgba(80,143,248,0.3)]" href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml" target="_blank" rel="noopener noreferrer">
                  <span className="material-symbols-outlined text-sm" data-icon="download">download</span>
                  Add to Chrome — Free
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
      <main className="pt-28">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[921px] flex flex-col items-center justify-center text-center px-6 overflow-hidden hero-gradient">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary blur-[120px] rounded-full"></div>
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary-container blur-[120px] rounded-full"></div>
          </div>
          <div className="max-w-4xl z-10">
            <a
              href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20 mb-8 animate-fade-in hover:border-primary/30 transition-colors duration-200 group"
            >
              <span className="flex items-center gap-0.5 text-yellow-400 text-[11px]">★★★★★</span>
              <span className="w-px h-3 bg-outline-variant/40"></span>
              <span className="material-symbols-outlined text-primary/70 group-hover:text-primary transition-colors" style={{ fontSize: '13px' }}>verified</span>
              <span className="text-on-surface-variant text-xs font-medium">5.0 · Chrome Web Store</span>
            </a>
            <h1 className="text-5xl md:text-[72px] font-bold tracking-tight text-on-surface leading-[1.1] mb-6">
              Your Screen. <br className="hidden md:block"/> <span className="text-primary">Your Business.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
              Stop worrying about accidental exposure. Privacy Shield blurs sensitive content, masks your tabs, and keeps your screen private — in one click.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(172,199,255,0.3)] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined" data-icon="add_moderator" style={{ fontVariationSettings: "'FILL' 1" }}>add_moderator</span>
                Add to Chrome — Free
              </a>
              <button className="px-8 py-4 rounded-full font-bold text-lg border border-outline-variant/30 text-on-surface hover:bg-surface-bright transition-colors flex items-center gap-2">
                See How It Works
                <span className="material-symbols-outlined" data-icon="arrow_downward">arrow_downward</span>
              </button>
            </div>
            <div className="mt-12 text-on-surface-variant/60 text-sm font-medium tracking-wide">
              ⭐⭐⭐⭐⭐ 5.0 rating · Trusted by remote workers, creators &amp; teams
            </div>
          </div>
          {/* Browser Mockup */}
          <div className="mt-20 w-full max-w-5xl mx-auto relative">
            {/* Browser chrome */}
            <div className="rounded-t-2xl overflow-hidden" style={{ background: '#1f2328' }}>
              {/* Title bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/55" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/55" />
                <div className="w-3 h-3 rounded-full bg-green-500/55" />
                {/* Masked tabs */}
                <div className="flex items-end gap-1 ml-3 overflow-hidden flex-1">
                  {['Payroll Q4', 'CEO Salary', 'API Secrets'].map((title, i) => (
                    <div key={i} className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-t text-[10px] transition-all ${i === 0 ? 'border-x border-t border-white/8 text-white/55' : 'text-white/20'}`}
                      style={{ background: i === 0 ? '#0d1117' : 'transparent' }}>
                      <span>🔒</span>
                      <span className="font-mono" style={{ filter: 'blur(4px)', userSelect: 'none' }}>{title}</span>
                    </div>
                  ))}
                </div>
                {/* LIVE recording badge */}
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border mr-1" style={{ background: 'rgba(239,68,68,0.10)', borderColor: 'rgba(239,68,68,0.22)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  <span className="font-mono text-[9px] text-red-400">SCREEN SHARING</span>
                </div>
              </div>
              {/* Address bar */}
              <div className="px-4 py-2 border-b border-white/5" style={{ background: '#161b22' }}>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full max-w-md mx-auto" style={{ background: '#0d1117' }}>
                  <span className="material-symbols-outlined text-emerald-400/50" style={{ fontSize: '11px' }}>lock</span>
                  <span className="font-mono text-[10px] flex-1 text-center" style={{ color: 'rgba(255,255,255,0.18)', filter: 'blur(5px)', userSelect: 'none' }}>
                    dashboard.internal-payroll.corp.com/2024/q4
                  </span>
                </div>
              </div>
            </div>

            {/* Dashboard content (shown behind the overlay) */}
            <div className="relative rounded-b-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]" style={{ background: '#0d1117' }}>
              <div className="p-5 space-y-3 select-none">
                {/* Stat cards */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'TOTAL REVENUE',  value: '$8,421,093', color: '#6ee7b7' },
                    { label: 'NET PROFIT',     value: '$2,108,274', color: '#7dd3fc' },
                    { label: 'PAYROLL TOTAL',  value: '$3,940,000', color: '#fde68a' },
                  ].map((s, i) => (
                    <div key={i} className="p-3 rounded-xl border" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.06)' }}>
                      <p className="font-mono text-[9px] uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.22)' }}>{s.label}</p>
                      <p className="font-mono text-sm font-bold" style={{ color: s.color, filter: 'blur(6px)' }}>{s.value}</p>
                    </div>
                  ))}
                </div>
                {/* Table */}
                <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <div className="grid grid-cols-4 px-4 py-2 text-[9px] font-mono uppercase tracking-widest" style={{ background: '#161b22', color: 'rgba(255,255,255,0.18)' }}>
                    <span>EMPLOYEE</span><span>ROLE</span><span>SALARY</span><span>SSN</span>
                  </div>
                  {[
                    { name: 'John Smith',  role: 'VP Engineering', salary: '$248,000', ssn: '•••-••-4821' },
                    { name: 'Sarah Chen',  role: 'Product Lead',   salary: '$198,000', ssn: '•••-••-9023' },
                    { name: 'Marcus Webb', role: 'CTO',            salary: '$380,000', ssn: '•••-••-1147' },
                    { name: 'Priya Nair',  role: 'CFO',            salary: '$355,000', ssn: '•••-••-6612' },
                  ].map((r, i) => (
                    <div key={i} className="grid grid-cols-4 px-4 py-2.5 text-[11px] border-t" style={{ borderColor: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.35)' }}>
                      <span style={{ color: 'rgba(255,255,255,0.65)' }}>{r.name}</span>
                      <span>{r.role}</span>
                      <span style={{ color: '#6ee7b7', filter: 'blur(5px)' }}>{r.salary}</span>
                      <span style={{ color: '#c4b5fd', filter: 'blur(4px)' }}>{r.ssn}</span>
                    </div>
                  ))}
                </div>
                {/* API key row */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.22)' }}>API SECRET</span>
                  <span className="font-mono text-[11px]" style={{ color: '#fde68a', filter: 'blur(6px)' }}>sk-prod-x9AbcDef1234567890XYZ</span>
                </div>
              </div>

              {/* ── Privacy Shield Overlay ── */}
              <div className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)', background: 'rgba(13,17,23,0.72)' }}>

                {/* Top status bar */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { icon: 'tab',      text: '3 tabs masked'    },
                      { icon: 'videocam', text: 'Camera blocked'   },
                      { icon: 'blur_on',  text: '8 fields blurred' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px]"
                        style={{ background: 'rgba(172,199,255,0.06)', borderColor: 'rgba(172,199,255,0.15)', color: 'rgba(172,199,255,0.65)' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '11px' }}>{item.icon}</span>
                        {item.text}
                        <div className="w-1.5 h-1.5 rounded-full animate-pulse ml-0.5" style={{ background: 'rgba(172,199,255,0.55)' }} />
                      </div>
                    ))}
                  </div>
                  <span className="font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.18)' }}>privacy-shield.active</span>
                </div>

                {/* Centre badge */}
                <div className="flex flex-col items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center privacy-pulse"
                    style={{ background: 'rgba(172,199,255,0.08)', border: '1px solid rgba(172,199,255,0.20)', boxShadow: '0 0 40px rgba(172,199,255,0.12)' }}>
                    <img src="/logo-eye.png" alt="Privacy Shield" className="w-12 h-12 object-contain" />
                  </div>
                  <div className="text-center">
                    <p className="font-bold tracking-[0.18em] uppercase text-sm" style={{ color: 'rgba(172,199,255,0.92)' }}>
                      Privacy Shield Active
                    </p>
                    <p className="font-mono text-[11px] mt-1.5" style={{ color: 'rgba(255,255,255,0.28)' }}>
                      Your screen is fully protected
                    </p>
                  </div>
                  {/* Stats row */}
                  <div className="flex gap-3">
                    {[
                      { n: '3',  label: 'Tabs masked'   },
                      { n: '8',  label: 'Fields blurred' },
                      { n: '1',  label: 'Camera hidden'  },
                    ].map((s, i) => (
                      <div key={i} className="text-center px-4 py-2.5 rounded-xl border"
                        style={{ background: 'rgba(172,199,255,0.04)', borderColor: 'rgba(172,199,255,0.12)' }}>
                        <p className="font-bold text-base leading-none" style={{ color: 'rgba(172,199,255,0.85)' }}>{s.n}</p>
                        <p className="font-mono text-[9px] mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom drag hint */}
                <div className="absolute bottom-4 flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.18)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>drag_indicator</span>
                  Drag edge to reveal content
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Problem Section */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">That moment of panic. <span className="text-error">You know the one.</span></h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">The world is your office, but your screen is a window into your personal life.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-8 rounded-xl border border-error-container/10 group hover:border-error-container/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-error" data-icon="screen_share">screen_share</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Screen Sharing</h3>
              <p className="text-on-surface-variant leading-relaxed">Presenting a deck when a Slack notification reveals a private salary discussion or a doctor&apos;s appointment.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border border-error-container/10 group hover:border-error-container/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-error" data-icon="coffee">coffee</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Public Spaces</h3>
              <p className="text-on-surface-variant leading-relaxed">Working in a café with a nosey neighbor looking over your shoulder at sensitive client emails.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border border-error-container/10 group hover:border-error-container/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-error" data-icon="videocam">videocam</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Recording Tutorials</h3>
              <p className="text-on-surface-variant leading-relaxed">Spending hours in post-production blurring out your API keys and personal account IDs one by one.</p>
            </div>
          </div>
        </section>
        {/* Solution Intro */}
        <section className="bg-surface-container-low py-32 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Privacy Shield has you covered.</h2>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              Designed for the modern professional, our extension operates in total silence. Zero data sent to servers. Zero configuration required to start. Always ready to protect your sanctuary.
            </p>
          </div>
        </section>
        {/* Features Section (Asymmetric Grid) */}
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto space-y-32">
          {/* Feature 1 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <SelectiveBlurDemo />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-4">Precision Control</span>
              <h3 className="text-3xl font-bold mb-6">Selective Element Blur</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                Hold <span className="font-mono bg-surface-container-high px-2 py-1 rounded">Alt</span> and click anything to blur it instantly. Passwords, emails, personal data — hidden on demand. Persists across reloads.
              </p>
            </div>
          </div>
          {/* Feature 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-1">
              <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-4">Presentation Mode</span>
              <h3 className="text-3xl font-bold mb-6">Full-Page Blur Overlay</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                Activate a frosted glass overlay across the entire page. Drag the reveal edge to show only what your audience needs to see.
              </p>
            </div>
            <div className="order-2">
              <BlurRevealDemo />
            </div>
          </div>
          {/* Feature 3 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <MeetingModeDemo />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-4">Stealth Mode</span>
              <h3 className="text-3xl font-bold mb-6">Meeting Mode</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                One click. Every tab masked. Meeting Mode auto-detects your camera and mic and hides all tab titles and favicons before anyone sees them.
              </p>
            </div>
          </div>
          {/* Feature 4 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-1">
              <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-4">Your Workflow</span>
              <h3 className="text-3xl font-bold mb-6">Fully Customizable</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                Set blur intensity per site. Build Always Blur and Never Blur lists. Switch dark, light, or system themes. Built around your workflow.
              </p>
            </div>
            <div className="order-2">
              <CustomizableDemo />
            </div>
          </div>
        </section>
        {/* Who It's For */}
        <section className="py-24 px-6 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Built for anyone with a screen and <span className="text-primary">something to protect.</span></h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block" data-icon="home_work">home_work</span>
                <h4 className="font-bold text-sm">Remote Workers</h4>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block" data-icon="movie_edit">movie_edit</span>
                <h4 className="font-bold text-sm">Content Creators</h4>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block" data-icon="school">school</span>
                <h4 className="font-bold text-sm">Educators</h4>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block" data-icon="groups">groups</span>
                <h4 className="font-bold text-sm">Teams</h4>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform col-span-2 md:col-span-1">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block" data-icon="flight_takeoff">flight_takeoff</span>
                <h4 className="font-bold text-sm">Travelers</h4>
              </div>
            </div>
          </div>
        </section>
        {/* Zero Data Promise */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-tertiary/5 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="max-w-4xl mx-auto glass-card p-12 rounded-[40px] border border-tertiary-fixed-dim/20 text-center relative z-10">
            <div className="w-16 h-16 bg-tertiary-container/30 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-tertiary/30">
              <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="enhanced_encryption" style={{ fontVariationSettings: "'FILL' 1" }}>enhanced_encryption</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">We can&apos;t see your screen. <br/>And neither can anyone else.</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="space-y-3">
                <span className="material-symbols-outlined text-tertiary" data-icon="cloud_off">cloud_off</span>
                <h5 className="font-bold text-sm uppercase tracking-widest">100% Local</h5>
                <p className="text-xs text-on-surface-variant">Processing happens exclusively in your browser.</p>
              </div>
              <div className="space-y-3">
                <span className="material-symbols-outlined text-tertiary" data-icon="no_accounts">no_accounts</span>
                <h5 className="font-bold text-sm uppercase tracking-widest">No Data Sent</h5>
                <p className="text-xs text-on-surface-variant">We don&apos;t even have a database for your content.</p>
              </div>
              <div className="space-y-3">
                <span className="material-symbols-outlined text-tertiary" data-icon="visibility">visibility</span>
                <h5 className="font-bold text-sm uppercase tracking-widest">Open to Inspection</h5>
                <p className="text-xs text-on-surface-variant">Clean code with zero hidden tracking scripts.</p>
              </div>
            </div>
          </div>
        </section>
        {/* How It Works */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold mb-20 uppercase tracking-widest text-on-surface-variant/40">The Three Step Protocol</h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
            <div className="text-center space-y-6 relative">
              <div className="w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/30 mx-auto flex items-center justify-center font-mono text-primary font-bold">01</div>
              <h3 className="text-xl font-bold">Install</h3>
              <p className="text-on-surface-variant">Add to Chrome from the Web Store in two clicks.</p>
            </div>
            <div className="text-center space-y-6 relative">
              <div className="w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/30 mx-auto flex items-center justify-center font-mono text-primary font-bold">02</div>
              <h3 className="text-xl font-bold">Configure</h3>
              <p className="text-on-surface-variant">Set your default blur intensity and active modes.</p>
            </div>
            <div className="text-center space-y-6 relative">
              <div className="w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/30 mx-auto flex items-center justify-center font-mono text-primary font-bold">03</div>
              <h3 className="text-xl font-bold">Present</h3>
              <p className="text-on-surface-variant">Click the shield and go live with total confidence.</p>
            </div>
          </div>
        </section>
        {/* Reviews */}
        <section id="privacy" className="py-24 px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass-card p-8 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex text-primary mb-4">
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  </div>
                  <p className="text-on-surface italic leading-relaxed">&quot;Essential for my remote sessions. I used to spend 20 minutes prepping tabs, now I just click the shield.&quot;</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container/20"></div>
                  <div>
                    <h5 className="font-bold text-sm">Sarah Jenkins</h5>
                    <p className="text-xs text-on-surface-variant">Senior Product Designer</p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex text-primary mb-4">
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  </div>
                  <p className="text-on-surface italic leading-relaxed">&quot;The Alt-Click to blur feature is magic. Best extension for recording software tutorials hands down.&quot;</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/20"></div>
                  <div>
                    <h5 className="font-bold text-sm">Marcus Chen</h5>
                    <p className="text-xs text-on-surface-variant">YouTuber &amp; Educator</p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex text-primary mb-4">
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  </div>
                  <p className="text-on-surface italic leading-relaxed">&quot;Total peace of mind in Starbucks. I can work on sensitive spreadsheets without fear.&quot;</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-tertiary-container/20"></div>
                  <div>
                    <h5 className="font-bold text-sm">Elena Rodriguez</h5>
                    <p className="text-xs text-on-surface-variant">Legal Consultant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Final CTA */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto rounded-[48px] bg-gradient-to-br from-primary-container via-[#32009a] to-background p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Stop editing. Stop panicking. <br/>Start presenting.</h2>
              <p className="text-xl text-primary-fixed mb-12 max-w-2xl mx-auto">Free forever. No account. No data collected. Just privacy.</p>
              <a href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml" target="_blank" rel="noopener noreferrer" className="bg-on-surface text-surface-dim px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl flex items-center gap-4 mx-auto">
                <span className="material-symbols-outlined" data-icon="verified_user" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                Add to Chrome — It&apos;s Free
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-slate-950 w-full py-12 px-6 mt-20 border-t border-slate-800/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center max-w-7xl mx-auto">
          <div className="space-y-4 mb-8 md:mb-0">
            <div className="text-lg font-bold text-slate-200 flex items-center gap-2">
              <img alt="Privacy Shield Logo" className="w-6 h-6 object-contain" src="/logo-eye.png"/>
              Privacy Shield
            </div>
            <p className="body-md leading-relaxed text-slate-400 max-w-xs">The premium layer of protection for the digital sanctuary you call your browser.</p>
          </div>
          <div className="flex flex-wrap gap-8 items-center">
            <a className="text-slate-500 hover:text-slate-300 hover:text-blue-400 transition-colors" href="https://chromewebstore.google.com/detail/privacy-shield/nbhgnhbgkpfkniihnaepcfidlonbeeml" target="_blank" rel="noopener noreferrer">Chrome Web Store</a>
            <a className="text-slate-500 hover:text-slate-300 hover:text-blue-400 transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-slate-300 hover:text-blue-400 transition-colors" href="#">Developer Credit</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 flex justify-between items-center text-slate-600 text-xs">
          <p>© 2024 Privacy Shield. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-sm" data-icon="lock_open">lock_open</span>
            <span className="font-mono">VERIFIED SECURE V.2.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
