import { useRef } from 'react';
import { Star } from 'lucide-react';
import { enter, gsap, useGsap } from '../lib/motion';
import { reviews } from '../config';

/** Renders only when genuine reviews are supplied in config.ts. */
export function Reviews() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('.quote').forEach((q, i) => {
      enter(q.firstElementChild!, q, { rotationY: i % 2 ? 40 : -40, x: i % 2 ? 80 : -80, opacity: 0, transformPerspective: 1100 }, { end: 'top 55%' });
    });
  });
  if (!reviews.length) return null;
  return (
    <section id="reviews" className="rev" ref={root}>
      <div className="wrap">
        <p className="kicker">Kind words</p>
        <h2 className="display">Straight from <em>the table.</em></h2>
        {reviews.map((r, i) => (
          <figure className="quote" key={i}>
            <div>
              {r.rating && <p className="stars" aria-label={`${r.rating} out of 5`}>{Array.from({ length: r.rating }, (_, k) => <Star key={k} size={16} fill="currentColor" />)}</p>}
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>{r.name}{r.source ? ` · ${r.source}` : ''}</figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
