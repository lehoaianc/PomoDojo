# PomoDojo

PomoDojo is a hybrid Desktop + Web focus app that pairs active ocular ergonomics with screen-free recovery. It measures eye-to-screen distance from the webcam and monitors ambient noise in real time, then dims the screen when posture degrades. During breaks, hands-free multiple-choice revision is answered with physical movements detected by the camera, so you stay away from the screen.

Live Web App: https://pomodojo-five.vercel.app
Source Code: https://github.com/lehoaianc/PomoDojo

## Why PomoDojo?

Passive Pomodoro alerts are easy to dismiss, and most breaks turn into phone scrolling on another screen, so the eyes never recover. PomoDojo intervenes actively: it dims the display when you lean in too close, and it turns the break into a screen-free loop of movement, audio and revision.

## Three Selectable Break Modes

- **Blind Break (Screen-Free Gesture Quiz):** Create and save custom multiple-choice quiz sets locally. During breaks, PomoDojo reads each question and its options aloud via text-to-speech with audio cues. The webcam then detects the physical movement you assigned to each option, so you can answer without looking at the screen. Each option can be mapped to one of these movements: Overhead Reach (hands up), Neck Extension (look up), Shoulder Shrug, Neck Tilt (ear to shoulder), Neck Turn (look left or right), Chest Hug (arms crossed), Lateral Arm Raise, Bicep Curl Hold, or Squat Hold. Tap or click answering is also available.
- **Pure Movement:** MediaPipe Pose-guided physical exercises with voice cues.
- **Visual Rest:** A low-stimulation full-screen dimming overlay for eye decompression.

## Core Modules

| Module | Role | Key Capabilities |
| :--- | :--- | :--- |
| Focus Engine | Adaptive Pomodoro sessions | Configurable study and break length and cycle count; 30 s bio-reset at the start of each cycle |
| Eye Guard | Real-time distance monitoring | MediaPipe Face Landmarker, PnP distance solver, persisted calibration, debounced safety states, screen dimming |
| Break Studio | Break selection and revision | Three break modes, custom quiz builder with local storage, camera-detected gesture answers, TTS and audio cues |
| Acoustic Shield | Ambient noise monitoring | Web Audio API RMS and FFT analysis of the microphone, noise-spike detection |
| Desktop Overlay | OS-wide dimming | Transparent, click-through, always-on-top Electron window driven over IPC |
| Fatigue Analytics | Daily fatigue insights | Gemini-backed endpoint fed with anonymous numeric telemetry, local heuristic advice as fallback |

## Engineering Highlights

- **Client-side vision pipeline:** Face and pose inference run in the browser via MediaPipe WebAssembly. A custom PnP solver (`src/utils/pnpSolver.js`, `src/services/distanceEstimator.js`) converts landmarks into centimetres, and `src/services/safetyLogic.js` applies a persistence-debounced state machine so the screen does not flicker. Video never leaves the device.
- **Electron IPC bridge:** `electron/preload.js` exposes a minimal `contextBridge` API (`setScreenDimming`, `triggerAlarm`, `getSystemStatus`) to the overlay window created in `electron/main.js`. Design notes are in [DESKTOP_OVERLAY_GUIDE.md](DESKTOP_OVERLAY_GUIDE.md).
- **Web/Desktop runtime isolation:** `isElectron()` in `src/utils/runtime.js` gates web-only UI, and native bridge calls are guarded, so one bundle runs in both environments.
- **Local fallback:** The Vercel deployment is a static build with no backend. Fatigue analytics fall back to local heuristics when `/api` is unreachable, so the core app works offline or without an API key.

## Tech Stack & Quick Start

Stack: React 19 · Vite 6 · Tailwind CSS 4 · Motion · MediaPipe Tasks Vision · onnxruntime-web · Web Audio API · Electron · Express · Google Gemini (`@google/genai`) · Vercel

```bash
git clone https://github.com/lehoaianc/PomoDojo.git
cd PomoDojo
npm install

# Optional: create .env with GEMINI_API_KEY for AI fatigue insights
npm run dev               # Web: Vite + Express dev server on http://localhost:3000
npm run build             # Static web build into dist/ (used by Vercel)
npm run electron:dev      # Desktop: dev server + Electron window
npm run dist              # Package the Windows desktop app into release/
```

## License

Released under the MIT License. Copyright © 2026 Le Hoai An.
