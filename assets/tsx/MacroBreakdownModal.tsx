import React from 'react';
import { FitSnapshot } from './types';

interface MacroBreakdownModalProps {
  open: boolean;
  snapshot: FitSnapshot;
  onClose: () => void;
}

export const MacroBreakdownModal: React.FC<MacroBreakdownModalProps> = ({
  open,
  snapshot,
  onClose
}) => {
  if (!open) return null;

  const { totals, targets, burnedKcal, entries, slots } = snapshot;
  const eaten = Math.round(Number(totals.kcal || 0));
  const budget = Math.round(Number(targets.kcal || 2200) + Number(burnedKcal || 0));
  const p = Math.round(Number(totals.protein || 0));
  const c = Math.round(Number(totals.carbs || 0));
  const f = Math.round(Number(totals.fat || 0));

  const pKcal = p * 4;
  const cKcal = c * 4;
  const fKcal = f * 9;
  const macroSum = Math.max(1, pKcal + cKcal + fKcal);
  const pPct = Math.round((pKcal / macroSum) * 100);
  const cPct = Math.round((cKcal / macroSum) * 100);
  const fPct = Math.max(0, 100 - pPct - cPct);

  const r = 44;
  const circ = 2 * Math.PI * r;
  const pLen = (pPct / 100) * circ;
  const cLen = (cPct / 100) * circ;
  const fLen = Math.max(0, circ - pLen - cLen);

  const slotRows = (slots || []).map((sl) => {
    const slotKcal = Math.round(
      (entries || [])
        .filter((e) => (e.meal_slot === 'second_breakfast' ? 'snack2' : e.meal_slot || 'lunch') === sl.key)
        .reduce((acc, item) => acc + Number(item.kcal || 0), 0)
    );
    const pct = Math.min(100, Math.round((slotKcal / Math.max(1, eaten || budget)) * 100));
    return { key: sl.key, label: sl.label, kcal: slotKcal, pct };
  });

  const topFoods = [...(entries || [])]
    .sort((a, b) => Number(b.kcal || 0) - Number(a.kcal || 0))
    .slice(0, 4);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Rozkład energii i makro">
      <div className="modal-sheet tsx-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle" />
        <button type="button" className="modal-close" onClick={onClose} aria-label="Zamknij">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <div className="modal-header-row">
          <div>
            <div className="tsx-kicker">TELEMETRIA MAKRO</div>
            <h2>Rozkład Energii Dziś</h2>
          </div>
          <span className="badge kcal">{eaten} / {budget} kcal</span>
        </div>

        <div className="tsx-bd-hero">
          <div className="bd-donut-wrap">
            <svg viewBox="0 0 112 112" className="bd-donut-svg">
              <circle cx="56" cy="56" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="11" />
              {eaten > 0 ? (
                <>
                  <circle
                    cx="56"
                    cy="56"
                    r={r}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="11"
                    strokeDasharray={`${pLen.toFixed(2)} ${circ.toFixed(2)}`}
                    strokeDashoffset="0"
                    transform="rotate(-90 56 56)"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={r}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="11"
                    strokeDasharray={`${cLen.toFixed(2)} ${circ.toFixed(2)}`}
                    strokeDashoffset={(-pLen).toFixed(2)}
                    transform="rotate(-90 56 56)"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={r}
                    fill="none"
                    stroke="#fb7185"
                    strokeWidth="11"
                    strokeDasharray={`${fLen.toFixed(2)} ${circ.toFixed(2)}`}
                    strokeDashoffset={(-(pLen + cLen)).toFixed(2)}
                    transform="rotate(-90 56 56)"
                  />
                </>
              ) : null}
            </svg>
            <div className="bd-donut-center">
              <strong>{eaten}</strong>
              <span>kcal dziś</span>
            </div>
          </div>

          <div className="bd-legend-list">
            <div className="bd-legend-row">
              <span className="macro-dot protein" />
              <div style={{ flex: 1 }}>
                <div className="bd-leg-top"><strong>Białko</strong><span>{pPct}% · {pKcal} kcal</span></div>
                <div className="muted-xs">{p} / {targets.protein} g</div>
              </div>
            </div>
            <div className="bd-legend-row">
              <span className="macro-dot carbs" />
              <div style={{ flex: 1 }}>
                <div className="bd-leg-top"><strong>Węglowodany</strong><span>{cPct}% · {cKcal} kcal</span></div>
                <div className="muted-xs">{c} / {targets.carbs} g</div>
              </div>
            </div>
            <div className="bd-legend-row">
              <span className="macro-dot fat" />
              <div style={{ flex: 1 }}>
                <div className="bd-leg-top"><strong>Tłuszcze</strong><span>{fPct}% · {fKcal} kcal</span></div>
                <div className="muted-xs">{f} / {targets.fat} g</div>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Kalorie według pór dnia</h3>
          <div className="slot-dist-bars">
            {slotRows.map((sr) => (
              <div key={sr.key} className="vol-row">
                <div className="vol-row-head">
                  <span>{sr.label}</span>
                  <strong>{sr.kcal} kcal <span className="muted-xs">({sr.pct}%)</span></strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill protein"
                    style={{ width: `${sr.pct}%`, background: 'linear-gradient(90deg, var(--brand), var(--brand-bright))' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {topFoods.length ? (
          <div className="detail-section">
            <h3>Główne źródła energii dzisiaj</h3>
            <div className="recipe-steps">
              {topFoods.map((tf, idx) => (
                <div key={`${tf.name}-${idx}`} className="step-item" style={{ justifyContent: 'space-between' }}>
                  <span><strong>{tf.name}</strong> <span className="muted-xs">({tf.grams}g)</span></span>
                  <span className="badge kcal">{Math.round(tf.kcal)} kcal</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
