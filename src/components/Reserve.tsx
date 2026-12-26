import { useRef, useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { enter, useGsap } from '../lib/motion';
import { contact, reservation, restaurant } from '../config';
import { Img } from './Img';

export const directionsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([restaurant.full, contact.address, contact.city].filter(Boolean).join(' '))}`;
const digits = (s: string) => s.replace(/\D/g, '');
const todayStr = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

type Status = { kind: 'idle' | 'sending' | 'sent' | 'whatsapp' | 'unconnected' | 'error'; msg?: string };

export function Reserve() {
  const root = useRef<HTMLElement>(null);
  const [guests, setGuests] = useState(2);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [err, setErr] = useState<Record<string, string>>({});

  useGsap(root, () => {
    enter('.rs__paper', '.rs__stage', { rotationX: -48, y: 80, scale: 0.92, transformPerspective: 1300, transformOrigin: '50% 0%' }, { end: 'top 30%' });
    enter('.rs__photo', '.rs__aside', { rotationY: -40, x: 80, opacity: 0, transformPerspective: 1100 });
  });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = Object.fromEntries(f.entries()) as Record<string, string>;
    const errors: Record<string, string> = {};
    if (!v.name?.trim()) errors.name = 'Please enter your name';
    if (digits(v.phone || '').length < 7) errors.phone = 'Enter a valid phone number';
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'Enter a valid email';
    if (!v.date || v.date < todayStr()) errors.date = 'Choose today or a future date';
    if (!v.time) errors.time = 'Choose a time';
    setErr(errors);
    if (Object.keys(errors).length) return;

    const payload = { restaurant: restaurant.full, name: v.name.trim(), phone: v.phone, email: v.email || '', date: v.date, time: v.time, guests, requests: v.requests || '' };
    const text = `Table request — ${restaurant.full}\nName: ${payload.name}\nGuests: ${guests}\nDate: ${payload.date} at ${payload.time}\nPhone: ${payload.phone}${payload.email ? `\nEmail: ${payload.email}` : ''}${payload.requests ? `\nNotes: ${payload.requests}` : ''}`;

    if (reservation.endpoint) {
      setStatus({ kind: 'sending' });
      try {
        const r = await fetch(reservation.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error(String(r.status));
        setStatus({ kind: 'sent' });
        (e.target as HTMLFormElement).reset(); setGuests(2);
      } catch { setStatus({ kind: 'error' }); }
    } else if (contact.whatsapp) {
      window.open(`https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus({ kind: 'whatsapp' });
    } else {
      setStatus({ kind: 'unconnected' });
    }
  };

  const hours = contact.hours.filter((h) => h.time);
  return (
    <section id="reserve" className="rs" ref={root}>
      <div className="wrap rs__stage">
        <div className="rs__paper">
          <h2 className="display">Pull up <em>a chair.</em></h2>
          <p className="rs__sub">Reservations & contact</p>
          <form className="rs__form" onSubmit={submit} noValidate>
            <div className={`fld ${err.name ? 'has-err' : ''}`}><label htmlFor="r-name">Name</label><input id="r-name" name="name" autoComplete="name" /><em>{err.name}</em></div>
            <div className="two">
              <div className={`fld ${err.phone ? 'has-err' : ''}`}><label htmlFor="r-phone">Phone</label><input id="r-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" /><em>{err.phone}</em></div>
              <div className={`fld ${err.email ? 'has-err' : ''}`}><label htmlFor="r-email">Email <small>(optional)</small></label><input id="r-email" name="email" type="email" autoComplete="email" /><em>{err.email}</em></div>
            </div>
            <div className="two">
              <div className={`fld ${err.date ? 'has-err' : ''}`}><label htmlFor="r-date">Date</label><input id="r-date" name="date" type="date" min={todayStr()} /><em>{err.date}</em></div>
              <div className={`fld ${err.time ? 'has-err' : ''}`}><label htmlFor="r-time">Time</label>
                <select id="r-time" name="time" defaultValue=""><option value="" disabled>Select</option>{reservation.slots.map((s) => <option key={s}>{s}</option>)}</select><em>{err.time}</em></div>
            </div>
            <div className="fld"><label id="g-l">Guests</label>
              <div className="step" role="group" aria-labelledby="g-l">
                <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests"><Minus size={16} /></button>
                <output aria-live="polite">{guests}</output>
                <button type="button" onClick={() => setGuests((g) => Math.min(reservation.maxGuests, g + 1))} aria-label="More guests"><Plus size={16} /></button>
              </div>
            </div>
            <div className="fld"><label htmlFor="r-req">Special requests <small>(optional)</small></label><textarea id="r-req" name="requests" rows={3} /></div>
            <button className="btn btn--solid" type="submit" disabled={status.kind === 'sending'}><span>{status.kind === 'sending' ? 'Sending…' : 'Request a table'}</span></button>
            <p className={`status status--${status.kind}`} role="status" aria-live="polite">
              {status.kind === 'sent' && 'Thank you — your request has been sent. The restaurant will contact you to confirm your table.'}
              {status.kind === 'whatsapp' && 'WhatsApp is opening with your request. Send it there and the restaurant will reply to confirm.'}
              {status.kind === 'error' && 'Sorry, we couldn’t send that. Please try again or contact the restaurant directly.'}
              {status.kind === 'unconnected' && 'Online booking isn’t connected yet, so nothing was sent. Please contact the restaurant directly to book.'}
            </p>
          </form>
        </div>
        <aside className="rs__aside">
          <div className="rs__photo"><Img k="dining" sizes="(max-width:999px) 92vw, 36vw" /></div>
          <div className="rs__info">
            <ul className="info">
              {contact.address && <li><MapPin size={18} /><span>{contact.address}{contact.city ? `, ${contact.city}` : ''}</span></li>}
              {contact.phone && <li><Phone size={18} /><a href={`tel:${digits(contact.phone)}`}>{contact.phone}</a></li>}
              {contact.whatsapp && <li><MessageCircle size={18} /><a href={`https://wa.me/${digits(contact.whatsapp)}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>}
              {contact.email && <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {hours.length > 0 && <li><Clock size={18} /><span>{hours.map((h) => <span className="hr" key={h.days}><b>{h.days}</b> {h.time}</span>)}</span></li>}
            </ul>
            <a className="btn btn--ghost" href={directionsUrl()} target="_blank" rel="noreferrer"><span>Get directions</span></a>
            {contact.address && (
              <div className="map"><iframe title={`Map to ${restaurant.full}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(`${restaurant.full} ${contact.address} ${contact.city}`)}&output=embed`} /></div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
