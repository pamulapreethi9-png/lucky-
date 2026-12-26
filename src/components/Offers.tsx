import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, scrollToId, useGsap } from '../lib/motion';
import { contact, offers, restaurant } from '../config';
import { Img } from './Img';

export function Offers() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const scroll = { trigger: '.offers__deck', start: 'top 95%', end: 'top 20%', scrub: 0.6 };
      gsap.utils.toArray<HTMLElement>('.offer__card').forEach((c, i) => {
        gsap.fromTo(c, { x: (1 - i) * 260, z: -500, rotationY: 75, rotationZ: (i - 1) * 9, opacity: 0, transformPerspective: 1400 },
          { x: 0, z: i === 1 ? 40 : -40, rotationY: (1 - i) * 17, rotationZ: (i - 1) * 2, opacity: 1, ease: 'power2.out', scrollTrigger: scroll });
      });
    });
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray<HTMLElement>('.offer').forEach((o, i) => {
        gsap.from(o.querySelector('.offer__card'), { rotationX: -42, rotationY: i % 2 ? -18 : 18, x: i % 2 ? 50 : -50, opacity: 0.1, transformPerspective: 900, transformOrigin: '50% 0%', ease: 'power2.out', scrollTrigger: { trigger: o, start: 'top 95%', end: 'top 45%', scrub: 0.5 } });
      });
    });
  });

  const wa = contact.whatsapp.replace(/\D/g, '');
  return (
    <section id="offers" className="offers" ref={root}>
      <div className="wrap">
        <p className="kicker">Offers & orders</p>
        <h2 className="display">More ways <em>to eat.</em></h2>
        <div className="offers__deck">
          {offers.map((o) => (
            <article className="offer" key={o.title}>
              <div className="offer__card">
                <Img k={o.photo} sizes="(max-width:899px) 92vw, 32vw" />
                <div className="offer__txt">
                  <p className="kicker">{o.kicker}</p>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                  {wa
                    ? <a className="link" href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${restaurant.full}, I'd like to ask: ${o.cta}`)}`} target="_blank" rel="noreferrer">{o.cta}<ArrowUpRight size={16} /></a>
                    : <button className="link" onClick={() => scrollToId('reserve')}>{o.cta}<ArrowUpRight size={16} /></button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
