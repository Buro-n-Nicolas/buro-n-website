// Eenvoudige lijntekeningen per dienst, in dezelfde lijn als de plannen: dunne lijn, geen vulling.
type Props = {name: 'arch' | 'epb' | 'vent' | 'stab'};

export function ServiceIcon({name}: Props) {
  const common = {width: 44, height: 44, viewBox: '0 0 44 44', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (name === 'arch')
    return (
      <svg {...common} aria-hidden="true">
        <path d="M6 20 22 7l16 13" />
        <path d="M10 17v20h24V17" />
        <path d="M18 37v-9h8v9" />
        <path d="M13 22h5v4h-5zM26 22h5v4h-5z" />
      </svg>
    );
  if (name === 'epb')
    return (
      <svg {...common} aria-hidden="true">
        <path d="M6 20 22 7l16 13" />
        <path d="M3 21.5 22 5.5l19 16" strokeDasharray="2 2.5" />
        <path d="M10 17v20h24V17" />
        <path d="M7 17v23h30V17" strokeDasharray="2 2.5" />
        <path d="M17 26h10" />
      </svg>
    );
  if (name === 'vent')
    return (
      <svg {...common} aria-hidden="true">
        <path d="M6 20 22 7l16 13" />
        <path d="M10 17v20h24V17" />
        <path d="M14 25c3-3 6 3 9 0s6-3 7 0" />
        <path d="M27 22l3 3-3 3" />
        <path d="M14 31c3-3 6 3 9 0" />
      </svg>
    );
  return (
    <svg {...common} aria-hidden="true">
      <path d="M6 14h32M6 18h32" />
      <path d="M8 18l7 14 7-14 7 14 7-14" />
      <path d="M6 32h32" />
    </svg>
  );
}
