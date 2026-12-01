import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import WarehouseMap from "./pages/WarehouseMap";
import LoadPallet from "./pages/LoadPallet";
import UnloadPallet from "./pages/UnloadPallet";
import ShuttleStatus from "./pages/ShuttleStatus";
import AuditorDashboard from "./pages/AuditorDashboard";
import UserManagement from "./pages/UserManagement";
import ProtectedRoute from "./routes/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/warehouse", element: <WarehouseMap /> },
      { path: "/shuttle", element: <ShuttleStatus /> },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["ADMIN", "TECHNICIAN"]} />,
    children: [
      { path: "/load", element: <LoadPallet /> },
      { path: "/unload", element: <UnloadPallet /> },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["ADMIN", "AUDITOR"]} />,
    children: [
      { path: "/auditor", element: <AuditorDashboard /> },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      { path: "/users", element: <UserManagement /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;