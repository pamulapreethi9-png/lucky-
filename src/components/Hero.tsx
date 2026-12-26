import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion, scrollToId, useGsap } from '../lib/motion';
import { restaurant, signature } from '../config';
import { Dish } from './Img';

const slides = signature.slice(0, 3);

export function Hero({ go }: { go: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const d = slides[i];
  const others = [slides[(i + 1) % slides.length], slides[(i + 2) % slides.length]];

  // turns to the next dish on its own until the guest picks one, and only while the hero is on screen
  useEffect(() => {
    if (!go || held || reducedMotion) return;
    const t = window.setInterval(() => { if (window.scrollY < window.innerHeight * 0.4 && !document.hidden) setI((n) => (n + 1) % slides.length); }, 5200);
    return () => clearInterval(t);
  }, [go, held]);

  useEffect(() => {
    const el = root.current!;
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      gsap.to(el, { '--mx': e.clientX / window.innerWidth - 0.5, '--my': e.clientY / window.innerHeight - 0.5, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);

  useGsap(root, () => {
    const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to('.hero__word', { yPercent: 55, opacity: 0.15, ease: 'none', scrollTrigger: scrub });
    gsap.to('.hero__plate', { y: 90, rotation: 14, scale: 1.08, ease: 'none', scrollTrigger: scrub });
    gsap.to('.hero__sat--a', { y: -190, rotation: -30, ease: 'none', scrollTrigger: scrub });
    gsap.to('.hero__sat--b', { y: -90, rotation: 26, ease: 'none', scrollTrigger: scrub });
  });

  return (
    <section id="home" className={`hero ${go ? 'is-on' : ''}`} ref={root} style={{ ['--stage' as string]: d.color }}>
      <div className="hero__word" aria-hidden="true">
        <span key={d.id}>{Array.from(d.word).map((c, n) => <i key={n} style={{ ['--i' as string]: n }}>{c}</i>)}</span>
      </div>

      <div className="hero__scene">
        {others.map((o, n) => (
          <div className={`hero__sat hero__sat--${n ? 'b' : 'a'}`} key={n}><div className="depth"><Dish key={o.id} k={o.photo} sizes="20vw" eager alt="" /></div></div>
        ))}
        <div className="hero__plate"><div className="depth"><Dish key={d.id} k={d.photo} sizes="(max-width:900px) 85vw, 50vw" eager /></div></div>
      </div>

      <div className="hero__copy">
        <p className="kicker">{restaurant.cuisine}</p>
        <h1><span className="sr">{restaurant.full}: </span>{restaurant.tagline}</h1>
        <p className="hero__desc" key={d.id}><b>{d.name}.</b> {d.desc}</p>
        <div className="row">
          <button className="btn btn--solid" onClick={() => scrollToId('reserve')}>Reserve a table</button>
          <button className="btn" onClick={() => scrollToId('menu')}>Explore the menu</button>
        </div>
      </div>

      <div className="hero__tabs" role="group" aria-label="Featured dishes">
        {slides.map((s, n) => (
          <button key={s.id} aria-pressed={n === i} className={n === i ? 'is-on' : ''} onClick={() => { setHeld(true); setI(n); }}>
            <Dish k={s.photo} sizes="64px" eager alt="" /><span>{s.name.replace(/ (Dum )?Biryani$/, '')}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
