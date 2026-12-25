# NETICKS — Every Business. One System.

**Intelligent Enterprise Management Platform** — *A product by Citrine Technologies* ([www.neticks.in](https://www.neticks.in))

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, and **Recharts**.

## Features

- **Brand Identity**: Centralized in [`src/lib/brand.ts`](src/lib/brand.ts) and monogram components in [`src/components/shared/neticks-logo.tsx`](src/components/shared/neticks-logo.tsx).
- **11 Dedicated Module Dashboards**: Every module (`/dashboard`, `/accounting`, `/selling`, `/buying`, `/stock`, `/manufacturing`, `/assets`, `/hr`, `/projects`, `/support`, `/setup`) has its own dashboard with live KPI cards, tailored Recharts visualizations, submenu launch cards, and recent records.
- **67 Statically Generated Submenu Pages**: Clean expandable accordion sidebar (`Menu → Submenu`), 3-level breadcrumbs, global `Ctrl+K` command search, sortable/filterable/exportable tables, create modals, printable drawers, and document workflows (`Draft → Submitted → Approved/Paid/Cancelled`).
- **Dual-Mode Authentication**: Session Cookie (`sid`) and API Key / Secret via Next.js server-side proxy routes (`/api/auth/*` and `/api/frappe/[...path]`).

## Getting Started

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
