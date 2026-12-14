import React, { useEffect, useState } from 'react';
import { isElectron } from '../utils/runtime.js';

const KEY = 'pomodojo_web_notice_dismissed';
const AUTO_FADE_MS = 15000;

function wasDismissed() {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
}

/** Web-only notice. Never rendered in the Electron desktop app. */
export function WebPreviewNotice() {
  const [mounted, setMounted] = useState(() => !isElectron() && !wasDismissed());
  const [faded, setFaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Explicit dismissal (x button) is remembered for this session only.
  const dismiss = () => {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* storage unavailable */ }
    setMounted(false);
  };

  // Gentle auto-fade after 15s (paused on hover); does not persist.
  useEffect(() => {
    if (!mounted || hovered) return undefined;
    const t = setTimeout(() => setFaded(true), AUTO_FADE_MS);
    return () => clearTimeout(t);
  }, [mounted, hovered]);

  if (!mounted || isElectron()) return null;

  return (
    <div
      role="status"
      onMouseEnter={() => { setHovered(true); setFaded(false); }}
      onMouseLeave={() => setHovered(false)}
      onTransitionEnd={() => { if (faded) setMounted(false); }}
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] w-max max-w-[92vw] sm:max-w-xl flex items-start gap-3 rounded-2xl border border-slate-600/60 bg-slate-800/85 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm text-slate-100 shadow-xl shadow-black/40 transition-opacity duration-700 ${faded ? 'opacity-0' : 'opacity-100'}`}
    >
      <p className="leading-snug">
        <span className="font-semibold">Web Preview</span> — Experience PomoDojo's core features here. Use the Desktop App for full OS-level overlay and native features.
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notice"
        className="shrink-0 -mt-0.5 text-lg leading-none text-slate-400 hover:text-white transition-colors"
      >
        ×
      </button>
    </div>
  );
}
