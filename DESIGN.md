# Warehouse Management System — Frontend Design

## 1. Overview

The Warehouse Management System frontend is built using React and TypeScript. It provides a role-based interface for administrators, auditors, and technicians to manage warehouse locations, pallet operations, shuttle status, and occupancy information.

The frontend communicates with a Django REST Framework backend through HTTP APIs.

## 2. Technology Stack

- React — UI development
- TypeScript — Type safety
- Vite — Development server and production build
- Material UI — UI components and styling
- React Router — Client-side routing
- Axios — HTTP communication with the backend
- Recharts — Occupancy history visualization

## 3. Application Architecture

The application follows a component-based architecture.

### Main directories

- `src/components/` — Reusable UI components.
- `src/context/` — Shared authentication state.
- `src/pages/` — Application pages.
- `src/routes/` — Protected and role-based route handling.
- `src/services/` — API communication and backend integration.

### Application flow

1. The user opens the frontend and enters login credentials.
2. The frontend sends credentials to the backend authentication endpoint.
3. The backend validates credentials and returns JWT tokens.
4. The frontend retrieves the authenticated user's profile.
5. Authentication state is maintained through React Context.
6. Protected routes verify authentication and permitted roles.
7. Pages retrieve and update warehouse data through backend APIs.

## 4. Authentication and Authorization

- JWT authentication is used for API access.
- Access and refresh tokens are stored in localStorage.
- Axios attaches the access token to authenticated API requests.
- React Context maintains the current user's authentication state.
- Protected routes prevent unauthenticated users from accessing application pages.
- Role-based route restrictions control frontend navigation.

The backend independently enforces authorization. Frontend restrictions are not treated as a security boundary.

### User roles

**Admin**
- Access to all application features.
- Manage users.
- Load and unload pallets.
- View warehouse map, shuttle status, and auditor dashboard.

**Auditor**
- View warehouse map.
- View shuttle status.
- View occupancy dashboard and history.
- No pallet operations or user management.

**Technician**
- View warehouse map.
- Load and unload pallets.
- View shuttle status.
- No user management or auditor dashboard access.

## 5. Warehouse Map Design

- The warehouse is represented as a 5 × 5 grid.
- Locations range from A1 to E5.
- A1 is the transfer point.
- The remaining 24 locations are storage locations.
- Green indicates an available location.
- Red indicates an occupied location.
- Selecting an occupied location displays its pallet information.

Warehouse location data is retrieved from the backend.

## 6. Pallet Operations

### Loading

The loading page collects pallet information, including pallet number, barcode, item details, quantity, and destination.

The backend validates the request and updates the warehouse location and shuttle state.

### Unloading

The unloading page allows permitted users to select an occupied location and unload its pallet.

The backend updates the pallet and location state.

## 7. Shuttle Status

The shuttle status page retrieves the shuttle's current status and battery percentage from the backend.

Users can refresh the displayed information.

## 8. Auditor Dashboard

The auditor dashboard displays:

- Total storage capacity.
- Occupied locations.
- Available locations.
- Seven-day occupancy history chart.

Historical occupancy information is retrieved from the backend.

## 9. Backend Integration

The frontend communicates with the Django REST Framework backend using Axios.

The API base URL is configured through:

`VITE_API_BASE_URL`

This allows the frontend to use different backend environments without changing application code.

## 10. Responsive Design

The interface supports desktop and mobile screen sizes.

- The sidebar can collapse on smaller screens.
- The warehouse grid adapts to available screen width.
- Dashboard and page layouts adjust to smaller viewports.
- Navigation remains accessible on mobile devices.

## 11. Build and Deployment

The production build is generated using:

`npm run build`

Vite generates the production files in the `dist/` directory.

The frontend is intended to be deployed on Vercel, with the Django REST Framework backend hosted separately on Render.