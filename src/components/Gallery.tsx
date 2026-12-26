import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { enter, gsap, lenis, useGsap } from '../lib/motion';
import { PHOTOS, type PhotoKey } from '../lib/images';
import { Img } from './Img';

const SHOTS: PhotoKey[] = [
  'claybiryani (1)',
  'mutton (1)',
  'panner (1)',
  'bowl (1)',
  'plate (1)',
  'spoon (1)',
  'halwa (1)',
  'egg (1)',
  'spread (1)',
  'serving (1)',
  'detail (1)',
  'desserts (1)',
  'spices (1)'
];
const narrow = '(max-width: 799px)';
const useNarrow = () => useSyncExternalStore(
  (f) => { const m = window.matchMedia(narrow); m.addEventListener('change', f); return () => m.removeEventListener('change', f); },
  () => window.matchMedia(narrow).matches);

function Lightbox({ i, set }: { i: number; set: (n: number | null) => void }) {
  const start = useRef<number | null>(null);
  const n = SHOTS.length;
  const go = useCallback((d: number) => set((i + d + n) % n), [i, n, set]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') set(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    lenis?.stop();
    document.body.classList.add('menu-open');
    return () => { window.removeEventListener('keydown', k); lenis?.start(); document.body.classList.remove('menu-open'); };
  }, [go, set]);
  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onPointerDown={(e) => (start.current = e.clientX)} onPointerUp={(e) => { if (start.current !== null && Math.abs(e.clientX - start.current) > 50) go(e.clientX < start.current ? 1 : -1); start.current = null; }}>
      <button className="lb__x" onClick={() => set(null)} aria-label="Close"><X /></button>
      <button className="lb__nav lb__nav--l" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
      <figure key={i}><Img k={SHOTS[i]} sizes="100vw" eager /><figcaption>{PHOTOS[SHOTS[i]].alt} · {i + 1} / {n}</figcaption></figure>
      <button className="lb__nav lb__nav--r" onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
    </div>,
    document.body,
  );
}

export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const cols = useNarrow() ? 2 : 3;

  useGsap(root, () => {
    const amp = cols === 2 ? 24 : 40; // small drift: stays inside the padding, nothing gets cut off
    gsap.utils.toArray<HTMLElement>('.wall__col').forEach((c, i) => {
      const dir = i % 2 ? -1 : 1;
      gsap.fromTo(c, { y: amp * dir }, { y: -amp * dir, ease: 'none', scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    enter('.wall__plane', '.wall', { rotationX: 38, scale: 1.18 }, { start: 'top bottom', end: 'top 10%' });
  }, [cols]);

  return (
    <section id="gallery" className="gallery" ref={root}>
      <div className="wrap">
        <p className="kicker">Gallery</p>
        <h2 className="display">A closer <em>look.</em></h2>
      </div>
      <div className="wall">
        <div className="wall__plane">
          {Array.from({ length: cols }, (_, c) => (
            <div className="wall__col" key={c}>
              {SHOTS.map((k, i) => ({ k, i })).filter(({ i }) => i % cols === c).map(({ k, i }) => (
                <button className="shot" key={k} onClick={() => setOpen(i)} aria-label={`Open photo: ${PHOTOS[k].alt}`}><Img k={k} sizes="(max-width:799px) 48vw, 32vw" /></button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox i={open} set={setOpen} />}
    </section>
  );
}
