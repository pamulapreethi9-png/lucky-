import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { enter, gsap, reducedMotion, ScrollTrigger, useGsap } from '../lib/motion';
import { menu } from '../config';
import type { PhotoKey } from '../lib/images';
import { Dish } from './Img';
import { MenuPhoto } from './MenuPhoto';
import { Qty } from './Qty';
import { rupees, setQty, useCart } from '../lib/cart';
import { VegMark } from './Veg';

type Diet = 'all' | 'veg' | 'non';

/** One plate per photographed item, in menu order. */
const plates = menu.flatMap((c) => c.items.filter((i) => i.photo).map((i) => ({ cat: c.id, name: i.name, photo: i.photo as PhotoKey })));
const STEP = (Math.PI * 2) / plates.length;

/** The turning table: plates sit on an ellipse; the one at the front is the largest. */
function Table({ front, onPick }: { front: number; onPick: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef({ sel: 0, drift: 0 });

  const paint = () => {
    const el = root.current!;
    const rx = el.clientWidth * 0.39, ry = el.clientHeight * 0.27;
    el.querySelectorAll<HTMLElement>('.plate').forEach((p, i) => {
      const a = i * STEP - state.current.sel + state.current.drift;
      const depth = (Math.cos(a) + 1) / 2;
      p.style.transform = `translate(-50%,-50%) translate(${Math.sin(a) * rx}px, ${Math.cos(a) * ry}px) scale(${0.5 + depth * 0.65})`;
      p.style.zIndex = String(Math.round(depth * 100));
      p.style.filter = `brightness(${0.45 + depth * 0.55})`;
    });
  };

  useEffect(() => {
    let to = front * STEP;
    while (to - state.current.sel > Math.PI) to -= Math.PI * 2;
    while (to - state.current.sel < -Math.PI) to += Math.PI * 2;
    const t = gsap.to(state.current, { sel: to, duration: reducedMotion ? 0 : 1.1, ease: 'power3.inOut', onUpdate: paint });
    paint();
    window.addEventListener('resize', paint);
    return () => { t.kill(); window.removeEventListener('resize', paint); };
  }, [front]);

  useGsap(root, () => {
    ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { state.current.drift = (s.progress - 0.5) * 0.6; paint(); } });
  });

  return (
    <div className="table" ref={root}>
      <div className="table__top" aria-hidden="true" />
      {plates.map((p, i) => (
        <button className="plate" key={p.name} onClick={() => onPick(i)} aria-label={`Show ${p.name} on the menu`}>
          <Dish k={p.photo} sizes="220px" alt="" />
        </button>
      ))}
      <p className="table__name" aria-live="polite">{plates[front]?.name}</p>
    </div>
  );
}

export function Menu() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [cat, setCat] = useState(menu[0].id);
  const [front, setFront] = useState(0);
  const [q, setQ] = useState('');
  const [diet, setDiet] = useState<Diet>('all');

  const { qty } = useCart();

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    const pool = term ? menu.flatMap((c) => c.items.map((i) => ({ ...i, c: c.label }))) : (menu.find((c) => c.id === cat)?.items ?? []).map((i) => ({ ...i, c: '' }));
    return pool.filter((i) => (diet === 'all' || (diet === 'veg') === i.veg) && (!term || (i.name + ' ' + i.desc).toLowerCase().includes(term)));
  }, [cat, q, diet]);

  const choose = (id: string) => {
    setQ(''); setCat(id);
    const i = plates.findIndex((p) => p.cat === id);
    if (i >= 0) setFront(i);
  };

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 350); // list height changed
    if (!reducedMotion && list.current) gsap.fromTo(list.current.children, { rotationX: -60, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%' }, { rotationX: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out', overwrite: 'auto', clearProps: 'all' });
    return () => clearTimeout(t);
  }, [cat, q, diet]);

  useGsap(root, () => {
    enter('.table__top', '.menu__stage', { rotationX: 45, scale: 0.6, opacity: 0, transformPerspective: 900 }, { end: 'top 30%' });
    enter('.menu__head > *', '.menu__head', { y: 60, opacity: 0 }, { stagger: 0.1, end: 'top 55%' });
  });

  return (
    <section id="menu" className="menu" ref={root}>
      <div className="wrap menu__head">
        <p className="kicker">The menu</p>
        <h2 className="display">Order with your <em>eyes first.</em></h2>
      </div>
      <div className="menu__stage"><Table front={front} onPick={(i) => { setFront(i); setQ(''); setDiet('all'); setCat(plates[i].cat); }} /></div>
      <div className="wrap menu__body">
        <div className="tabs" role="group" aria-label="Menu categories">
          {menu.map((c) => <button aria-pressed={!q && cat === c.id} key={c.id} className={!q && cat === c.id ? 'is-on' : ''} onClick={() => choose(c.id)}>{c.label}</button>)}
        </div>
        <div className="menu__tools">
          <label className="search"><Search size={16} aria-hidden="true" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the menu" aria-label="Search the menu" />{q && <button onClick={() => setQ('')} aria-label="Clear search"><X size={15} /></button>}</label>
          <div className="seg" role="group" aria-label="Diet filter">
            {(['all', 'veg', 'non'] as Diet[]).map((d) => <button key={d} className={diet === d ? 'is-on' : ''} onClick={() => setDiet(d)} aria-pressed={diet === d}>{d === 'all' ? 'All' : d === 'veg' ? 'Veg' : 'Non-veg'}</button>)}
          </div>
        </div>
        <ul className="mlist" ref={list}>
          {items.map((i) => (
            <li className="mitem" key={i.name}>
              <MenuPhoto item={i} />
              <div className="mitem__txt">
                {i.tag && <span className={`badge badge--${i.tag}`}>{i.tag === 'chef' ? 'Chef’s special' : 'Popular'}</span>}
                <h3><VegMark veg={i.veg} />{i.name}</h3>
                <p>{i.desc}{i.c && <small> · {i.c}</small>}</p>
                <div className="mitem__buy">
                  <span className="price">{rupees(i.price)}</span>
                  {qty[i.name]
                    ? <Qty name={i.name} q={qty[i.name]} />
                    : <button className="add" onClick={() => setQty(i.name, 1)} aria-label={`Add ${i.name} to cart`}>Add to cart</button>}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {!items.length && <p className="mempty">Nothing matches{q ? ` “${q}”` : ' these filters'}. Try another word or clear the filters.</p>}
      </div>
    </section>
  );
}
