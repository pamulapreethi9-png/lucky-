import { useState } from 'react';
import { PHOTOS, isLocal, localUrl, unsplash, type PhotoKey } from '../lib/images';

const WIDTHS = [480, 800, 1200, 1800];

export function Img({ k, sizes = '50vw', eager = false, className = '', alt }:
  { k: PhotoKey; sizes?: string; eager?: boolean; className?: string; alt?: string }) {
  const [bad, setBad] = useState<PhotoKey | null>(null);
  const label = alt ?? PHOTOS[k].alt;
  if (bad === k) return <span className={`img-fail ${className}`} role="img" aria-label={label}>{label}</span>;
  if (isLocal(k)) return <img className={`img img--food ${className}`} src={localUrl(k)} alt={label} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(k)} />;
  return (
    <img className={`img ${className}`} src={unsplash(k, 1200)} srcSet={WIDTHS.map((w) => `${unsplash(k, w)} ${w}w`).join(', ')}
      sizes={sizes} alt={label} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(k)} />
  );
}

/** A dish floating without a background. */
export function Dish({ k, sizes = '40vw', eager = false, className = '', alt }:
  { k: PhotoKey; sizes?: string; eager?: boolean; className?: string; alt?: string }) {
  return (
    <span className={`dish ${isLocal(k) ? 'dish--cut' : 'dish--photo'} ${className}`}>
      {isLocal(k) ? <img src={localUrl(k)} alt={alt ?? PHOTOS[k].alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        : <Img k={k} sizes={sizes} eager={eager} alt={alt} />}
    </span>
  );
}
