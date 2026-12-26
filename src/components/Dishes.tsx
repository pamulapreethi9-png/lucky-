import { useRef } from 'react';
import { gsap, ScrollTrigger, useGsap, scrollToId } from '../lib/motion';
import { signature } from '../config';
import { Dish } from './Img';
import { VegMark } from './Veg';

/**
 * Full-screen colour scenes that stack with CSS sticky (no pinning, nothing to trap the scroll).
 * Every frame is derived from where the scenes currently sit, so it runs identically up and down.
 */
export function Dishes() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, () => {
    const scenes = gsap.utils.toArray<HTMLElement>('.scene', root.current);
    const clamp = gsap.utils.clamp(0, 1);
    const paint = () => {
      const vh = window.innerHeight, k = window.innerWidth < 760 ? 0.55 : 1;
      const tops = scenes.map((s) => s.getBoundingClientRect().top);
      scenes.forEach((s, i) => {
        const inn = 1 - clamp(tops[i] / vh);                                 // 0 → 1 as it arrives
        const out = i + 1 < scenes.length ? 1 - clamp(tops[i + 1] / vh) : 0; // 0 → 1 as it is covered
        const side = i % 2 ? -1 : 1;
        const q = (sel: string) => s.querySelector(sel);
        gsap.set(q('.scene__in'), { scale: 1 - 0.1 * out, rotationX: 10 * out * k, transformPerspective: 1200, transformOrigin: '50% 0%', filter: `brightness(${1 - 0.6 * out})` });
        gsap.set(q('.scene__plate'), { x: (1 - inn) * 260 * side * k, rotationY: (1 - inn) * -55 * side * k, rotation: (1 - inn) * 90 * side - out * 20 * side, scale: 0.7 + 0.3 * inn, transformPerspective: 1000 });
        gsap.set(q('.scene__word'), { xPercent: (1 - inn) * 40 * side - out * 12 * side });
        gsap.set(q('.scene__txt'), { y: (1 - inn) * 110, opacity: clamp(inn * 1.8 - 0.8) });
      });
    };
    ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: paint, onRefresh: paint, onToggle: paint });
    paint();
  });

  return (
    <section id="dishes" className="dishes" ref={root}>
      <div className="wrap dishes__head">
        <p className="kicker">Signature dishes</p>
        <h2 className="display">Plates you’ll <em>talk about.</em></h2>
      </div>
      {signature.map((d, i) => (
        <article className={`scene ${i % 2 ? 'scene--flip' : ''}`} key={d.id}>
          <div className="scene__in" style={{ ['--stage' as string]: d.color }}>
            <span className="scene__word" aria-hidden="true">{d.word}</span>
            <div className="scene__plate"><Dish k={d.photo} sizes="(max-width:900px) 80vw, 46vw" alt={d.name} /></div>
            <div className="scene__txt">
              <p className="scene__tag"><VegMark veg={d.veg} />{d.tag}</p>
              <h3>{d.name}</h3>
              <p>{d.desc}</p>
              {d.price && <p className="price">{d.price}</p>}
              <button className="btn" onClick={() => scrollToId('menu')}>See the menu</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
