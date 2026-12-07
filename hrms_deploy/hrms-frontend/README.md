# HRMS Frontend (Vite + React)

## Run
1. Start services in this order: Eureka (8031) -> hrmsdatabase (8032) + hrmspayroll (8033) -> gateway (8030).
2. In this folder:
   npm install
   npm run dev
3. Open http://localhost:5173

All calls go to `/api/...`; Vite proxies them to the gateway at http://localhost:8030 (see vite.config.js), so no CORS setup is needed in development.

## Flow
Every address opens the login page first. After a successful login you land on the page you asked for (or the dashboard). Log out is in the sidebar.

## Pages
| Route | Who | Backend endpoints used |
|---|---|---|
| /login | everyone | POST /api/v1/employees/login |
| /signup | everyone | POST /api/v1/employees |
| /dashboard | logged in | GET /employees/getall, GET /attendance?date=, GET /payroll/history/{id} |
| /employees | admin | GET /employees/getall, POST, PUT /{id}, DELETE /{id} |
| /attendance | logged in | GET /attendance, POST /check-in/{employeeId}, PATCH /{id}/check-out, DELETE /{id} (admin) |
| /payroll/structure | admin | GET and POST /api/payroll/structure |
| /payroll/calculate | admin | POST /api/payroll/calculate, POST /api/payroll/calculate-from-attendance |
| /payroll/history | logged in | GET /api/payroll/history/{employeeId} |
| /profile | logged in | GET /api/v1/employees/{id} |

## Backend
No backend changes are required. The Vite proxy avoids CORS in development.
For a production build served from another origin, enable CORS on the gateway.

## Notes
src/config/fields.js holds the Employee and SalaryStructure field lists (already matched to your entities).


## UI notes
The interface was restyled without touching routes, API calls, auth or form logic.
- Styling lives in `src/index.css` (design tokens at the top). Colours, radii and motion timings are all CSS variables.
- Fonts: Bricolage Grotesque (headings) and IBM Plex Sans (body), loaded from Google Fonts in `index.html`.
- Icons are inline SVG in `src/components/Icon.jsx`; no new npm packages were added.
- Motion: stat count-up and clock (`src/hooks/index.js`), modal enter/exit, sidebar active indicator, button busy spinners, notice slide-in, login orbit. All of it is switched off when the system asks for reduced motion.
