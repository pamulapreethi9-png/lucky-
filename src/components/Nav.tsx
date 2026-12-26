import { useEffect, useState } from 'react';
import { nav, restaurant } from '../config';
import { scrollToId } from '../lib/motion';
import { Logo } from './Logo';

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const els = ['home', ...nav.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((e) => io.observe(e));
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); const was = open; setOpen(false); setTimeout(() => scrollToId(id), was ? 300 : 0); };

  return (
    <>
      <header className={`nav ${solid || open ? 'is-solid' : ''}`}>
        <a href="#home" className="nav__brand" onClick={go('home')} aria-label={`${restaurant.full} — home`}><Logo /></a>
        <nav className="nav__links" aria-label="Primary">
          {nav.filter((n) => n.id !== 'reserve').map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} onClick={go(n.id)}>{n.label}</a>)}
        </nav>
        <a className="nav__cta" href="#reserve" onClick={go('reserve')}>Reserve</a>
        <button className="nav__burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}><i /><i /></button>
      </header>
      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`} inert={!open}>
        <ul>{nav.map((n, i) => <li key={n.id} style={{ ['--i' as string]: i }}><a href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a></li>)}</ul>
      </div>
    </>
  );
}
