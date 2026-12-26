import { useState } from 'react';
import type { MenuItem } from '../config';
import { Dish } from './Img';

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Shows the dish photo. Items without one look for public/photos/menu/<slug>.webp, else show their initial. */
export function MenuPhoto({ item }: { item: MenuItem }) {
  const [missing, setMissing] = useState(false);
  if (item.photo) return <Dish k={item.photo} sizes="88px" alt={item.name} />;
  return (
    <span className="ph">
      {missing
        ? <span aria-hidden="true">{item.name[0]}</span>
        : <img src={`${import.meta.env.BASE_URL}photos/menu/${slug(item.name)}.webp`} alt={item.name} loading="lazy" onError={() => setMissing(true)} />}
    </span>
  );
}
