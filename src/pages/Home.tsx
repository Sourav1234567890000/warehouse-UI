import { useState } from "react";
import { AppBar, Box, Button, Drawer, IconButton, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Menu defined as data. No "roles" means every logged-in user sees the item.
// This only hides links; the backend must still enforce permissions.
const NAV_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Warehouse Map", path: "/warehouse" },
  // { label: "Load Pallet", path: "/load", roles: ["ADMIN", "TECHNICIAN"] },
  { label: "Unload Pallet", path: "/unload", roles: ["ADMIN", "TECHNICIAN"] },
  { label: "Shuttle Status", path: "/shuttle" },
  { label: "Auditor Dashboard", path: "/auditor", roles: ["ADMIN", "AUDITOR"] },
  { label: "User Management", path: "/users", roles: ["ADMIN"] },
];

// Styles shared by the mobile drawer and the desktop sidebar
const SIDEBAR = { width: 240, bgcolor: "#1e293b", color: "white", p: 2, boxSizing: "border-box" };

function Home() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [open, setOpen] = useState(false); // mobile drawer open or closed

  // Close the drawer, then change page
  const go = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  // Clear the saved login and return to the login page
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const buttonSx = { justifyContent: "flex-start" }; // left-align menu text

  // Written once, used by both the drawer and the sidebar
  const menu = (
    <nav>
      <Typography variant="h5" sx={{ mb: 2 }}>Warehouse</Typography>
      {/* Show only the items allowed for this user's role */}
      {NAV_ITEMS.filter((item) => !item.roles || item.roles.includes(user?.role ?? "")).map((item) => (
        <Button key={item.path} color="inherit" fullWidth sx={buttonSx} onClick={() => go(item.path)}>
          {item.label}
        </Button>
      ))}
      <Button color="inherit" fullWidth sx={{ ...buttonSx, mt: 2 }} onClick={handleLogout}>
        Logout
      </Button>
    </nav>
  );

  return (
    <Box sx={{ display: { md: "flex" }, minHeight: "100vh" }}>
      {/* Top bar with menu button: mobile only */}
      <AppBar position="sticky" sx={{ display: { md: "none" }, bgcolor: "#1e293b" }}>
        <Toolbar>
          <IconButton color="inherit" aria-label="Open menu" onClick={() => setOpen(true)}>☰</IconButton>
          <Typography sx={{ ml: 1 }}>Warehouse</Typography>
        </Toolbar>
      </AppBar>

      {/* Mobile menu: floats over the content, so nothing gets squeezed */}
      <Drawer open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: SIDEBAR } }}>
        {menu}
      </Drawer>

      {/* Desktop sidebar: hidden on small screens */}
      <Box sx={{ ...SIDEBAR, display: { xs: "none", md: "block" }, flexShrink: 0 }}>
        {menu}
      </Box>

      {/* Main content. minWidth: 0 lets it shrink without overflowing */}
      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 }, bgcolor: "#f1f5f9" }}>
        <Typography component="h1" sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700 }}>
          Warehouse Management System
        </Typography>
        <Typography sx={{ mt: 2 }}>Welcome to the warehouse dashboard.</Typography>
      </Box>
    </Box>
  );
}

export default Home;