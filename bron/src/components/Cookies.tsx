import {useEffect, useState} from 'react';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Switch} from '@astryxdesign/core/Switch';
import {Button} from '@astryxdesign/core/Button';
import {getConfig} from './config';

// Toestemming voor externe diensten (enkel de Google-afsprakenpagina, als die ingesteld is).
const KEY = 'buro-n-cookiekeuze';
export type Consent = 'all' | 'nec' | null;

export function readConsent(): Consent {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as {v: string; t: number};
    if (Date.now() - o.t > getConfig().cookieDays * 864e5) return null;
    return o.v === 'all' || o.v === 'nec' ? o.v : null;
  } catch {
    return null;
  }
}

function saveConsent(v: 'all' | 'nec') {
  try {
    localStorage.setItem(KEY, JSON.stringify({v, t: Date.now()}));
  } catch {
    /* privémodus: keuze geldt enkel voor dit bezoek */
  }
  window.dispatchEvent(new CustomEvent('buro-consent', {detail: v}));
}

export function openCookieSettings() {
  window.dispatchEvent(new Event('buro-cookie-settings'));
}

export function useConsent(): Consent {
  const [c, setC] = useState<Consent>(null);
  useEffect(() => {
    setC(readConsent());
    const on = (e: Event) => setC((e as CustomEvent).detail as Consent);
    window.addEventListener('buro-consent', on);
    return () => window.removeEventListener('buro-consent', on);
  }, []);
  return c;
}

export function Cookies() {
  const [bar, setBar] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [ext, setExt] = useState(false);

  useEffect(() => {
    const c = readConsent();
    setExt(c === 'all');
    // Zonder externe dienst plaatst de site niets buiten de cookiekeuze zelf: dan geen balk.
    // De agenda opent nu in een nieuw venster: er laadt niets externs in de pagina, dus geen balk nodig.
    const open = () => {
      setExt(readConsent() === 'all');
      setDialog(true);
    };
    window.addEventListener('buro-cookie-settings', open);
    return () => window.removeEventListener('buro-cookie-settings', open);
  }, []);

  const choose = (v: 'all' | 'nec') => {
    saveConsent(v);
    setExt(v === 'all');
    setBar(false);
    setDialog(false);
  };

  return (
    <>
      {bar && (
        <aside className="cookiebar" aria-label="Cookies">
          <p>
            Buro-N plaatst enkel noodzakelijke cookies. De afsprakenpagina van Google laden we pas als u externe
            diensten toestaat.
          </p>
          <section className="cookiebar__row">
            <button type="button" className="linkbtn grow" onClick={() => setDialog(true)}>
              Instellingen
            </button>
            <button type="button" className="btn btn--line btn--sm" onClick={() => choose('nec')}>
              Weigeren
            </button>
            <button type="button" className="btn btn--line btn--sm" onClick={() => choose('all')}>
              Accepteren
            </button>
          </section>
        </aside>
      )}
      <Dialog isOpen={dialog} onOpenChange={setDialog} width={520} purpose="form" padding={6}>
        <DialogHeader title="Cookie-instellingen" onOpenChange={setDialog} />
        <section className="dialog-body">
          <p>Kies welke cookies we mogen gebruiken. U kan uw keuze altijd wijzigen via Cookie-instellingen onderaan elke pagina.</p>
          <Switch label="Noodzakelijk" description="Onthoudt uw cookiekeuze. Altijd actief." value isDisabled disabledMessage="Altijd actief" />
          <Switch
            label="Externe diensten"
            description="De afsprakenpagina van Google Agenda. Google kan daarbij eigen cookies plaatsen."
            value={ext}
            onChange={setExt}
          />
          <p>Wij gebruiken geen statistiek- of advertentiecookies.</p>
          <section className="cookiebar__row">
            <Button label="Alles weigeren" variant="secondary" onClick={() => choose('nec')} />
            <Button label="Keuze opslaan" variant="primary" onClick={() => choose(ext ? 'all' : 'nec')} />
          </section>
        </section>
      </Dialog>
    </>
  );
}
