'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Link } from '@/src/i18n/routing';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export interface HeroSlide {
  src: string;
  alt: string;
  title: string;
  text: string;
  cta: string;
  href: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  intervalMs?: number;
  prevLabel?: string;
  nextLabel?: string;
}

/**
 * Three-image hero slider: crossfade, autoplay (paused on hover/focus and when the user
 * prefers reduced motion), arrow + dot controls, swipe on touch. First image is the LCP element.
 */
export function HeroSlider({ slides, intervalMs = 6500, prevLabel = 'Previous', nextLabel = 'Next' }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const id = window.setInterval(() => setIndex(i => (i + 1) % count), intervalMs);
    return () => window.clearInterval(id);
  }, [paused, reduced, count, intervalMs]);

  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0B0D13] group"
      role="group"
      aria-roledescription="carousel"
      aria-label={slides[index]?.title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-[4/4.4]">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority={i === 0}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/35 to-transparent" aria-hidden="true" />
            <div className="absolute left-0 right-0 bottom-0 p-5 sm:p-6 space-y-3">
              <div className="text-[10px] font-mono tracking-widest text-[#FFB020] uppercase font-bold">
                {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-white leading-snug font-mono">{s.title}</div>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed line-clamp-3">{s.text}</p>
              <Link
                href={s.href as any}
                tabIndex={i === index ? 0 : -1}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#285FE8] hover:bg-[#2459E0] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
              >
                <span>{s.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={prevLabel}
            className="absolute z-20 top-4 right-16 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur border border-white/15 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={nextLabel}
            className="absolute z-20 top-4 right-4 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur border border-white/15 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute z-20 top-4 left-4 flex items-center gap-0">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(i)}
                aria-label={s.title}
                aria-current={i === index}
                className={`group h-6 ${i === index ? 'w-10' : 'w-6'} shrink-0 px-1 flex items-center justify-center`}
              >
                <span aria-hidden="true" className={`block h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-[#FFB020]' : 'w-3 bg-white/40 group-hover:bg-white/70'}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
