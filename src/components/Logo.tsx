import { LOGO_PATHS, LOGO_VIEWBOX } from './logoPaths';
import { restaurant } from '../config';

/** The existing wordmark. With `draw`, each letter is stroked in and then filled (about 1.7s in all). */
export function Logo({ draw = false, className = '' }: { draw?: boolean; className?: string }) {
  return (
    <svg className={`logo ${draw ? 'logo--draw' : ''} ${className}`} viewBox={LOGO_VIEWBOX} role="img" aria-label={restaurant.full}>
      {LOGO_PATHS.map((d, i) => <path key={i} d={d} pathLength={1} style={{ ['--i' as string]: i }} />)}
    </svg>
  );
}
