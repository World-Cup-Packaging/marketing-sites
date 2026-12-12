import type { ReactNode } from "react";

export function Hero({ eyebrow, title, body, actions, media }: { eyebrow: string; title: string; body: string; actions: ReactNode; media: ReactNode }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-body">{body}</p>
          <div className="btn-row">{actions}</div>
        </div>
        {media}
      </div>
    </section>
  );
}

export function PageHero({ crumb, title, body }: { crumb: string; title: string; body?: string }) {
  return (
    <section className="hero page-hero">
      <div className="wrap">
        <p className="crumbs"><a href="/">Home</a> / {crumb}</p>
        <h1>{title}</h1>
        {body ? <p className="hero-body" style={{ maxWidth: "38em", marginBottom: 0 }}>{body}</p> : null}
      </div>
    </section>
  );
}

/** Frame for the hero video. Until real footage arrives it shows an animation and a label. */
export function MediaFrame({ tag, caption, children }: { tag?: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="media-frame">
      <div className="media-stage">
        {children}
        {tag ? <span className="media-tag">{tag}</span> : null}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function FactsBar({ items }: { items: { big: string; small: string }[] }) {
  return (
    <section className="facts" aria-label="At a glance">
      <div className="wrap grid">
        {items.map((i) => (<div key={i.big}><b>{i.big}</b>{i.small}</div>))}
      </div>
    </section>
  );
}

/** A real photo. Fills its box and keeps a steady shape (4:3 unless told otherwise). */
export function Photo({ src, alt, ratio = "4 / 3", style, eager }: { src: string; alt: string; ratio?: string; style?: React.CSSProperties; eager?: boolean }) {
  return <img className="photo" src={src} alt={alt} loading={eager ? "eager" : "lazy"} style={{ aspectRatio: ratio, ...style }} />;
}

export function Placeholder({ label, style }: { label: string; style?: React.CSSProperties }) {
  return <div className="ph" style={style}>[{label}]</div>;
}
