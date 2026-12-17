import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Buro-N: Hallmark Coral, warm papier en drukinkt; het blauw leeft in het logo.
// Eén lichte modus; elke waarde staat dubbel [licht, donker] zodat de site altijd licht is.
const t = (v: string): [string, string] => [v, v];

export const colorModes = ['light'];

export const buronTheme = defineTheme({
  name: 'buron',
  extends: neutralTheme,
  typography: {
    body: {family: 'Hanken Grotesk Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
    heading: {family: 'Hanken Grotesk Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
  },
  radius: {base: 6, multiplier: 1},
  tokens: {
    '--color-background-body': t('oklch(97% 0.006 55)'),
    '--color-background-surface': t('oklch(98.8% 0.0045 80)'),
    '--color-background-card': t('oklch(98.8% 0.0045 80)'),
    '--color-background-muted': t('oklch(94.5% 0.007 55)'),
    '--color-background-popover': t('oklch(98.8% 0.0045 80)'),
    '--color-text-primary': t('oklch(21% 0.012 38)'),
    '--color-text-secondary': t('oklch(29% 0.013 40)'),
    '--color-text-disabled': t('oklch(60% 0.012 45)'),
    '--color-icon-primary': t('oklch(21% 0.012 38)'),
    '--color-icon-secondary': t('oklch(47% 0.013 45)'),
    '--color-border': t('oklch(87% 0.009 55)'),
    '--color-border-control': t('oklch(47% 0.013 45)'),
    '--color-border-emphasized': t('oklch(81% 0.011 55)'),
    '--color-accent': t('oklch(22% 0.011 40)'),
    '--color-accent-muted': t('oklch(91.5% 0.009 55)'),
    '--color-on-accent': t('oklch(96.5% 0.006 70)'),
    '--color-text-accent': t('oklch(54% 0.165 29)'),
    '--color-icon-accent': t('oklch(54% 0.165 29)'),
    '--color-track': t('oklch(81% 0.011 55)'),
    '--color-tint-hover': t('oklch(21% 0.012 38 / 0.05)'),
    '--color-overlay': t('oklch(21% 0.012 38 / 0.35)'),
  },
});
