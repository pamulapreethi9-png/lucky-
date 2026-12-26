import { useEffect, useRef, useState } from 'react';
import { lenis, reducedMotion } from '../lib/motion';
import { restaurant } from '../config';
import { Logo } from './Logo';

export function Preloader({ onDone }: { onDone: () => void }) {
  const [state, setState] = useState<'draw' | 'out' | 'gone'>(reducedMotion ? 'gone' : 'draw');
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useEffect(() => {
    if (reducedMotion) { done.current(); return; }
    lenis?.stop();
    const a = window.setTimeout(() => { setState('out'); lenis?.start(); done.current(); }, 1800);
    const b = window.setTimeout(() => setState('gone'), 2300);
    return () => { clearTimeout(a); clearTimeout(b); lenis?.start(); };
  }, []);
  if (state === 'gone') return null;
  return (
    <div className={`pre ${state === 'out' ? 'pre--out' : ''}`} aria-hidden="true">
      <Logo draw className="pre__logo" />
      <p className="pre__meta">{restaurant.cuisine}</p>
    </div>
  );
}
