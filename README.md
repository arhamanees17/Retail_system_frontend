# SAMA Enterprise Retail Management System — Frontend (React + Vite + Tailwind)

This is a complete, production-ready **frontend** scaffold matching the SRS. It includes modules for:
- Dashboard / Analytics
- Inventory Management (CRUD + barcodes)
- Purchases (PO entry)
- Sales & POS (discounts, taxes, receipt printing)
- Ledgers
- Profit & Loss
- Stock Alerts (low stock / expiry)
- User Management
- Reports (export to Excel/PDF)
- Backup UI (hook to backend)

## Quick Start
1. **Install Node.js 18+**.
2. Extract the ZIP or clone this folder.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Visit the URL printed in the terminal (default: http://localhost:5173).

## Configure API
- Copy `.env.example` to `.env` and set:
  ```env
  VITE_API_URL=http://localhost:4000/api
  ```
- All API calls go through `src/services/api.js` (Axios). Auth token is read from `localStorage`.

## Build
```bash
npm run build
npm run preview
```

## Folder Structure
- `src/pages/*` – route-level pages per module
- `src/components/*` – reusable UI
- `src/services/api.js` – Axios client (plug your backend here)
- `src/utils/storage.js` – localStorage helper

> This app ships with demo data and no backend dependency; swap the demo logic with real API calls when backend is available.
"# SAMA-Enterprise-RMS-Frontend" 
