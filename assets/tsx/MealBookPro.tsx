import React, { useMemo, useState } from 'react';
import { FitSnapshot, MealRecipe } from './types';
import { getAppBridge, triggerHaptic } from './eventBus';

interface MealBookProProps {
  snapshot: FitSnapshot;
}

const CATEGORIES = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'fav', label: 'Ulubione' },
  { id: 'breakfast', label: 'Śniadania' },
  { id: 'lunch', label: 'Obiady' },
  { id: 'dinner', label: 'Kolacje' },
  { id: 'snack', label: 'Przekąski' },
  { id: 'shake', label: 'Koktajle' },
  { id: 'custom', label: 'Moje' }
];

const TAGS = [
  { id: 'all', label: 'Wszystkie cele' },
  { id: 'quick', label: 'Szybkie (≤10m)' },
  { id: 'highp', label: 'Białko 40g+' },
  { id: 'cut', label: 'Redukcja (≤460)' },
  { id: 'bulk', label: 'Masa (580+)' },
  { id: 'prep', label: 'Meal Prep' },
  { id: 'vege', label: 'Wegetariańskie' }
];

const CAT_NAMES: Record<string, string> = {
  breakfast: 'Śniadanie',
  lunch: 'Obiad',
  dinner: 'Kolacja',
  snack: 'Przekąska',
  shake: 'Koktajl'
};

type SortMode = 'default' | 'protein_desc' | 'kcal_asc' | 'kcal_desc' | 'fast';

export const MealBookPro: React.FC<MealBookProProps> = ({ snapshot }) => {
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [localCat, setLocalCat] = useState<string>(snapshot.mealFilter || 'all');
  const [localTag, setLocalTag] = useState<string>(snapshot.mealTag || 'all');
  const [localQuery, setLocalQuery] = useState<string>(snapshot.mealSearch || '');

  const bridge = getAppBridge();
  const favSet = useMemo(() => new Set(snapshot.favorites || []), [snapshot.favorites]);

  const allMeals = useMemo(() => {
    if (snapshot.meals && snapshot.meals.length > 0) return snapshot.meals;
    const win = window as unknown as {
      FitMealsData?: { BUILTIN_MEALS?: MealRecipe[]; READY_MEALS?: MealRecipe[] };
    };
    return win.FitMealsData?.BUILTIN_MEALS || win.FitMealsData?.READY_MEALS || [];
  }, [snapshot.meals]);

  const filtered = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    const list = allMeals.filter((m) => {
      if (localCat === 'fav' && !favSet.has(m.slug)) return false;
      if (localCat === 'custom' && !m.isCustom) return false;
      if (!['all', 'fav', 'custom'].includes(localCat) && m.category !== localCat) return false;

      if (localTag === 'quick' && Number(m.prepMinutes || 20) > 10) return false;
      if (localTag === 'highp' && Number(m.protein || 0) < 40) return false;
      if (localTag === 'cut' && Number(m.kcal || 0) > 460) return false;
      if (localTag === 'bulk' && Number(m.kcal || 0) < 580) return false;
      if (localTag === 'prep' && !(m.tags || []).includes('Meal prep')) return false;
      if (localTag === 'vege' && !(m.tags || []).some((t) => t.toLowerCase().includes('wegetar') || t.toLowerCase() === 'wege')) return false;

      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        (m.tags || []).some((t) => t.toLowerCase().includes(q)) ||
        (m.ingredients || []).some((i) => i.name.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'protein_desc') {
      return [...list].sort((a, b) => Number(b.protein || 0) - Number(a.protein || 0));
    }
    if (sortMode === 'kcal_asc') {
      return [...list].sort((a, b) => Number(a.kcal || 0) - Number(b.kcal || 0));
    }
    if (sortMode === 'kcal_desc') {
      return [...list].sort((a, b) => Number(b.kcal || 0) - Number(a.kcal || 0));
    }
    if (sortMode === 'fast') {
      return [...list].sort((a, b) => Number(a.prepMinutes || 15) - Number(b.prepMinutes || 15));
    }
    return list;
  }, [allMeals, favSet, localCat, localTag, localQuery, sortMode]);

  const applyFilterPatch = (patch: { mealFilter?: string; mealTag?: string; mealSearch?: string }) => {
    if (patch.mealFilter !== undefined) setLocalCat(patch.mealFilter);
    if (patch.mealTag !== undefined) setLocalTag(patch.mealTag);
    if (patch.mealSearch !== undefined) setLocalQuery(patch.mealSearch);
    bridge.updateMealFilters?.(patch);
  };

  const resetAllFilters = () => {
    triggerHaptic(7);
    applyFilterPatch({ mealFilter: 'all', mealTag: 'all', mealSearch: '' });
  };

  return (
    <div className="tsx-mealbook-wrap">
      <div className="tsx-mb-topbar">
        <div>
          <h2>Księga Posiłków PRO</h2>
          <p className="muted-small">
            Znaleziono <strong>{filtered.length}</strong> z {allMeals.length} dań · skalowanie 1:1 i timer kroków
          </p>
        </div>

        <div className="tsx-mb-actions">
          <button
            type="button"
            className="tsx-chip-action"
            onClick={() => {
              triggerHaptic(6);
              bridge.openMealPrep?.();
            }}
          >
            Prep
          </button>
          <button
            type="button"
            className="tsx-chip-action"
            onClick={() => {
              triggerHaptic(6);
              bridge.openAutoPlanModal?.(false);
            }}
          >
            Auto-Plan
          </button>
          <button
            type="button"
            className="tsx-chip-action is-primary"
            onClick={() => {
              triggerHaptic(6);
              bridge.openCustomMealModal?.();
            }}
          >
            + Własny
          </button>
        </div>
      </div>

      <div className="tsx-mb-search-row">
        <div className="tsx-search-field">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            value={localQuery}
            onChange={(e) => applyFilterPatch({ mealSearch: e.target.value })}
            placeholder="Szukaj dania, np. kurczak, skyr, owsianka..."
          />
          {localQuery ? (
            <button
              type="button"
              className="tsx-clear-x"
              onClick={() => applyFilterPatch({ mealSearch: '' })}
              aria-label="Wyczyść szukanie"
            >
              ×
            </button>
          ) : null}
        </div>

        <select
          className="tsx-sort-select"
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value as SortMode)}
          aria-label="Sortowanie przepisów"
        >
          <option value="default">Domyślne</option>
          <option value="protein_desc">Max Białko</option>
          <option value="kcal_asc">Najmniej kcal</option>
          <option value="kcal_desc">Najwięcej kcal</option>
          <option value="fast">Najszybsze</option>
        </select>
      </div>

      <div className="tsx-pills-strip">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`tsx-filter-pill ${localCat === c.id ? 'active' : ''}`}
            onClick={() => {
              triggerHaptic(5);
              applyFilterPatch({ mealFilter: c.id });
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="tsx-pills-strip is-sub">
        {TAGS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tsx-goal-chip ${localTag === t.id ? 'active' : ''}`}
            onClick={() => {
              triggerHaptic(5);
              applyFilterPatch({ mealTag: t.id });
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="tsx-empty-recipes">
          <div className="tsx-empty-title">Brak przepisów dla tego połączenia filtrów</div>
          <p className="muted-small">
            Zmień kategorię lub wyłącz część filtrów celu, aby zobaczyć pełną bazę {allMeals.length} dań.
          </p>
          <button type="button" className="btn-primary" onClick={resetAllFilters}>
            Resetuj filtry i pokaż wszystkie ({allMeals.length})
          </button>
        </div>
      ) : (
        <div className="tsx-recipes-grid">
          {filtered.map((meal) => {
            const isFav = favSet.has(meal.slug);
            const mKcal = Math.max(1, meal.protein * 4 + meal.carbs * 4 + meal.fat * 9);
            const mp = Math.round(((meal.protein * 4) / mKcal) * 100);
            const mc = Math.round(((meal.carbs * 4) / mKcal) * 100);
            const mf = Math.max(0, 100 - mp - mc);

            return (
              <article
                key={meal.slug}
                className={`tsx-recipe-card cat-${meal.category}`}
                onClick={() => bridge.openMealDetailModal?.(meal)}
              >
                <div className="tsx-rc-head">
                  <div className="tsx-rc-meta">
                    <span className={`tsx-rc-cat cat-${meal.category}`}>{CAT_NAMES[meal.category] || 'Danie'}</span>
                    <span className="tsx-rc-time">{meal.prepMinutes || 15} min</span>
                  </div>
                  <div className="tsx-rc-top-btns">
                    <span className="tsx-rc-kcal">{meal.kcal} kcal</span>
                    <button
                      type="button"
                      className={`tsx-rc-fav ${isFav ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerHaptic(6);
                        bridge.toggleFavorite?.(meal.slug);
                      }}
                      aria-label="Ulubione"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                        <path d="M12 20.5s-7.5-4.7-9.2-9C1.7 8.4 3.9 5 7.2 5c2 0 3.7 1 4.8 2.6C13.1 6 14.8 5 16.8 5c3.3 0 5.5 3.4 4.4 6.5-1.7 4.3-9.2 9-9.2 9z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <h3 className="tsx-rc-title">{meal.title}</h3>

                <div className="tsx-rc-macros">
                  <span className="tsx-m-tag p">B {meal.protein}g</span>
                  <span className="tsx-m-tag c">W {meal.carbs}g</span>
                  <span className="tsx-m-tag f">T {meal.fat}g</span>
                  {meal.fiber ? <span className="tsx-m-tag fiber">Bł {meal.fiber}g</span> : null}
                </div>

                <div className="tsx-composition-bar">
                  <div className="protein" style={{ width: `${mp}%` }} />
                  <div className="carbs" style={{ width: `${mc}%` }} />
                  <div className="fat" style={{ width: `${mf}%` }} />
                </div>

                <div className="tsx-rc-foot">
                  <div className="tsx-rc-tags">
                    {(meal.tags || []).slice(0, 2).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="tsx-rc-add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerHaptic(9);
                      bridge.quickAddMealToday?.(meal);
                    }}
                  >
                    + Do dziś
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
