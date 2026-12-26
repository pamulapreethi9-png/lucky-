export const VegMark = ({ veg }: { veg: boolean }) => (
  <span className={`vm ${veg ? 'vm--veg' : 'vm--non'}`} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}><i /></span>
);
