import {useEffect, useMemo, useState} from 'react';
import {Calendar} from '@astryxdesign/core/Calendar';
import {TextInput} from '@astryxdesign/core/TextInput';
import {getConfig, send} from './config';
import {useConsent, openCookieSettings} from './Cookies';

// Beschikbaarheid: weekdagen 17:00 of 18:30, zaterdag overdag. Zondagen en Belgische feestdagen niet.
const WEEKDAY = ['17:00', '18:30'];
const SATURDAY = ['09:00', '10:30', '14:00', '15:30'];
const KINDS = ['Bij u thuis', 'Ter plaatse', 'Online'];

type ISO = `${number}-${number}-${number}`;
const iso = (d: Date): ISO => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` as ISO;

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
function holidays(y: number) {
  const e = easter(y);
  const plus = (n: number) => iso(new Date(e.getFullYear(), e.getMonth(), e.getDate() + n));
  return new Set([`${y}-01-01`, plus(1), `${y}-05-01`, plus(39), plus(50), `${y}-07-21`, `${y}-08-15`, `${y}-11-01`, `${y}-11-11`, `${y}-12-25`]);
}

const LONG = new Intl.DateTimeFormat('nl-BE', {weekday: 'long', day: 'numeric', month: 'long'});

export function Afspraak() {
  const consent = useConsent();
  const [bookings, setBookings] = useState('');
  const [today, setToday] = useState<Date | null>(null);
  const [day, setDay] = useState<ISO | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [kind, setKind] = useState(KINDS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'mail' | 'error' | 'invalid'>('idle');

  useEffect(() => {
    setBookings(getConfig().bookingsUrl);
    setToday(new Date());
  }, []);

  const constraints = useMemo(() => {
    const sets = new Map<number, Set<string>>();
    const hol = (d: Date) => {
      if (!sets.has(d.getFullYear())) sets.set(d.getFullYear(), holidays(d.getFullYear()));
      return sets.get(d.getFullYear())!.has(iso(d));
    };
    return [(d: Date) => d.getDay() !== 0, (d: Date) => !hol(d)];
  }, []);

  if (bookings && consent === 'all') {
    return (
      <section className="appt">
        <iframe src={bookings} title="Afspraak maken bij Buro-N" loading="lazy" style={{gridColumn: '1 / -1', width: '100%', height: 760, border: 0, borderRadius: 'var(--radius-card)', background: 'var(--color-sheet)'}} referrerPolicy="strict-origin-when-cross-origin" />
      </section>
    );
  }

  const min = today ? iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)) : undefined;
  const max = today ? iso(new Date(today.getFullYear(), today.getMonth() + 3, today.getDate())) : undefined;
  const dayDate = day ? new Date(`${day}T12:00:00`) : null;
  const slots = dayDate ? (dayDate.getDay() === 6 ? SATURDAY : WEEKDAY) : [];
  const summary = dayDate && time ? `${LONG.format(dayDate)} om ${time}, ${kind.toLowerCase()}` : '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary || !name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('invalid');
      return;
    }
    setState('busy');
    const r = await send('Afspraakaanvraag via buro-n.be', {naam: name, email, afspraak: summary});
    setState(r);
  };

  return (
    <section className="appt">
      <section className="appt__cal">
        {today && (
          <Calendar
            value={day as never}
            onChange={(v: string) => {
              setDay(v as ISO);
              setTime(null);
              setState('idle');
            }}
            min={min as never}
            max={max as never}
            dateConstraints={constraints}
            weekStartsOn="mon"
            hasVariableRowCount
          />
        )}
        <p className="muted" style={{marginTop: 'var(--space-md)'}}>
          Weekdagen ’s avonds om 17:00 of 18:30, zaterdag overdag. Zondagen en feestdagen zijn niet beschikbaar.
        </p>
        {bookings && (
          <p className="muted">
            Liever meteen vastleggen?{' '}
            <a className="link" href={bookings.replace('?gv=true', '')} target="_blank" rel="noopener noreferrer">
              Kies een vrij moment in de agenda van Buro-N
            </a>
          </p>
        )}
      </section>
      <form className="appt__side" onSubmit={submit} noValidate>
        <fieldset className="choice">
          <legend>{dayDate ? `Uur op ${LONG.format(dayDate)}` : 'Kies eerst een dag in de kalender'}</legend>
          <section className="slots">
            {slots.map((s) => (
              <button key={s} type="button" className="slot" aria-pressed={time === s} onClick={() => setTime(s)}>
                {s}
              </button>
            ))}
          </section>
        </fieldset>
        <fieldset className="choice">
          <legend>Soort gesprek</legend>
          <section className="choice__row">
            {KINDS.map((k) => (
              <span key={k}>
                <input type="radio" id={`kind-${k}`} name="soort" value={k} checked={kind === k} onChange={() => setKind(k)} />
                <label htmlFor={`kind-${k}`}>{k}</label>
              </span>
            ))}
          </section>
        </fieldset>
        <section className="appt__fields">
          <TextInput label="Naam" value={name} onChange={setName} autoComplete="name" htmlName="naam" />
          <TextInput label="E-mail" type="email" value={email} onChange={setEmail} autoComplete="email" htmlName="email" inputMode="email" />
        </section>
        <section className="form-foot">
          <button type="submit" className="btn btn--line" disabled={state === 'busy'} aria-busy={state === 'busy'}>
            {summary ? 'Afspraak aanvragen' : 'Kies een dag en een uur'}
          </button>
        </section>
        <p className="status" role="status">
          {state === 'invalid' && 'Kies een dag en een uur, en vul uw naam en e-mailadres in.'}
          {state === 'sent' && `Uw aanvraag voor ${summary} is verstuurd. Nicolas bevestigt de afspraak per mail.`}
          {state === 'mail' && 'Uw mailprogramma opent met de aanvraag. Verstuur die mail om de afspraak aan te vragen.'}
          {state === 'error' && 'Versturen lukte niet. Mail of bel ons gerust.'}
        </p>
        {bookings && consent !== 'all' && (
          <p className="muted">
            Liever meteen in de agenda van Google kiezen?{' '}
            <button type="button" className="link" style={{background: 'none', border: 0, padding: 0, font: 'inherit', cursor: 'pointer'}} onClick={openCookieSettings}>
              Sta externe diensten toe
            </button>{' '}
            of <a className="link" href={bookings} target="_blank" rel="noopener">open de agenda bij Google</a>.
          </p>
        )}
      </form>
    </section>
  );
}
