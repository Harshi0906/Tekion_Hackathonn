
# Automotive CRM – Frontend PRD (MVP)

## Objective
Build a React 18-based Automotive CRM frontend that enables sales, service, and admin users to manage leads, customers, vehicles, and lifecycle intelligence within 14–15 hours.

## Scope (MVP)
Focus on usability, speed, and clarity. AI-heavy logic is abstracted behind APIs.

## Users & Roles
- Admin
- Sales Advisor
- Service Manager

## Core Screens
1. Auth (Login, Role-based Routing)
2. Dashboard (KPIs, Lead Funnel, Alerts)
3. Lead Management (List, Details, Status, Intent Tags)
4. Customer 360 View
5. Sales Pipeline (Kanban)
6. Service History View
7. EV Insights (Basic)
8. Advisor Performance View
9. Settings & Consent

## Key Features
- Unified customer profile
- Intent tags (manual + API driven)
- Silent customer flags
- Role-based UI
- Real-time updates (polling)
- Audit-friendly UI actions

## Tech Stack
- React 18
- Vite
- TypeScript
- Redux Toolkit
- React Query
- TailwindCSS
- JWT Auth handling

## Security
- JWT storage (httpOnly cookies preferred)
- Role-based component guards
- No sensitive logic on FE
- Input validation & sanitization

## Reliability
- Graceful API failure handling
- Loading & error states
- Retry logic via React Query

## Non-Goals (MVP)
- Advanced AI visualizations
- Offline support

## Milestones (14 hrs)
- 3 hrs: Auth + Layout
- 4 hrs: Lead & Customer Views
- 3 hrs: Dashboard
- 2 hrs: Service + EV Views
- 2 hrs: Polishing & Security

## Success Criteria
- Demo-ready flow
- No broken routes
- Secure auth flow
