import React, { useState } from 'react';
import { getAppBridge, triggerHaptic } from './eventBus';

interface QuickPulseSheetProps {
  open: boolean;
  currentWeight: number;
  onStartTimer: (seconds: number, label: string) => void;
  onClose: () => void;
}

export const QuickPulseSheet: React.FC<QuickPulseSheetProps> = ({
  open,
  currentWeight,
  onStartTimer,
  onClose
}) => {
  const [weightIn, setWeightIn] = useState<string>(String(currentWeight || 78));
  const bridge = getAppBridge();

  if (!open) return null;

  const handleSaveWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    const w = Number(weightIn);
    if (!w || w < 25) return;
    const win = window as unknown as {
      FitAPI?: { logWeight?: (d: string, w: number) => Promise<void> };
      FitStorage?: { getProfile?: () => Record<string, unknown>; saveProfile?: (p: Record<string, unknown>) => void };
    };
    const today = new Date().toISOString().slice(0, 10);
    if (win.FitAPI?.logWeight) await win.FitAPI.logWeight(today, w);
    if (win.FitStorage?.getProfile && win.FitStorage?.saveProfile) {
      const p = win.FitStorage.getProfile();
      win.FitStorage.saveProfile({ ...p, weight_kg: w });
    }
    triggerHaptic(10);
    onClose();
    bridge.showToast?.(`Zapisano wagę: ${w} kg`);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Szybki Puls Dnia">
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
            <div className="tsx-kicker">PULSE LOG</div>
            <h2>Szybki Puls Dnia</h2>
          </div>
          <span className="badge kcal">1-Tap</span>
        </div>
        <p className="muted-small">Błyskawiczny zapis wody, minutnika treningowego i aktualnej masy ciała.</p>

        <div className="detail-section">
          <h3>Dodaj wodę</h3>
          <div className="water-actions-grid" style={{ marginTop: '8px' }}>
            <button type="button" className="chip-btn brand-chip" onClick={() => { triggerHaptic(8); bridge.quickWater?.(250); }}>+250 ml (szklanka)</button>
            <button type="button" className="chip-btn brand-chip" onClick={() => { triggerHaptic(8); bridge.quickWater?.(500); }}>+500 ml (butelka)</button>
            <button type="button" className="chip-btn" onClick={() => { triggerHaptic(8); bridge.quickWater?.(750); }}>+750 ml (bidon)</button>
            <button type="button" className="chip-btn danger-soft" onClick={() => { triggerHaptic(6); bridge.quickWater?.(-250); }}>-250 ml (cofnij)</button>
          </div>
        </div>

        <div className="detail-section">
          <h3>Pływający Stoper Przerwy / Kuchni</h3>
          <div className="preset-chips" style={{ marginTop: '8px' }}>
            <button type="button" className="chip-btn" onClick={() => { onStartTimer(60, 'Przerwa 60s'); onClose(); }}>60s</button>
            <button type="button" className="chip-btn" onClick={() => { onStartTimer(90, 'Przerwa 90s'); onClose(); }}>90s</button>
            <button type="button" className="chip-btn" onClick={() => { onStartTimer(120, 'Przerwa 2 min'); onClose(); }}>2 min</button>
            <button type="button" className="chip-btn" onClick={() => { onStartTimer(180, 'Przerwa 3 min'); onClose(); }}>3 min</button>
            <button type="button" className="chip-btn" onClick={() => { onStartTimer(600, 'Gotowanie 10 min'); onClose(); }}>10 min</button>
          </div>
        </div>

        <div className="detail-section">
          <h3>Aktualna waga (kg)</h3>
          <form onSubmit={handleSaveWeight} className="inline-form" style={{ marginTop: '8px' }}>
            <input
              type="number"
              step="0.1"
              min="25"
              max="300"
              value={weightIn}
              onChange={(e) => setWeightIn(e.target.value)}
              required
            />
            <button className="btn-primary" type="submit">Zapisz</button>
          </form>
        </div>
      </div>
    </div>
  );
};
