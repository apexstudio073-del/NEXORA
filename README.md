# NEXORA — E-commerce Operations Platform

NEXORA is an independent React and Vite frontend for managing e-commerce operations. It provides a cohesive workspace for revenue, orders, inventory, sales reporting, campaigns, team profiles, store settings, and demo authentication.

## Features

- Date-aware operations dashboard and KPI cards
- Interactive SVG revenue and sales-mix visualizations
- Searchable, filterable, and exportable orders and inventory
- Accessible campaign calendar with event CRUD
- Demo sign-in, sign-up, logout, profile, notifications, and settings
- Responsive navigation and layouts
- Persistent light/dark themes
- Keyboard focus states and reduced-motion support

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Demo limitations

This project is frontend-only. Data and authentication state use `localStorage`; there is no backend, external API, real account system, payment integration, inventory service, or carrier integration.

## Third-party software

The application uses React, React DOM, React Router, Vite, and their transitive dependencies. Each third-party package remains subject to its own license. No application-specific license is declared for NEXORA until the project owner chooses one.
