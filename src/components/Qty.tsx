import { Minus, Plus } from 'lucide-react';
import { MAX_QTY, setQty } from '../lib/cart';

export function Qty({ name, q }: { name: string; q: number }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${name}`}>
      <button onClick={() => setQty(name, q - 1)} aria-label={`Remove one ${name}`}><Minus size={15} /></button>
      <output aria-live="polite">{q}</output>
      <button onClick={() => setQty(name, q + 1)} disabled={q >= MAX_QTY} aria-label={`Add one more ${name}`}><Plus size={15} /></button>
    </div>
  );
}
