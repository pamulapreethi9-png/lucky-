import { useCallback, useEffect, useRef, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { contact, ordering, restaurant } from '../config';
import { clearCart, rupees, useCart } from '../lib/cart';
import { lenis } from '../lib/motion';
import { Qty } from './Qty';
import { VegMark } from './Veg';

type Kind = 'Delivery' | 'Takeaway' | 'Dine-in';
type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'unconnected' | 'error' | 'copied';
const digits = (s: string) => s.replace(/\D/g, '');

export function Cart() {
  const { lines, count, total } = useCart();
  const [open, setOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', kind: 'Delivery' as Kind, address: '', table: '', notes: '' });
  const [err, setErr] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const panel = useRef<HTMLDivElement>(null);
  const wa = digits(contact.whatsapp);

  const close = useCallback(() => { setOpen(false); setCheckout(false); setStatus('idle'); }, []);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    lenis?.stop();
    document.body.classList.add('menu-open');
    panel.current?.focus();
    return () => { window.removeEventListener('keydown', key); lenis?.start(); document.body.classList.remove('menu-open'); before?.focus(); };
  }, [open, close]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF((v) => ({ ...v, [k]: e.target.value })); setStatus('idle'); setErr(({ [k]: _, ...rest }) => rest); };

  const message = () => [
    `New order — ${restaurant.full}`,
    '',
    ...lines.map((l) => `${l.q} × ${l.item.name} @ ${rupees(l.item.price)} = ${rupees(l.sum)}`),
    '',
    `Items: ${count}`,
    `Total: ${rupees(total)}`,
    checkout && `Order type: ${f.kind}`,
    f.name && `Name: ${f.name.trim()}`,
    f.phone && `Phone: ${f.phone}`,
    f.kind === 'Delivery' && f.address && `Address: ${f.address.trim()}`,
    f.kind === 'Dine-in' && f.table && `Table: ${f.table}`,
    f.notes && `Notes: ${f.notes.trim()}`,
  ].filter((x) => x !== false).join('\n').replace(/\n{3,}/g, '\n\n').trim();

  const valid = () => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = 'Please enter your name';
    if (digits(f.phone).length < 10) e.phone = 'Enter a 10-digit phone number';
    if (f.kind === 'Delivery' && !f.address.trim()) e.address = 'Enter your delivery address';
    setErr(e);
    return !Object.keys(e).length;
  };

  const sendWhatsApp = async () => {
    if (wa) { window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener'); setStatus('whatsapp'); return; }
    try { await navigator.clipboard.writeText(message()); setStatus('copied'); } catch { setStatus('unconnected'); }
  };

  const place = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    if (!ordering.endpoint) { if (wa) await sendWhatsApp(); else setStatus('unconnected'); return; }
    setStatus('sending');
    try {
      const r = await fetch(ordering.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...f, items: lines.map((l) => ({ name: l.item.name, qty: l.q, price: l.item.price })), total, message: message() }) });
      if (!r.ok) throw new Error(String(r.status));
      clearCart(); setStatus('sent'); setCheckout(false);
    } catch { setStatus('error'); }
  };

  const field = (k: 'name' | 'phone' | 'address' | 'table' | 'notes', label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="cfld">
      <span>{label}</span>
      <input value={f[k]} onChange={set(k)} aria-invalid={Boolean(err[k])} {...props} />
      {err[k] && <em>{err[k]}</em>}
    </label>
  );

  return (
    <>
      {count > 0 && !open && (
        <button className="cartbar" onClick={() => setOpen(true)}>
          <ShoppingBag size={18} aria-hidden="true" /><span>{count} {count === 1 ? 'item' : 'items'}</span><b>{rupees(total)}</b><span className="cartbar__go">View order</span>
        </button>
      )}
      {open && (
        <div className="cart" onClick={close}>
          <div className="cart__panel" ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Your order" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <header><h2>{checkout ? 'Checkout' : 'Your order'}</h2><button onClick={close} aria-label="Close"><X /></button></header>
            {status === 'sent' && <p className="cart__note" role="status">Your order has been sent. The restaurant will contact you to confirm it.</p>}
            {!lines.length && status !== 'sent' && <p className="cart__note">Your order is empty. Add dishes from the menu.</p>}
            {lines.length > 0 && !checkout && (
              <>
                <ul className="cart__lines">
                  {lines.map((l) => (
                    <li key={l.item.name}>
                      <div><h3><VegMark veg={l.item.veg} />{l.item.name}</h3><p>{rupees(l.item.price)} each</p></div>
                      <Qty name={l.item.name} q={l.q} />
                      <b>{rupees(l.sum)}</b>
                    </li>
                  ))}
                </ul>
                <button className="cart__clear" onClick={clearCart}>Clear order</button>
              </>
            )}
            {lines.length > 0 && (
              <form onSubmit={place} noValidate>
                {checkout && (
                  <>
                    <div className="seg" role="group" aria-label="Order type">
                      {(['Delivery', 'Takeaway', 'Dine-in'] as Kind[]).map((k) => <button type="button" key={k} className={f.kind === k ? 'is-on' : ''} aria-pressed={f.kind === k} onClick={() => setF((v) => ({ ...v, kind: k }))}>{k}</button>)}
                    </div>
                    {field('name', 'Name', { autoComplete: 'name' })}
                    {field('phone', 'Phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
                    {f.kind === 'Delivery' && field('address', 'Delivery address', { autoComplete: 'street-address' })}
                    {f.kind === 'Dine-in' && field('table', 'Table number (optional)', { inputMode: 'numeric' })}
                    {field('notes', 'Cooking notes (optional)')}
                    <ul className="cart__summary">{lines.map((l) => <li key={l.item.name}><span>{l.q} × {l.item.name}</span><span>{rupees(l.sum)}</span></li>)}</ul>
                  </>
                )}
                <div className="cart__total"><span>Total · {count} {count === 1 ? 'item' : 'items'}</span><b>{rupees(total)}</b></div>
                <p className="cart__fine">Any taxes or delivery charges are confirmed by the restaurant.</p>
                {checkout
                  ? <button className="btn btn--solid" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Place order'}</button>
                  : <button className="btn btn--solid" type="button" onClick={() => { setCheckout(true); setStatus('idle'); }}>Checkout</button>}
                <button className="btn" type="button" onClick={() => { if (!checkout || valid()) void sendWhatsApp(); }}>{wa ? 'Order on WhatsApp' : 'Copy order for WhatsApp'}</button>
                {checkout && <button className="cart__clear" type="button" onClick={() => setCheckout(false)}>Back to order</button>}
                <p className="cart__note" role="status">
                  {status === 'whatsapp' && 'WhatsApp is opening with your order. Press send there to place it.'}
                  {status === 'copied' && 'Order copied. WhatsApp ordering isn’t connected yet, so nothing was sent.'}
                  {status === 'unconnected' && 'Online ordering isn’t connected yet, so nothing was sent. Please contact the restaurant directly.'}
                  {status === 'error' && 'Sorry, we couldn’t send your order. Please try again.'}
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
