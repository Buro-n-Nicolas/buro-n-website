// Instellingen uit /config.js (in te vullen door Nicolas, zonder opnieuw te bouwen).
export type BuroConfig = {
  formEndpoint: string;
  bookingsUrl: string;
  uploadUrl: string;
  klantenzoneUrl: string;
  cookieDays: number;
  email: string;
  telefoon: string;
};

const DEFAULTS: BuroConfig = {
  formEndpoint: '',
  bookingsUrl: '',
  uploadUrl: '',
  klantenzoneUrl: '',
  cookieDays: 182,
  email: 'nicolas@buro-n.be',
  telefoon: '+32471249247',
};

const httpsOnly = (v: unknown) => (typeof v === 'string' && /^https:\/\/[^\s"'<>]+$/.test(v) ? v : '');

export function getConfig(): BuroConfig {
  if (typeof window === 'undefined') return DEFAULTS;
  const raw = (window as unknown as {BURO_N_CONFIG?: Partial<BuroConfig>}).BURO_N_CONFIG ?? {};
  return {
    ...DEFAULTS,
    ...raw,
    formEndpoint: httpsOnly(raw.formEndpoint),
    bookingsUrl: httpsOnly(raw.bookingsUrl),
    uploadUrl: httpsOnly(raw.uploadUrl),
    klantenzoneUrl: httpsOnly(raw.klantenzoneUrl),
  };
}

// Versturen naar de formulierdienst; zonder dienst opent het mailprogramma.
export async function send(subject: string, data: Record<string, string>): Promise<'sent' | 'mail' | 'error'> {
  if (data._gotcha) return 'sent';
  delete data._gotcha;
  const cfg = getConfig();
  if (!cfg.formEndpoint) {
    const body = Object.entries(data)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    window.location.href = `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mail';
  }
  const fd = new FormData();
  fd.append('_subject', subject);
  Object.entries(data).forEach(([k, v]) => fd.append(k, v));
  try {
    const r = await fetch(cfg.formEndpoint, {method: 'POST', body: fd, headers: {Accept: 'application/json'}});
    return r.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}
