import { DensityMode, OverlayPrefs, ThemeId, ThemePreset } from './types';

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'crimson',
    label: 'OLED Dark',
    tagline: 'Czysta czerń + Karmin',
    bright: '#ff3b4e',
    solid: '#e1192b',
    soft: 'rgba(255, 59, 78, 0.14)',
    glow: 'rgba(255, 59, 78, 0.14)'
  },
  {
    id: 'porcelain',
    label: 'Czysty Jasny',
    tagline: 'Styl iOS Health',
    bright: '#e1192b',
    solid: '#dc2626',
    soft: 'rgba(225, 25, 43, 0.1)',
    glow: 'rgba(225, 25, 43, 0.12)'
  },
  {
    id: 'ice',
    label: 'Ocean Blue',
    tagline: 'Chłodny błękit',
    bright: '#0a84ff',
    solid: '#0066cc',
    soft: 'rgba(10, 132, 255, 0.14)',
    glow: 'rgba(10, 132, 255, 0.14)'
  },
  {
    id: 'emerald',
    label: 'Mint Green',
    tagline: 'Spokojna zieleń',
    bright: '#30d158',
    solid: '#248a3d',
    soft: 'rgba(48, 209, 88, 0.14)',
    glow: 'rgba(48, 209, 88, 0.14)'
  },
  {
    id: 'amber',
    label: 'Warm Amber',
    tagline: 'Ciepły bursztyn',
    bright: '#ff9f0a',
    solid: '#d97706',
    soft: 'rgba(255, 159, 10, 0.14)',
    glow: 'rgba(255, 159, 10, 0.14)'
  },
  {
    id: 'titanium',
    label: 'Mono Silver',
    tagline: 'Minimalistyczny szary',
    bright: '#e5e5ea',
    solid: '#8e8e93',
    soft: 'rgba(229, 229, 234, 0.12)',
    glow: 'rgba(229, 229, 234, 0.12)'
  }
];

export const DEFAULT_PREFS: OverlayPrefs = {
  theme: 'crimson',
  density: 'comfortable',
  stickyHud: true,
  dialTicks: false,
  ambientGlow: false,
  reducedMotion: false
};

export function loadOverlayPrefs(): OverlayPrefs {
  try {
    const win = window as unknown as { FitStorage?: { getUiState?: () => { overlayPrefs?: Partial<OverlayPrefs> } } };
    const ui = win.FitStorage?.getUiState ? win.FitStorage.getUiState() : {};
    return {
      theme: (ui.overlayPrefs?.theme as ThemeId) || DEFAULT_PREFS.theme,
      density: (ui.overlayPrefs?.density as DensityMode) || DEFAULT_PREFS.density,
      stickyHud: ui.overlayPrefs?.stickyHud !== false,
      dialTicks: Boolean(ui.overlayPrefs?.dialTicks),
      ambientGlow: Boolean(ui.overlayPrefs?.ambientGlow),
      reducedMotion: Boolean(ui.overlayPrefs?.reducedMotion)
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function persistOverlayPrefs(next: OverlayPrefs): void {
  try {
    const win = window as unknown as { FitStorage?: { saveUiState?: (p: Record<string, unknown>) => void } };
    win.FitStorage?.saveUiState?.({ overlayPrefs: next });
  } catch {
  }
  applyOverlayPrefsToDom(next);
}

export function applyOverlayPrefsToDom(prefs: OverlayPrefs): ThemePreset {
  const root = document.documentElement;
  if (prefs.theme && prefs.theme !== 'crimson') {
    root.setAttribute('data-theme', prefs.theme);
  } else {
    root.removeAttribute('data-theme');
  }

  if (prefs.density === 'compact') {
    root.setAttribute('data-density', 'compact');
  } else {
    root.removeAttribute('data-density');
  }

  if (prefs.reducedMotion) {
    root.setAttribute('data-motion', 'reduced');
  } else {
    root.removeAttribute('data-motion');
  }

  return THEME_PRESETS.find((t) => t.id === prefs.theme) || THEME_PRESETS[0];
}
