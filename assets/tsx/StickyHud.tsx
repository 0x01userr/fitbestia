import React from 'react';
import { FitSnapshot } from './types';
import { getAppBridge, triggerHaptic } from './eventBus';

interface StickyHudProps {
  visible: boolean;
  snapshot: FitSnapshot;
  onOpenBreakdown: () => void;
}

export const StickyHud: React.FC<StickyHudProps> = ({ visible, snapshot, onOpenBreakdown }) => {
  const { totals, targets, burnedKcal } = snapshot;
  const budget = Math.round(Number(targets.kcal || 2200) + Number(burnedKcal || 0));
  const remaining = budget - Math.round(Number(totals.kcal || 0));
  const absRem = Math.abs(remaining);
  const bridge = getAppBridge();

  return (
    <div className={`ios-sticky-bar ${visible ? 'visible' : ''}`} aria-hidden={!visible}>
      <button
        type="button"
        className="ios-sticky-info"
        onClick={() => {
          triggerHaptic(5);
          onOpenBreakdown();
        }}
      >
        <strong className={remaining < 0 ? 'is-over' : ''}>
          {remaining < 0 ? `+${absRem}` : absRem} kcal
        </strong>
        <span>B {Math.round(totals.protein)}g · W {Math.round(totals.carbs)}g · T {Math.round(totals.fat)}g</span>
      </button>

      <button
        type="button"
        className="ios-sticky-add"
        onClick={() => {
          triggerHaptic(7);
          bridge.openAddFoodModal?.('snack');
        }}
      >
        + Dodaj
      </button>
    </div>
  );
};
