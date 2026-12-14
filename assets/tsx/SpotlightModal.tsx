import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FitTabKey, MealRecipe, SpotlightItem } from './types';
import { getAppBridge, triggerHaptic } from './eventBus';

interface SpotlightModalProps {
  open: boolean;
  onClose: () => void;
  onOpenQuickPulse: () => void;
  onOpenThemeStudio: () => void;
  onSelectTab: (tab: FitTabKey) => void;
}

export const SpotlightModal: React.FC<SpotlightModalProps> = ({
  open,
  onClose,
  onOpenQuickPulse,
  onOpenThemeStudio,
  onSelectTab
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bridge = getAppBridge();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out: Array<{ title: string; items: SpotlightItem[] }> = [];

    const actions: SpotlightItem[] = [
      {
        kind: 'action',
        title: 'Auto-Jadłospis PRO na dziś',
        sub: 'Zbilansuj cały dzień pod Twoje kcal i alergeny',
        icon: 'target',
        badge: 'Dieta',
        run: () => bridge.openAutoPlanModal?.(false)
      },
      {
        kind: 'action',
        title: 'Szybki Puls: Woda / Waga / Stoper',
        sub: '1-tap logowanie bez wychodzenia z ekranu',
        icon: 'bolt',
        badge: '1-Tap',
        run: () => onOpenQuickPulse()
      },
      {
        kind: 'action',
        title: 'Dodaj produkt do dziennika',
        sub: 'Baza 260+ produktów z przelicznikiem porcji',
        icon: 'plus',
        badge: 'Dziennik',
        run: () => bridge.openAddFoodModal?.('lunch')
      },
      {
        kind: 'action',
        title: 'Wygląd i Motywy Obsidian (6 stylów)',
        sub: 'Zmień kolor akcentu, gęstość oraz tarcze zegara',
        icon: 'palette',
        badge: 'TSX UI',
        run: () => onOpenThemeStudio()
      },
      {
        kind: 'action',
        title: 'Batch Meal Prep & Zakupy',
        sub: 'Gotowanie na zapas 2–5 dni oraz lista marketowa',
        icon: 'layers',
        badge: 'Prep',
        run: () => bridge.openMealPrep?.()
      },
      {
        kind: 'action',
        title: 'Skaner EAN / Kodów QR',
        sub: 'Otwórz kamerę lub skanuj etykietę',
        icon: 'scan',
        badge: 'Skaner',
        run: () => onSelectTab('scanner')
      }
    ].filter((a) => !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q));

    if (actions.length) {
      out.push({ title: 'Szybkie Polecenia', items: actions.slice(0, 6) });
    }

    if (q.length >= 2) {
      const win = window as unknown as {
        FitFoodsDB?: { search?: (q: string, c: string, d: string, cf: unknown[]) => Array<{ name: string; category?: string; brand?: string; kcal_100g: number; protein_100g: number }> };
        FitStorage?: { getCustomFoods?: () => unknown[]; getCustomMeals?: () => MealRecipe[] };
        FitMealsData?: { BUILTIN_MEALS?: MealRecipe[]; READY_MEALS?: MealRecipe[] };
        FitAtlas?: { getAllExercises?: () => Array<{ name: string; equip: string; target: string; tier?: string }> };
        FitWorkouts?: { openExerciseDetailModal?: (ex: unknown) => void };
      };

      if (win.FitFoodsDB?.search) {
        const customF = win.FitStorage?.getCustomFoods ? win.FitStorage.getCustomFoods() : [];
        const foods: SpotlightItem[] = win.FitFoodsDB.search(q, 'all', 'all', customF)
          .slice(0, 5)
          .map((f) => ({
            kind: 'food',
            title: f.name,
            sub: `${f.category || f.brand || 'Produkt'} · 100g: ${Math.round(f.kcal_100g)} kcal (B ${f.protein_100g}g)`,
            icon: 'utensils',
            badge: `${Math.round(f.kcal_100g)} kcal`,
            run: () => bridge.openPortionPicker?.(f, 'snack')
          }));
        if (foods.length) out.push({ title: 'Produkty spożywcze', items: foods });
      }

      const builtinMeals = win.FitMealsData?.BUILTIN_MEALS || win.FitMealsData?.READY_MEALS || [];
      if (builtinMeals.length) {
        const customM = win.FitStorage?.getCustomMeals ? win.FitStorage.getCustomMeals() : [];
        const meals: SpotlightItem[] = [...customM, ...builtinMeals]
          .filter((m) => m.title.toLowerCase().includes(q) || (m.tags || []).some((t) => t.toLowerCase().includes(q)))
          .slice(0, 5)
          .map((m) => ({
            kind: 'meal',
            title: m.title,
            sub: `${m.kcal} kcal · B ${m.protein}g · ${m.prepMinutes || 15} min`,
            icon: 'bowl',
            badge: 'Przepis',
            run: () => bridge.openMealDetailModal?.(m)
          }));
        if (meals.length) out.push({ title: 'Księga Posiłków', items: meals });
      }

      if (win.FitAtlas?.getAllExercises) {
        const exs: SpotlightItem[] = win.FitAtlas.getAllExercises()
          .filter((ex) => ex.name.toLowerCase().includes(q) || ex.target.toLowerCase().includes(q))
          .slice(0, 5)
          .map((ex) => ({
            kind: 'exercise',
            title: ex.name,
            sub: `${ex.equip} · ${ex.target}`,
            icon: 'dumbbell',
            badge: ex.tier || 'Atlas',
            run: () => win.FitWorkouts?.openExerciseDetailModal?.(ex)
          }));
        if (exs.length) out.push({ title: 'Atlas Ćwiczeń 1:1', items: exs });
      }
    }

    return out;
  }, [query, bridge, onOpenQuickPulse, onOpenThemeStudio, onSelectTab]);

  const flatList = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (flatList.length ? (prev + 1) % flatList.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => (flatList.length ? (prev - 1 + flatList.length) % flatList.length : 0));
      } else if (e.key === 'Enter' && flatList[activeIdx]) {
        e.preventDefault();
        const item = flatList[activeIdx];
        onClose();
        item.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, flatList, activeIdx, onClose]);

  if (!open) return null;

  let runningIndex = 0;

  return (
    <div className="tsx-spotlight-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tsx-spotlight-panel" onClick={(e) => e.stopPropagation()}>
        <div className="tsx-spot-head">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="accent-brand">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Szukaj posiłku, produktu, ćwiczenia lub akcji..."
          />
          <button type="button" className="tsx-esc-chip" onClick={onClose}>ESC</button>
        </div>

        <div className="tsx-spot-body">
          {!groups.length ? (
            <p className="muted-small" style={{ padding: '14px' }}>
              Brak dopasowań. Wpisz min. 2 znaki, aby przeszukać 260+ produktów, 160 dań i 60 ćwiczeń.
            </p>
          ) : (
            groups.map((grp) => (
              <div key={grp.title} className="tsx-spot-group">
                <div className="tsx-spot-group-lbl">{grp.title}</div>
                {grp.items.map((item) => {
                  const idx = runningIndex++;
                  return (
                    <button
                      key={`${grp.title}-${item.title}-${idx}`}
                      type="button"
                      className={`tsx-spot-row ${idx === activeIdx ? 'selected' : ''}`}
                      onClick={() => {
                        triggerHaptic(6);
                        onClose();
                        item.run();
                      }}
                    >
                      <div className="tsx-spot-row-main">
                        <div className="tsx-spot-title">{item.title}</div>
                        <div className="tsx-spot-sub">{item.sub}</div>
                      </div>
                      <span className="tsx-spot-badge">{item.badge}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
