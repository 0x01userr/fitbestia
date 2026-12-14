import { FitSnapshot, FitTabKey, MealRecipe, OverlayPrefs } from './types';
import { DEFAULT_PREFS, loadOverlayPrefs, persistOverlayPrefs } from './themes';

export interface AppBridgeApi {
  switchTab?: (tab: FitTabKey) => void;
  openAddFoodModal?: (slot: string) => void;
  openAutoPlanModal?: (reset?: boolean) => void;
  openMealDetailModal?: (meal: MealRecipe, scale?: number) => void;
  openCustomMealModal?: () => void;
  openMealPrep?: () => void;
  openWeekPlan?: () => void;
  openPortionPicker?: (food: unknown, slot?: string) => void;
  openQuickWizard?: () => void;
  copyYesterday?: () => void;
  quickWater?: (ml: number) => void;
  toggleFavorite?: (slug: string) => void;
  quickAddMealToday?: (meal: MealRecipe) => void;
  updateMealFilters?: (patch: { mealFilter?: string; mealTag?: string; mealSearch?: string }) => void;
  showToast?: (msg: string) => void;
  openShopping?: () => void;
  openAccount?: () => void;
  openModalHtml?: (html: string) => void;
  closeLegacyModal?: () => void;
}

const DEFAULT_SNAPSHOT: FitSnapshot = {
  activeTab: 'diary',
  selectedDate: new Date().toISOString().slice(0, 10),
  dateLabel: 'Dzisiaj',
  totals: { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, salt: 0 },
  burnedKcal: 0,
  targets: { kcal: 2228, protein: 165, carbs: 225, fat: 72, fiber: 30, water: 2700, modeLabel: '', isCycling: false },
  dayScore: 0,
  dayScoreLabel: '',
  streak: 0,
  entries: [],
  slots: [
    { key: 'breakfast', label: 'Śniadanie', icon: 'sun' },
    { key: 'lunch', label: 'Obiad', icon: 'bowl' },
    { key: 'dinner', label: 'Kolacja', icon: 'moon' },
    { key: 'snack', label: 'Przekąski', icon: 'utensils' }
  ],
  favorites: [],
  meals: [],
  mealFilter: 'all',
  mealTag: 'all',
  mealSearch: '',
  waterMl: 0,
  steps: 0
};

export function readCurrentSnapshot(): FitSnapshot {
  const win = window as unknown as { __FIT_SNAPSHOT__?: Partial<FitSnapshot> };
  return {
    ...DEFAULT_SNAPSHOT,
    ...(win.__FIT_SNAPSHOT__ || {})
  };
}

export function getAppBridge(): AppBridgeApi {
  const win = window as unknown as { __FIT_BRIDGE__?: AppBridgeApi };
  return win.__FIT_BRIDGE__ || {};
}

export function subscribeSnapshot(listener: (snap: FitSnapshot) => void): () => void {
  const handler = (ev: Event) => {
    const custom = ev as CustomEvent<FitSnapshot>;
    if (custom.detail) listener({ ...DEFAULT_SNAPSHOT, ...custom.detail });
  };
  window.addEventListener('fitbestia:snapshot', handler);
  return () => window.removeEventListener('fitbestia:snapshot', handler);
}

export function emitOverlayAction(action: string, payload?: unknown): void {
  window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action, payload } }));
}

export function getInitialPrefs(): OverlayPrefs {
  try {
    return loadOverlayPrefs();
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function saveAndBroadcastPrefs(next: OverlayPrefs): void {
  persistOverlayPrefs(next);
  window.dispatchEvent(new CustomEvent('fitbestia:prefs', { detail: next }));
}

export function triggerHaptic(ms = 7): void {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch {
  }
}
