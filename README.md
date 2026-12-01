# Warehouse Management System — Frontend

React + TypeScript frontend for the Warehouse Management System assessment.

## Tech Stack

- React
- TypeScript
- Vite
- Material UI
- React Router
- Axios
- Recharts
- Playwright

## Prerequisites

- Node.js
- npm

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
EVAL_ADMIN_PASSWORD=your_demo_admin_password
```

The `EVAL_ADMIN_PASSWORD` variable is used by the Playwright admin login test. Keep `.env` out of version control.

Start the development server:

```bash
npm run dev
```

## Project Structure

```text
src/
├── components/    Reusable UI components
├── context/       Application context
├── layouts/       Application layouts
├── pages/         Application pages
├── routes/        Route configuration
└── services/      API communication

tests/             Playwright end-to-end tests
playwright.config.ts
tsconfig.playwright.json
```

## Implementation Status

- [x] React + TypeScript setup
- [x] Vite configuration
- [x] Initial folder structure
- [x] Authentication
- [x] Warehouse map
- [x] Pallet operations
- [x] Shuttle status
- [x] Auditor dashboard
- [x] Admin user management
- [x] Playwright admin login test

## Authentication

### Implemented Features

- JWT login using the Django token endpoint.
- Access and refresh token storage in localStorage.
- Current user profile retrieval through `/api/accounts/me/`.
- React Context for authentication state.
- Axios interceptor for attaching JWT access tokens.
- Protected routes for authenticated users.
- Role-based frontend route restrictions.
- Logout functionality.

### Role Permissions

- **ADMIN:** Access to all application features, including user management, pallet operations, warehouse map, shuttle status, and auditor dashboard.
- **AUDITOR:** Access to warehouse map, shuttle status, and auditor dashboard.
- **TECHNICIAN:** Access to warehouse map, shuttle status, and load/unload operations.

Backend permissions independently enforce authorization. Frontend route restrictions control navigation and user experience.

## Testing Status

### Automated Testing — Playwright

- [x] Playwright configuration.
- [x] Admin login and dashboard access test.
- [x] Test executed successfully using `npx playwright test`.
- [x] Latest verified result: 1 passed, 0 failed.

To run the tests:

```bash
npx playwright install chromium
npx playwright test
```

The admin login test uses `EVAL_ADMIN_PASSWORD` from the local `.env` file.

### Production Build

- [x] Production build: Passed.

### Authentication

- [x] Admin login: Passed.
- [x] Auditor login: Passed.
- [x] Technician login: Passed.
- [x] Logout: Passed.
- [x] Unauthenticated route access: Passed (redirected to login).

### Role-Based Access

- [x] Admin sidebar navigation: Passed (all seven options visible).
- [x] Auditor sidebar navigation: Passed (four permitted options visible).
- [x] Technician sidebar navigation: Passed (five permitted options visible).
- [x] Auditor access to Admin route: Passed (redirected to Home).
- [x] Technician access to Admin route: Passed (redirected to Home).
- [x] Technician access to Auditor Dashboard: Passed (redirected to Home).
- [x] Admin access to User Management: Passed.

### User Management

- [x] User list retrieval: Passed.
- [x] User creation: Passed.
- [x] User editing: Passed.
- [x] Password reset: Passed (verified through login with the new password).
- [x] User deactivation: Passed.
- [x] Inactive user login rejection: Passed.

## Warehouse Map

### Features

- Displays the warehouse floor as a 5 × 5 grid.
- Displays all 25 warehouse locations (A1–E5).
- A1 is identified separately as the transfer point.
- Green indicates a free storage location.
- Red indicates an occupied storage location.
- Displays location codes on the warehouse grid.
- Retrieves warehouse location data from the backend API.
- Displays pallet information associated with occupied locations.

### API Integration

- `GET /api/warehouse/locations/` — Retrieves all warehouse locations, occupancy status, and associated pallet details.

### Testing Status

#### Warehouse Map

- [x] All 25 warehouse locations load correctly.
- [x] Warehouse grid displays 5 rows and 5 columns.
- [x] A1 is identified as the transfer point.
- [x] Free locations display in green.
- [x] Occupied locations display in red.
- [x] Occupied locations are clickable.
- [x] Pallet details appear above the warehouse grid.
- [x] Pallet number, barcode, item name, product type, and quantity are displayed.
- [x] Close button hides pallet details.

#### Pallet Loading

- [x] Admin can load a pallet.
- [x] Pallet number and barcode are saved.
- [x] Item name and product type are saved.
- [x] Quantity is saved.
- [x] Destination location is assigned.
- [x] Loaded location changes to occupied (red).
- [x] Occupied locations are removed from available destinations.
- [x] Technician pallet loading.
- [x] Destination dropdown refreshes automatically after successful loading.
- [x] Newly occupied locations disappear from available destinations.
- [x] Warehouse map refreshes after pallet operations.

#### Pallet Unloading

- [x] Technician can unload a pallet.
- [x] Unloaded location becomes available again.
- [x] Warehouse map displays the unloaded location in green.
- [x] Warehouse map refreshes after unloading operations.

#### Technician Account Testing

- [x] Newly created Technician can log in.
- [x] Technician sees only permitted sidebar options.
- [x] Newly created Technician can load pallets.
- [x] Newly created Technician can unload pallets.
- [x] Direct access to Auditor Dashboard is blocked.
- [x] Direct access to User Management is blocked.

#### Shuttle Status

- [x] Shuttle number displays correctly.
- [x] Shuttle status displays correctly.
- [x] Battery percentage displays correctly.
- [x] Refresh button retrieves updated shuttle information.

#### Auditor Dashboard

- [x] Total storage capacity displays correctly (24).
- [x] Occupied location count displays correctly.
- [x] Free location count displays correctly.
- [x] Seven-day occupancy chart displays correctly.
- [x] Load Pallet and Unload Pallet are hidden from the sidebar.
- [x] Direct access to Load Pallet is blocked.
- [x] Direct access to Unload Pallet is blocked.

#### Responsive Layout

- [x] Login page fits mobile viewport.
- [x] Warehouse grid adapts to mobile screen width.
- [x] All 25 warehouse locations remain visible without horizontal scrolling.
- [x] Home dashboard navigation collapses on mobile.
- [x] Sidebar expands and collapses using toggle buttons.
- [x] Navigation labels remain aligned and readable.
- [x] No horizontal scrolling on Home dashboard.

#### Cross-Session Updates

- [x] Warehouse updates are reflected across sessions within 5 seconds.

## Pending Enhancements

- [ ] Multiple pallet loading.

## Assumptions
- Load represents palletization at A1 and an immediate shuttle transfer to the destination.
- Unload represents an immediate return to A1; the pallet then leaves stock.
- Shuttle status and battery are stored values; load and unload do not change them.

## Known limitations
- Unload identifies the location only, so a stale screen could unload a newer pallet.
- An unloaded pallet's number and barcode cannot be reused.
- A day with no operations may have no history row.
- SQLite ignores row locks; Postgres enforces them.
- Shuttle movement is simulated logically. A separate step-by-step or animated transfer between A1 and the destination is not implemented.

## Project Documentation

- [System Design](./DESIGN.md)
- [AI Usage](./AI_USAGE.md)