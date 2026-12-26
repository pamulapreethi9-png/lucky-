import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { enter, gsap, scrollToId, useGsap } from '../lib/motion';
import { contact, nav, restaurant } from '../config';
import { PHOTOS } from '../lib/images';
import { directionsUrl } from './Reserve';
import { Img } from './Img';
import { Logo } from './Logo';

const digits = (s: string) => s.replace(/\D/g, '');

export function Cta() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, () => {
    gsap.fromTo('.cta__bg', { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    enter('.cta h2', root.current!, { scale: 0.7, rotationX: 40, opacity: 0, transformPerspective: 800 }, { end: 'top 30%' });
  });
  const contactHref = contact.phone ? `tel:${digits(contact.phone)}` : contact.whatsapp ? `https://wa.me/${digits(contact.whatsapp)}` : contact.email ? `mailto:${contact.email}` : '';
  return (
    <section id="cta" className="cta" ref={root}>
      <div className="cta__bg"><Img k="longtable" sizes="100vw" alt="" /></div>
      <div className="wrap">
        <h2 className="display">{restaurant.closing}</h2>
        <div className="row">
          <button className="btn btn--solid" onClick={() => scrollToId('reserve')}>Reserve a table</button>
          <a className="btn" href={directionsUrl()} target="_blank" rel="noreferrer">Get directions</a>
          {contactHref && <a className="btn" href={contactHref} target={contactHref.startsWith('http') ? '_blank' : undefined} rel="noreferrer">Contact us</a>}
        </div>
      </div>
    </section>
  );
}

function Credits({ onClose }: { onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return createPortal(
    <div className="credits" role="dialog" aria-modal="true" aria-label="Photo credits" onClick={onClose}>
      <div className="credits__box" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <button className="lb__x" onClick={onClose} aria-label="Close"><X /></button>
        <h3>Photos from Unsplash</h3>
        <ul>{Object.entries(PHOTOS).filter(([, p]) => !('local' in p)).map(([k, p]) => <li key={k}>{'page' in p && p.page ? <a href={`https://unsplash.com/photos/${p.page}`} target="_blank" rel="noreferrer">{p.alt}</a> : p.alt}</li>)}</ul>
      </div>
    </div>,
    document.body,
  );
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const [credits, setCredits] = useState(false);
  useGsap(root, () => {
    enter('.footer__mark', '.footer__stage', { yPercent: 70, rotationX: -60, transformPerspective: 900 }, { start: 'top bottom', end: 'bottom bottom' });
  });
  return (
    <footer className="footer" ref={root}>
      <div className="wrap">
        <nav aria-label="Footer">{nav.map((n) => <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}>{n.label}</a>)}</nav>
        <div className="footer__stage"><Logo className="footer__mark" /></div>
        <p className="footer__small">© {new Date().getFullYear()} {restaurant.full}{contact.city ? ` · ${contact.city}` : ''} · <button onClick={() => setCredits(true)}>Photo credits</button></p>
      </div>
      {credits && <Credits onClose={() => setCredits(false)} />}
    </footer>
  );
}
