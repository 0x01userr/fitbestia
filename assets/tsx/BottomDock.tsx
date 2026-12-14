import React from 'react';
import { FitTabKey } from './types';
import { triggerHaptic } from './eventBus';

interface BottomDockProps {
  activeTab: FitTabKey;
  onSelectTab: (tab: FitTabKey) => void;
  onOpenQuickPulse?: () => void;
  onOpenSpotlight?: () => void;
  onOpenThemeStudio?: () => void;
}

interface NavDef {
  id: FitTabKey;
  label: string;
}

const NAV_ITEMS: NavDef[] = [
  { id: 'diary', label: 'Dziennik' },
  { id: 'training', label: 'Trening' },
  { id: 'scanner', label: 'Skaner' },
  { id: 'meals', label: 'Posiłki' },
  { id: 'calculator', label: 'Plan' },
  { id: 'progress', label: 'Postępy' }
];

function renderNavGlyph(id: FitTabKey): React.ReactNode {
  switch (id) {
    case 'diary':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5c.6 3.2-1.8 5.2-3.2 7.2-1.1 1.6-1.3 3.6-.3 5.2.9 1.5 2.5 2.4 4.2 2.1 2-.3 3.3-2 3.3-4.1 0-2.1-1.3-3.7-2.2-5.1 2.7 1.2 4.7 4 4.7 7.1 0 4.2-3.3 7.6-7.5 7.6S3.5 19.1 3.5 14.9c0-4.4 3.4-7.9 8.5-12.4z" />
        </svg>
      );
    case 'training':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 7.5v9M17.5 7.5v9M4 9.5v5M20 9.5v5M6.5 12h11" />
        </svg>
      );
    case 'scanner':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
    case 'meals':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3v7a3 3 0 0 0 6 0V3M9 3v18M17 3c1.7 1.8 2.5 4.2 2.5 7v2h-3V3zM16.5 12v9" />
        </svg>
      );
    case 'calculator':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
        </svg>
      );
    case 'progress':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 17 9 11 13 15 21 7" />
          <polyline points="15 7 21 7 21 13" />
        </svg>
      );
  }
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeTab,
  onSelectTab
}) => {
  return (
    <div className="ios-tabbar-shell">
      <nav className="ios-tabbar" aria-label="Główna nawigacja">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`ios-tab-btn ${active ? 'active' : ''}`}
              onClick={() => {
                triggerHaptic(6);
                if (active) {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  onSelectTab(item.id);
                }
              }}
            >
              <span className="ios-tab-ico">{renderNavGlyph(item.id)}</span>
              <span className="ios-tab-lbl">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
