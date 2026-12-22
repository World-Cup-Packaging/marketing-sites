"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type BannerSlide = {
  /** Small label above the title, e.g. "New" or "Trade show". */
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string; external?: boolean };
  /** Optional second, outlined button. */
  cta2?: { label: string; href: string };
  /** A photo on the right. Leave out to show `badge` instead. */
  image?: { src: string; alt: string; contain?: boolean };
  /** Big text block shown when there is no photo, e.g. dates. */
  badge?: { big: string; small: string };
};

/**
 * Rotating homepage banner. Moves on a timer, pauses on hover or keyboard focus,
 * has a pause button, arrows and dots, and does not auto-move for people who turn off motion.
 */
export function Banner({ slides, interval = 7000, label = "Highlights" }: { slides: BannerSlide[]; interval?: number; label?: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const root = useRef<HTMLElement>(null);
  const count = slides.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held || count < 2) return;
    const t = window.setTimeout(() => go(index + 1), interval);
    return () => window.clearTimeout(t);
  }, [playing, held, index, interval, go, count]);

  if (!count) return null;
  const moving = playing && !held;

  return (
    <section ref={root} className="banner" aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) setHeld(false); }}>
      <div className="banner-track" aria-live={moving ? "off" : "polite"}>
        {slides.map((s, i) => (
          <div key={s.title} className={`banner-slide${i === index ? " is-active" : ""}`} role="group"
            aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${s.title}`} aria-hidden={i !== index} inert={i !== index}>
            <div className="wrap banner-grid">
              <div className="banner-text">
                <p className="eyebrow">{s.eyebrow}</p>
                {i === 0 ? <h1>{s.title}</h1> : <h2>{s.title}</h2>}
                <p className="banner-body">{s.body}</p>
                {s.cta.external
                  ? <a className="btn btn-primary" href={s.cta.href} target="_blank" rel="noopener">{s.cta.label}</a>
                  : <Link className="btn btn-primary" href={s.cta.href}>{s.cta.label}</Link>}
                {s.cta2 ? <Link className="btn btn-ghost" href={s.cta2.href}>{s.cta2.label}</Link> : null}
              </div>
              {s.image ? (
                <div className={`banner-media${s.image.contain ? " contain" : ""}`}><img src={s.image.src} alt={s.image.alt} loading={i === 0 ? "eager" : "lazy"} /></div>
              ) : s.badge ? (
                <div className="banner-badge"><b>{s.badge.big}</b><span>{s.badge.small}</span></div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {count > 1 ? (
        <div className="wrap banner-controls">
          <button type="button" className="banner-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the slides" : "Play the slides"}>
            {playing ? "❚❚" : "▶"}
          </button>
          <button type="button" className="banner-btn" onClick={() => go(index - 1)} aria-label="Previous slide">‹</button>
          <div className="banner-dots">
            {slides.map((s, i) => (
              <button key={s.title} type="button" className="banner-dot" aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === index ? "true" : undefined} onClick={() => go(i)} />
            ))}
          </div>
          <button type="button" className="banner-btn" onClick={() => go(index + 1)} aria-label="Next slide">›</button>
          {moving ? <span className="banner-progress" key={index} style={{ animationDuration: `${interval}ms` }} aria-hidden="true" /> : null}
        </div>
      ) : null}
    </section>
  );
}
