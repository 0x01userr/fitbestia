export const TSX_ENGINE_VERSION = '6.0-apex-tsx';

export type FitTabKey = 'diary' | 'training' | 'scanner' | 'meals' | 'calculator' | 'progress';

export type ThemeId = 'crimson' | 'porcelain' | 'ice' | 'emerald' | 'amber' | 'violet' | 'titanium';

export type DensityMode = 'comfortable' | 'compact';

export interface OverlayPrefs {
  theme: ThemeId;
  density: DensityMode;
  stickyHud: boolean;
  dialTicks: boolean;
  ambientGlow: boolean;
  reducedMotion: boolean;
}

export interface ThemePreset {
  id: ThemeId;
  label: string;
  tagline: string;
  bright: string;
  solid: string;
  soft: string;
  glow: string;
}

export interface MacroTargets {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  water: number;
  modeLabel?: string;
  isCycling?: boolean;
}

export interface DiaryTotals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  salt: number;
}

export interface DiarySlotMeta {
  key: string;
  label: string;
  icon: string;
}

export interface DiaryEntryItem {
  id?: string | number;
  entry_date?: string;
  meal_slot?: string;
  name: string;
  brand?: string;
  grams: number;
  kcal: number;
  protein_g: number;
  carbs_g: number;
  sugar_g?: number;
  fat_g: number;
  fiber_g?: number;
  salt_g?: number;
}

export interface MealIngredient {
  name: string;
  grams: number;
  unit?: string;
}

export interface MealRecipe {
  id?: string;
  slug: string;
  dish?: string;
  title: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'shake' | string;
  prepMinutes?: number;
  difficulty?: string;
  servings?: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  allergens?: string[];
  tags?: string[];
  ingredients?: MealIngredient[];
  steps?: string[];
  tips?: string;
  isCustom?: boolean;
}

export interface FitSnapshot {
  activeTab: FitTabKey;
  selectedDate: string;
  dateLabel: string;
  totals: DiaryTotals;
  burnedKcal: number;
  targets: MacroTargets;
  dayScore: number;
  dayScoreLabel: string;
  streak: number;
  entries: DiaryEntryItem[];
  slots: DiarySlotMeta[];
  favorites: string[];
  meals: MealRecipe[];
  mealFilter: string;
  mealTag: string;
  mealSearch: string;
  waterMl: number;
  steps: number;
  bodyWeightKg?: number;
}

export interface SpotlightItem {
  kind: 'action' | 'food' | 'meal' | 'exercise';
  title: string;
  sub: string;
  icon: string;
  badge: string;
  run: () => void;
}
