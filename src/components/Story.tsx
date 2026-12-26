// Horizontal sliding images
enter(
  '.story__frame',
  '.story__media',
  { opacity: 0, x: 100 },
  { end: 'top 55%' }
);

gsap.utils.toArray<HTMLElement>('.pillar').forEach((p, i) => {
  enter(
    p.querySelector('.pillar__img')!,
    p,
    { opacity: 0, x: i % 2 === 0 ? 80 : -80 },
    { start: `top ${98 - i * 4}%`, end: 'top 50%' }
  );
});
import { useRef } from 'react';
import { enter, gsap, useGsap } from '../lib/motion';
import { signature, story } from '../config';
import { Img } from './Img';
import type { PhotoKey } from '../lib/images';

const PILLAR_PHOTOS: PhotoKey[] = ['wholespice', 'spices', 'pot'];

export function Story() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, () => {
  gsap.fromTo(
    '.story__frame',
    { opacity: 0, x: 100 },
    {
      opacity: 1,
      x: 0,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: root.current,
        start: 'top 75%',
      },
    }
  );

  gsap.utils.toArray<HTMLElement>('.pillar__img').forEach((img, i) => {
    gsap.fromTo(
      img,
      { opacity: 0, x: i % 2 === 0 ? 100 : -100 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: img,
          start: 'top 85%',
        },
      }
    );
  });
});

  const dishes = signature.map((d) => d.name);
  return (
    <section id="story" className="story" ref={root}>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__run">{[...dishes, ...dishes, ...dishes].map((n, i) => <span key={i}>{n}</span>)}</div>
      </div>
      <div className="wrap story__grid">
        <div>
          <h2 className="kicker">{story.eyebrow}</h2>
          <p className="story__text">{story.statement.split(' ').map((w, i) => <span key={i}><i>{w}</i> </span>)}</p>
        </div>
        <div className="story__media"><div className="story__frame"><Img k="serving" sizes="(max-width:900px) 92vw, 42vw" /></div></div>
      </div>
      <ol className="wrap pillars">
        {story.pillars.map((p, i) => (
          <li className="pillar" key={p.n}>
            <div className="pillar__card">
              <div className="pillar__img"><Img k={PILLAR_PHOTOS[i % PILLAR_PHOTOS.length]} sizes="(max-width:760px) 92vw, 30vw" /></div>
              <h3>{p.t}</h3><p>{p.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
