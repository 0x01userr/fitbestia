import React from 'react';
import { OverlayPrefs, TSX_ENGINE_VERSION } from './types';
import { THEME_PRESETS } from './themes';
import { triggerHaptic } from './eventBus';

interface ThemeStudioModalProps {
  open: boolean;
  prefs: OverlayPrefs;
  onUpdatePrefs: (patch: Partial<OverlayPrefs>) => void;
  onClose: () => void;
}

export const ThemeStudioModal: React.FC<ThemeStudioModalProps> = ({
  open,
  prefs,
  onUpdatePrefs,
  onClose
}) => {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Studio Wyglądu Overlayu">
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
            <div className="tsx-kicker">APPEARANCE STUDIO</div>
            <h2>Wygląd i Overlay TSX</h2>
          </div>
          <span className="badge sky">{TSX_ENGINE_VERSION}</span>
        </div>

        <p className="muted-small">
          Zmieniaj styl wizualny na żywo w całej aplikacji. Wszystkie ustawienia zapisują się automatycznie.
        </p>

        <div className="detail-section">
          <h3>Styl i akcent kolorystyczny (7 stylów)</h3>
          <div className="tsx-theme-grid">
            {THEME_PRESETS.map((preset) => {
              const active = prefs.theme === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`tsx-theme-tile ${active ? 'active' : ''}`}
                  onClick={() => {
                    triggerHaptic(7);
                    onUpdatePrefs({ theme: preset.id });
                  }}
                >
                  <span className="tsx-theme-orb" style={{ background: preset.bright, boxShadow: `0 0 14px ${preset.soft}` }} />
                  <div className="tsx-theme-copy">
                    <strong>{preset.label}</strong>
                    <span>{preset.tagline}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="detail-section">
          <h3>Gęstość kart</h3>
          <div className="segmented-bar" style={{ marginTop: '8px' }}>
            <button
              type="button"
              className={`seg-btn ${prefs.density !== 'compact' ? 'active' : ''}`}
              onClick={() => {
                triggerHaptic(6);
                onUpdatePrefs({ density: 'comfortable' });
              }}
            >
              Przestronny (Bevel)
            </button>
            <button
              type="button"
              className={`seg-btn ${prefs.density === 'compact' ? 'active' : ''}`}
              onClick={() => {
                triggerHaptic(6);
                onUpdatePrefs({ density: 'compact' });
              }}
            >
              Kompaktowy
            </button>
          </div>
        </div>

        <div className="detail-section">
          <h3>Telemetria i HUD</h3>
          <div className="tsx-toggles-list">
            <label className="tsx-toggle-item">
              <div>
                <strong>Pływający Sticky Macro HUD</strong>
                <div className="muted-xs">Pasek z pozostałymi kcal po przewinięciu dziennika</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.stickyHud}
                onChange={(e) => onUpdatePrefs({ stickyHud: e.target.checked })}
              />
            </label>

            <label className="tsx-toggle-item">
              <div>
                <strong>Podziałka tarczy zegara (48 znaczników)</strong>
                <div className="muted-xs">Precyzyjny pierścień postępu dziennego kalorii</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.dialTicks}
                onChange={(e) => onUpdatePrefs({ dialTicks: e.target.checked })}
              />
            </label>

            <label className="tsx-toggle-item">
              <div>
                <strong>Poświata Obsidian Ambient</strong>
                <div className="muted-xs">Delikatne oświetlenie tła w kolorze akcentu</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.ambientGlow}
                onChange={(e) => onUpdatePrefs({ ambientGlow: e.target.checked })}
              />
            </label>

            <label className="tsx-toggle-item">
              <div>
                <strong>Redukcja animacji</strong>
                <div className="muted-xs">Natychmiastowe przejścia zakładek bez efektów</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.reducedMotion}
                onChange={(e) => onUpdatePrefs({ reducedMotion: e.target.checked })}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
