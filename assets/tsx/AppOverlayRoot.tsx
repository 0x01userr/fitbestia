import React, { useCallback, useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom';
import { FitSnapshot, FitTabKey, OverlayPrefs } from './types';
import { THEME_PRESETS, applyOverlayPrefsToDom } from './themes';
import {
  getAppBridge,
  getInitialPrefs,
  readCurrentSnapshot,
  saveAndBroadcastPrefs,
  subscribeSnapshot,
  triggerHaptic
} from './eventBus';
import { HeroTelemetry } from './HeroTelemetry';
import { StickyHud } from './StickyHud';
import { BottomDock } from './BottomDock';
import { MealBookPro } from './MealBookPro';
import { SpotlightModal } from './SpotlightModal';
import { ThemeStudioModal } from './ThemeStudioModal';
import { MacroBreakdownModal } from './MacroBreakdownModal';
import { QuickPulseSheet } from './QuickPulseSheet';
import { RestTimerPill } from './RestTimerPill';

export const AppOverlayRoot: React.FC = () => {
  const [snapshot, setSnapshot] = useState<FitSnapshot>(() => readCurrentSnapshot());
  const [prefs, setPrefs] = useState<OverlayPrefs>(() => getInitialPrefs());
  const [heroOffscreen, setHeroOffscreen] = useState(false);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [themeStudioOpen, setThemeStudioOpen] = useState(false);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [pulseOpen, setPulseOpen] = useState(false);

  const [timerSec, setTimerSec] = useState(0);
  const [timerTotal, setTimerTotal] = useState(90);
  const [timerLabel, setTimerLabel] = useState('Przerwa');
  const [timerRunning, setTimerRunning] = useState(false);

  const activeTheme = useMemo(
    () => THEME_PRESETS.find((t) => t.id === prefs.theme) || THEME_PRESETS[0],
    [prefs.theme]
  );

  const updatePrefs = useCallback((patch: Partial<OverlayPrefs>) => {
    setPrefs((prev) => {
      const next: OverlayPrefs = { ...prev, ...patch };
      saveAndBroadcastPrefs(next);
      return next;
    });
  }, []);

  const startTimer = useCallback((seconds: number, label = 'Przerwa') => {
    const safeSec = Math.max(5, Math.round(seconds));
    setTimerTotal(safeSec);
    setTimerSec(safeSec);
    setTimerLabel(label);
    setTimerRunning(true);
    triggerHaptic(10);
  }, []);

  useEffect(() => {
    applyOverlayPrefsToDom(prefs);
  }, [prefs]);

  useEffect(() => {
    const unsub = subscribeSnapshot((nextSnap) => {
      setSnapshot(nextSnap);
    });
    const onExternalPrefs = (ev: Event) => {
      const custom = ev as CustomEvent<OverlayPrefs>;
      if (custom.detail) setPrefs(custom.detail);
    };
    window.addEventListener('fitbestia:prefs', onExternalPrefs);
    return () => {
      unsub();
      window.removeEventListener('fitbestia:prefs', onExternalPrefs);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          triggerHaptic(40);
          getAppBridge().showToast?.(`${timerLabel}: czas minął!`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerLabel]);

  useEffect(() => {
    const heroMount = document.getElementById('heroTelemetryMount');
    if (!heroMount || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHeroOffscreen(!entry.isIntersecting && entry.boundingClientRect.top < 64);
        });
      },
      { threshold: 0.05, rootMargin: '-56px 0px 0px 0px' }
    );
    obs.observe(heroMount);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onOverlayAction = (ev: Event) => {
      const custom = ev as CustomEvent<{ action?: string; payload?: { seconds?: number; label?: string } }>;
      const action = custom.detail?.action;
      if (action === 'openSpotlight') setSpotlightOpen(true);
      else if (action === 'openThemeStudio') setThemeStudioOpen(true);
      else if (action === 'openBreakdown') setBreakdownOpen(true);
      else if (action === 'openQuickPulse') setPulseOpen(true);
      else if (action === 'startTimer' && custom.detail?.payload?.seconds) {
        startTimer(custom.detail.payload.seconds, custom.detail.payload.label || 'Przerwa');
      }
    };
    window.addEventListener('fitbestia:overlay-action', onOverlayAction);
    return () => window.removeEventListener('fitbestia:overlay-action', onOverlayAction);
  }, [startTimer]);

  const handleSelectTab = useCallback((tab: FitTabKey) => {
    getAppBridge().switchTab?.(tab);
  }, []);

  const stickyMount = document.getElementById('stickyHudMount');
  const heroMount = document.getElementById('heroTelemetryMount');
  const mealsMount = document.getElementById('mealsBookMount');
  const dockMount = document.getElementById('bottomDockMount');
  const timerMount = document.getElementById('restTimerMount');

  const winProf = (window as unknown as { FitStorage?: { getProfile?: () => { weight_kg?: number } } })
    .FitStorage?.getProfile?.();

  return (
    <>
      {stickyMount
        ? ReactDOM.createPortal(
            <StickyHud
              visible={Boolean(prefs.stickyHud && snapshot.activeTab === 'diary' && heroOffscreen)}
              snapshot={snapshot}
              onOpenBreakdown={() => setBreakdownOpen(true)}
            />,
            stickyMount
          )
        : null}

      {heroMount
        ? ReactDOM.createPortal(
            <HeroTelemetry
              snapshot={snapshot}
              theme={activeTheme}
              showDialTicks={prefs.dialTicks}
              onOpenBreakdown={() => setBreakdownOpen(true)}
            />,
            heroMount
          )
        : null}

      {mealsMount
        ? ReactDOM.createPortal(<MealBookPro snapshot={snapshot} />, mealsMount)
        : null}

      {timerMount
        ? ReactDOM.createPortal(
            <RestTimerPill
              secondsLeft={timerSec}
              totalSeconds={timerTotal}
              label={timerLabel}
              running={timerRunning}
              onAdd15={() => {
                setTimerSec((s) => s + 15);
                setTimerTotal((t) => Math.max(t, timerSec + 15));
              }}
              onStop={() => {
                setTimerRunning(false);
                setTimerSec(0);
              }}
            />,
            timerMount
          )
        : null}

      {dockMount
        ? ReactDOM.createPortal(
            <BottomDock
              activeTab={snapshot.activeTab}
              onSelectTab={handleSelectTab}
              onOpenQuickPulse={() => setPulseOpen(true)}
              onOpenSpotlight={() => setSpotlightOpen(true)}
              onOpenThemeStudio={() => setThemeStudioOpen(true)}
            />,
            dockMount
          )
        : null}

      <SpotlightModal
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onOpenQuickPulse={() => setPulseOpen(true)}
        onOpenThemeStudio={() => setThemeStudioOpen(true)}
        onSelectTab={handleSelectTab}
      />

      <ThemeStudioModal
        open={themeStudioOpen}
        prefs={prefs}
        onUpdatePrefs={updatePrefs}
        onClose={() => setThemeStudioOpen(false)}
      />

      <MacroBreakdownModal
        open={breakdownOpen}
        snapshot={snapshot}
        onClose={() => setBreakdownOpen(false)}
      />

      <QuickPulseSheet
        open={pulseOpen}
        currentWeight={Number(winProf?.weight_kg || 78)}
        onStartTimer={startTimer}
        onClose={() => setPulseOpen(false)}
      />
    </>
  );
};
