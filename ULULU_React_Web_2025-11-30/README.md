
# ULULU Auto-Regulator (React Web, JavaScript)

This is a browser-based React app (no mobile build required) implementing your 5-day ULULU split with auto-regulation from **RPE**, **Pump**, and **Soreness**.

## Quick Start (macOS)
1. Open **Terminal** (zsh is default; commands work as-is).
2. Change directory into the project:
   ```bash
   cd ~/Downloads/ULULU_React_Web_2025-11-30
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the URL Vite prints (usually http://localhost:5173). The app runs entirely in your browser.

## What’s inside
- **Day navigation**: U1 → L1 → U2 → L2 → U3
- **Today**: RPE slider (6–10) per set; Pump slider (0–3) per exercise; logs weight/reps/RPE/pump
- **Metrics**: Soreness & Pump per muscle group (sliders)
- **Next**: Auto-adjusted sets/reps for the selected day (with guardrails)
- **History**: All logged sets

## Notes
- Data is in-memory for MVP. We can add local persistence next (LocalStorage or IndexedDB).
- Weekly caps editable in **Metrics** dispatch.
