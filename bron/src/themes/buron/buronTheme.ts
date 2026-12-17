import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Buro-N: Hallmark Vantage (steel) met het Buro-N-blauw als enige signaal.
// Eén donkere modus; elke waarde staat dubbel [licht, donker] zodat de site altijd donker is.
const t = (v: string): [string, string] => [v, v];

export const colorModes = ['dark'];

export const buronTheme = defineTheme({
  name: 'buron',
  extends: neutralTheme,
  typography: {
    body: {family: 'Geologica Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
    heading: {family: 'Geologica Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
  },
  radius: {base: 4, multiplier: 1},
  tokens: {
    '--color-background-body': t('oklch(13.5% 0.012 235)'),
    '--color-background-surface': t('oklch(17% 0.014 235)'),
    '--color-background-card': t('oklch(17% 0.014 235)'),
    '--color-background-muted': t('oklch(21% 0.016 235)'),
    '--color-background-popover': t('oklch(19% 0.015 235)'),
    '--color-text-primary': t('oklch(95% 0.006 230)'),
    '--color-text-secondary': t('oklch(82% 0.012 230)'),
    '--color-text-disabled': t('oklch(55% 0.014 230)'),
    '--color-icon-primary': t('oklch(95% 0.006 230)'),
    '--color-icon-secondary': t('oklch(76% 0.014 230)'),
    '--color-border': t('oklch(27% 0.014 235)'),
    '--color-border-control': t('oklch(66% 0.016 230)'),
    '--color-border-emphasized': t('oklch(40% 0.016 235)'),
    '--color-accent': t('oklch(68% 0.16 260)'),
    '--color-accent-muted': t('oklch(30% 0.07 260)'),
    '--color-on-accent': t('oklch(17% 0.04 260)'),
    '--color-text-accent': t('oklch(76% 0.13 260)'),
    '--color-icon-accent': t('oklch(76% 0.13 260)'),
    '--color-track': t('oklch(34% 0.016 235)'),
    '--color-tint-hover': t('oklch(95% 0.006 230 / 0.06)'),
    '--color-overlay': t('oklch(8% 0.01 235 / 0.7)'),
  },
});
