# Warehouse Management System — Frontend

React + TypeScript frontend for the Warehouse Management System assessment.

## Tech Stack

- React
- TypeScript
- Vite
- Material UI
- React Router
- Axios

## Prerequisites

- Node.js
- npm

## Local Setup

npm install
npm run dev

Project Structure
src/components/ — Reusable UI components
src/context/ — Application context
src/layouts/ — Application layouts
src/pages/ — Application pages
src/routes/ — Route configuration
src/services/ — API communication
src/hooks/ — Custom hooks, if implemented
src/types/ — TypeScript types, if implemented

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
- [ ] Playwright tests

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

### Testing Status

#### Build
- [x] Production build: Passed.

#### Authentication
- [x] Admin login: Passed.
- [x] Auditor login: Passed.
- [x] Technician login: Passed.
- [x] Logout: Passed.
- [x] Unauthenticated route access: Passed (redirected to login).

#### Role-Based Access
- [x] Admin sidebar navigation: Passed (all seven options visible).
- [x] Auditor sidebar navigation: Passed (four permitted options visible).
- [x] Technician sidebar navigation: Passed (five permitted options visible).
- [x] Auditor access to Admin route: Passed (redirected to Home).
- [x] Technician access to Admin route: Passed (redirected to Home).
- [x] Technician access to Auditor Dashboard: Passed (redirected to Home).
- [x] Admin access to User Management: Passed.

#### User Management
- [x] User list retrieval: Passed.
- [x] User creation: Passed.
- [x] User editing: Passed.
- [x] Password reset: Passed (verified through login with the new password).
- [x] User deactivation: Passed.
- [x] Inactive user login rejection: Passed.

#### Pending
- [] Automated Playwright tests.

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
- [x] Unloaded location becomes available again.
- [x] Warehouse map refreshes after unloading pallet operations.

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

- [x] Cross-session updates within 5 seconds.
#### Pending
- [ ] Multiple pallet loading.
- [ ] Automated Playwright tests.