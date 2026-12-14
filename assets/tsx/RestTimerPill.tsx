import React from 'react';

interface RestTimerPillProps {
  secondsLeft: number;
  totalSeconds: number;
  label: string;
  running: boolean;
  onAdd15: () => void;
  onStop: () => void;
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export const RestTimerPill: React.FC<RestTimerPillProps> = ({
  secondsLeft,
  totalSeconds,
  label,
  running,
  onAdd15,
  onStop
}) => {
  if (!running && secondsLeft <= 0) return null;
  const pct = Math.max(0, Math.min(100, Math.round((secondsLeft / Math.max(1, totalSeconds)) * 100)));

  return (
    <div className="tsx-timer-pill" role="status" aria-live="polite">
      <div className="tsx-timer-left">
        <div className="tsx-timer-dot" />
        <div>
          <div className="tsx-timer-lbl">{label}</div>
          <div className="tsx-timer-clock">{formatClock(secondsLeft)}</div>
        </div>
      </div>

      <div className="tsx-timer-progress">
        <div className="tsx-timer-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="tsx-timer-btns">
        <button type="button" className="mini-btn" onClick={onAdd15}>+15s</button>
        <button type="button" className="mini-btn danger-soft" onClick={onStop}>Stop</button>
      </div>
    </div>
  );
};
