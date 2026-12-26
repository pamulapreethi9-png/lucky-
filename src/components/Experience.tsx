import { useRef } from 'react';
import { gsap, useGsap } from '../lib/motion';
import { experience } from '../config';
import { Img } from './Img';

/** The dining room opens from a small window to the full screen as you scroll, then its notes arrive one by one. */
export function Experience() {
  const root = useRef<HTMLElement>(null);
  useGsap(root, () => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom bottom', scrub: 0.6 } })
      .fromTo('.room__photo', { clipPath: 'inset(24% 24% 34% 24%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2 })
      .fromTo('.room__photo img', { scale: 1.45 }, { scale: 1, duration: 2.4 }, 0)
      .from('.room h2', { y: 120, opacity: 0, duration: 0.6 }, 0.6)
      .from('.room li', { rotationY: -70, x: -40, opacity: 0, transformPerspective: 800, transformOrigin: '0% 50%', stagger: 0.3, duration: 0.5 }, 1.1);
  });
  return (
    <section id="experience" className="xp" ref={root}>
      <div className="room">
        <div className="room__photo"><Img k="bar" sizes="100vw" /></div>
        <div className="room__txt wrap">
          <h2 className="display">Come for the biryani. <em>Stay for the table.</em></h2>
          <ul>{experience.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
