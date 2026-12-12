"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { src: string; alt: string; caption?: string };

/**
 * Product photo gallery: one big image, a row of thumbnails to switch angles,
 * and a full-screen view (click the big image). Keyboard: arrow keys move,
 * Esc closes. On phones you can swipe left and right.
 */
export function Gallery({ images, label = "Product photos" }: { images: GalleryImage[]; label?: string }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const current = images[index];

  const go = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);

  const open = () => { dialog.current?.showModal(); document.body.style.overflow = "hidden"; };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    const onClose = () => { document.body.style.overflow = ""; opener.current?.focus(); };
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => { d.removeEventListener("keydown", onKey); d.removeEventListener("close", onClose); };
  }, [go]);

  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  if (!count) return null;

  return (
    <div className="gallery" aria-label={label} role="group">
      <div className="gallery-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <button ref={opener} type="button" className="gallery-main" onClick={open} aria-label={`View larger: ${current.alt}`}>
          <img src={current.src} alt={current.alt} />
          <span className="gallery-zoom" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5 21 21M11 8v6M8 11h6" /></svg>
            Expand
          </span>
        </button>
        {count > 1 ? (
          <>
            <button type="button" className="gallery-arrow prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
            <button type="button" className="gallery-arrow next" onClick={() => go(1)} aria-label="Next photo">›</button>
          </>
        ) : null}
      </div>
      {current.caption ? <p className="gallery-caption">{current.caption}</p> : null}
      {count > 1 ? (
        <ul className="gallery-thumbs">
          {images.map((img, i) => (
            <li key={img.src}>
              <button type="button" className="gallery-thumb" aria-current={i === index ? "true" : undefined}
                aria-label={`Show photo ${i + 1} of ${count}: ${img.alt}`} onClick={() => setIndex(i)}>
                <img src={img.src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog ref={dialog} className="lightbox" aria-label={`${label}, full screen`}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="lightbox-inner">
          <button type="button" className="lightbox-close" onClick={close} aria-label="Close full screen view">×</button>
          <figure>
            <img src={current.src} alt={current.alt} />
            <figcaption>
              {current.caption ?? current.alt}
              {count > 1 ? <span className="lightbox-count">{index + 1} / {count}</span> : null}
            </figcaption>
          </figure>
          {count > 1 ? (
            <>
              <button type="button" className="lightbox-arrow prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
              <button type="button" className="lightbox-arrow next" onClick={() => go(1)} aria-label="Next photo">›</button>
            </>
          ) : null}
        </div>
      </dialog>
    </div>
  );
}
