import {useEffect, useState} from 'react';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {OFFERTE, SITE} from '../content';
import {getConfig, send} from './config';

function Choice({legend, name, options, value, onChange}: {legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void}) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <section className="choice__row">
        {options.map((o) => (
          <span key={o}>
            <input type="radio" id={`${name}-${o}`} name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <label htmlFor={`${name}-${o}`}>{o}</label>
          </span>
        ))}
      </section>
    </fieldset>
  );
}

export function Offerte() {
  const [service, setService] = useState(OFFERTE.services[3]);
  const [kind, setKind] = useState(OFFERTE.kinds[1]);
  const [use, setUse] = useState(OFFERTE.uses[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [place, setPlace] = useState('');
  const [phone, setPhone] = useState('');
  const [text, setText] = useState('');
  const [trap, setTrap] = useState('');
  const [upload, setUpload] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'mail' | 'error' | 'invalid'>('idle');

  useEffect(() => setUpload(getConfig().uploadUrl), []);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailOk) {
      setState('invalid');
      return;
    }
    setState('busy');
    const r = await send('Offerteaanvraag via buro-n.be', {
      aanvraag: `${service}, ${kind.toLowerCase()}, ${use.toLowerCase()}`,
      naam: name,
      email,
      gemeente: place,
      telefoon: phone,
      omschrijving: text,
      _gotcha: trap,
    });
    setState(r);
  };

  return (
    <section className="offerte">
      <aside className="offerte__aside">
        <p className="lead">
          Vertel wat u nodig hebt. Nicolas bekijkt uw aanvraag persoonlijk en bezorgt u een prijs per mail.
        </p>
        <ul>
          {OFFERTE.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="muted">
          Liever bellen? <a className="link" href={SITE.phoneHref}>{SITE.phone}</a>
        </p>
      </aside>
      <form onSubmit={submit} noValidate aria-describedby="offerte-status">
        <Choice legend="Dienst" name="dienst" options={OFFERTE.services} value={service} onChange={setService} />
        <Choice legend="Project" name="project" options={OFFERTE.kinds} value={kind} onChange={setKind} />
        <Choice legend="Gebouw" name="gebouw" options={OFFERTE.uses} value={use} onChange={setUse} />
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0}} />
        <section className="fields">
          <TextInput label="Naam" value={name} onChange={setName} autoComplete="name" htmlName="naam" size="lg" status={state === 'invalid' && !name.trim() ? {type: 'error', message: 'Vul uw naam in.'} : undefined} />
          <TextInput label="E-mail" type="email" value={email} onChange={setEmail} autoComplete="email" htmlName="email" inputMode="email" size="lg" status={state === 'invalid' && !emailOk ? {type: 'error', message: 'Schrijf het adres als naam@voorbeeld.be.'} : undefined} />
          <TextInput label="Gemeente van het project" value={place} onChange={setPlace} htmlName="gemeente" autoComplete="address-level2" size="lg" />
          <TextInput label="Telefoon" type="tel" value={phone} onChange={setPhone} htmlName="telefoon" autoComplete="tel" inputMode="tel" size="lg" />
          <section className="full">
            <TextArea label="Korte omschrijving van uw project" value={text} onChange={setText} htmlName="omschrijving" rows={5} />
          </section>
        </section>
        <p className="upload">
          {upload ? (
            <>
              Plannen, pdf of foto’s?{' '}
              <a className="link" href={upload} target="_blank" rel="noopener">
                Laad ze veilig op via Google Drive
              </a>
              .
            </>
          ) : (
            <>Plannen, pdf of foto’s? Na uw aanvraag ontvangt u een mail waarop u ze kan terugsturen.</>
          )}
        </p>
        <section className="form-foot">
          <button type="submit" className="btn" disabled={state === 'busy'} aria-busy={state === 'busy'}>
            Aanvraag versturen
          </button>
        </section>
        <p className="status" id="offerte-status" role="status">
          {state === 'invalid' && 'Vul uw naam en e-mailadres in, dan kunnen we u antwoorden.'}
          {state === 'sent' && `Uw aanvraag is verstuurd. U krijgt antwoord op ${email}.`}
          {state === 'mail' && 'Uw mailprogramma opent met de aanvraag. Verstuur die mail om de aanvraag door te geven.'}
          {state === 'error' && `Versturen lukte niet. Mail ons op ${SITE.email} of bel ${SITE.phone}.`}
        </p>
      </form>
    </section>
  );
}
