# Able New Frontend

Internal operations dashboard built for Able Conglomerate. Covers deal tracking, KPI monitoring, lead management, unit rentals, comms, and a mobile companion view — all in one interface.

---

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icon library

---

## Project Structure

```
src/
├── components/
│   ├── KpiCard.tsx
│   ├── Layout.tsx
│   ├── NotificationsBell.tsx
│   ├── SearchModal.tsx
│   └── lists/
│       ├── DealsInProgressPanel.tsx
│       ├── KpiPanel.tsx
│       ├── LeadsPanel.tsx
│       ├── ListRow.tsx
│       └── UnitsPanel.tsx
├── data/
│   ├── calendar.ts
│   ├── lists.ts
│   └── metrics.ts
├── pages/
│   ├── Comms.tsx
│   ├── Deals.tsx
│   ├── MobileCompanion.tsx
│   ├── Rental.tsx
│   └── Today.tsx
├── App.tsx
├── index.css
└── index.tsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deployment

Deployed via **Netlify or Vercel** — internal cockpit dashboard.

---

## Notes

- This is an internal tool — not a public-facing site
- Data is currently static (mock data in `/data`)
- Role-based access and live database wiring are handled separately
