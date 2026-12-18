# EasyBike Swap – Minimal White Dashboard

A responsive React + Vite admin frontend inspired by the selected Minimal White Dashboard concept.

## Requirements
- Node.js 18+
- npm

## Run in VS Code
1. Extract this ZIP.
2. Open the `easybike-swap-frontend` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Included screens
- Dashboard overview
- Riders
- Batteries
- Swap Stations
- Slots
- Swaps
- Plans
- Wallet Ledger
- Analytics
- Settings

The UI uses sample/demo data. Add/edit in the demo tables is held in React state and is not saved to a database.

## Connect your backend
1. Copy `.env.example` to `.env`.
2. Set `VITE_API_BASE_URL` to your backend API base URL.
3. Update endpoint paths in `src/api.js` to match your backend routes.
4. Connect each page's data state to the API response schema.

The uploaded database archive contained MySQL table files (`.frm` and `.ibd`), not backend route/controller source code. Therefore, API endpoints and exact response field names cannot be inferred from the archive.

## Notes
- Currency examples use Bangladeshi Taka (৳).
- Dashboard KPIs and chart values are illustrative demo values, not live database values.
- Customize branding, permissions, validation and authentication to match your backend.
