import React from 'react';
import { FitSnapshot, ThemePreset } from './types';
import { getAppBridge, triggerHaptic } from './eventBus';

interface HeroTelemetryProps {
  snapshot: FitSnapshot;
  theme: ThemePreset;
  showDialTicks: boolean;
  onOpenBreakdown: () => void;
}

function macroRingValues(val: number, target: number) {
  const r = 15;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, Math.round((val / Math.max(1, target)) * 100)));
  return {
    circ,
    offset: circ * (1 - pct / 100),
    pct
  };
}

export const HeroTelemetry: React.FC<HeroTelemetryProps> = ({
  snapshot,
  theme,
  onOpenBreakdown
}) => {
  const { totals, targets, burnedKcal } = snapshot;
  const effectiveBudget = Math.round(Number(targets.kcal || 2200) + Number(burnedKcal || 0));
  const eaten = Math.round(Number(totals.kcal || 0));
  const remaining = effectiveBudget - eaten;
  const isOver = remaining < 0;
  const absRemaining = Math.abs(remaining);
  const pct = Math.min(100, Math.round((eaten / Math.max(1, effectiveBudget)) * 100));

  const mainR = 36;
  const mainCirc = 2 * Math.PI * mainR;
  const mainOffset = mainCirc * (1 - pct / 100);

  const pVal = Math.round(Number(totals.protein || 0));
  const cVal = Math.round(Number(totals.carbs || 0));
  const fVal = Math.round(Number(totals.fat || 0));
  const pTarget = Math.max(1, Math.round(Number(targets.protein || 160)));
  const cTarget = Math.max(1, Math.round(Number(targets.carbs || 220)));
  const fTarget = Math.max(1, Math.round(Number(targets.fat || 70)));

  const pRing = macroRingValues(pVal, pTarget);
  const cRing = macroRingValues(cVal, cTarget);
  const fRing = macroRingValues(fVal, fTarget);

  const bridge = getAppBridge();

  return (
    <div className="ios-hero-stack">
      <div
        className="ios-cal-card"
        onClick={() => {
          triggerHaptic(6);
          onOpenBreakdown();
        }}
        role="button"
        tabIndex={0}
      >
        <div className="ios-cal-left">
          {targets.isCycling && targets.modeLabel ? (
            <span className="ios-cycle-tag">{targets.modeLabel}</span>
          ) : null}
          <div className={`ios-cal-num ${isOver ? 'is-over' : ''}`}>{absRemaining}</div>
          <div className="ios-cal-label">{isOver ? 'kcal ponad cel' : 'Kalorie pozostałe'}</div>
          <div className="ios-cal-sub">
            <span>Cel {effectiveBudget}</span>
            <span>·</span>
            <span>Zjedzono {eaten}</span>
            {burnedKcal > 0 ? (
              <>
                <span>·</span>
                <span>+{Math.round(burnedKcal)} spalone</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="ios-ring-wrap">
          <svg viewBox="0 0 88 88" className="ios-ring-svg">
            <circle cx="44" cy="44" r={mainR} className="ios-ring-bg" />
            <circle
              cx="44"
              cy="44"
              r={mainR}
              className="ios-ring-fg"
              stroke={isOver ? '#ff453a' : theme.bright}
              strokeDasharray={mainCirc}
              strokeDashoffset={mainOffset}
            />
          </svg>
          <div className="ios-ring-pct">{pct}%</div>
        </div>
      </div>

      <div className="ios-macros-grid">
        <button type="button" className="ios-macro-card" onClick={onOpenBreakdown}>
          <div className="ios-mc-head">
            <strong className="ios-mc-val">{Math.max(0, pTarget - pVal)}g</strong>
            <span className="ios-mc-lbl">Białko</span>
          </div>
          <div className="ios-mc-bottom">
            <svg viewBox="0 0 38 38" className="ios-mini-svg">
              <circle cx="19" cy="19" r="15" className="ios-mini-bg" />
              <circle cx="19" cy="19" r="15" className="ios-mini-fg" stroke="#0a84ff" strokeDasharray={pRing.circ} strokeDashoffset={pRing.offset} />
            </svg>
            <span className="ios-mc-cap">{pVal}/{pTarget}g</span>
          </div>
        </button>

        <button type="button" className="ios-macro-card" onClick={onOpenBreakdown}>
          <div className="ios-mc-head">
            <strong className="ios-mc-val">{Math.max(0, cTarget - cVal)}g</strong>
            <span className="ios-mc-lbl">Węgle</span>
          </div>
          <div className="ios-mc-bottom">
            <svg viewBox="0 0 38 38" className="ios-mini-svg">
              <circle cx="19" cy="19" r="15" className="ios-mini-bg" />
              <circle cx="19" cy="19" r="15" className="ios-mini-fg" stroke="#ff9f0a" strokeDasharray={cRing.circ} strokeDashoffset={cRing.offset} />
            </svg>
            <span className="ios-mc-cap">{cVal}/{cTarget}g</span>
          </div>
        </button>

        <button type="button" className="ios-macro-card" onClick={onOpenBreakdown}>
          <div className="ios-mc-head">
            <strong className="ios-mc-val">{Math.max(0, fTarget - fVal)}g</strong>
            <span className="ios-mc-lbl">Tłuszcze</span>
          </div>
          <div className="ios-mc-bottom">
            <svg viewBox="0 0 38 38" className="ios-mini-svg">
              <circle cx="19" cy="19" r="15" className="ios-mini-bg" />
              <circle cx="19" cy="19" r="15" className="ios-mini-fg" stroke="#ff375f" strokeDasharray={fRing.circ} strokeDashoffset={fRing.offset} />
            </svg>
            <span className="ios-mc-cap">{fVal}/{fTarget}g</span>
          </div>
        </button>
      </div>

      <div className="ios-actions-row">
        <button
          type="button"
          className="ios-btn-primary"
          onClick={() => {
            triggerHaptic(8);
            bridge.openAddFoodModal?.('lunch');
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Dodaj produkt</span>
        </button>

        <button
          type="button"
          className="ios-btn-secondary"
          onClick={() => {
            triggerHaptic(6);
            bridge.switchTab?.('scanner');
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
            <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span>Skanuj</span>
        </button>
      </div>

      <div className="ios-quick-links">
        <button type="button" onClick={() => bridge.openAutoPlanModal?.(false)}>Auto-Jadłospis</button>
        <button type="button" onClick={() => bridge.openQuickWizard?.()}>Kreator Kcal</button>
        <button type="button" onClick={() => bridge.copyYesterday?.()}>Kopiuj wczoraj</button>
      </div>
    </div>
  );
};
