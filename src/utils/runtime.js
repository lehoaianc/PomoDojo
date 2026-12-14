/** True when running inside the Electron desktop shell (preload exposes `window.electronAPI`). */
export function isElectron() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.electronAPI || window.ipcRenderer) ||
    (typeof navigator !== 'undefined' && /\bElectron\//i.test(navigator.userAgent));
}
