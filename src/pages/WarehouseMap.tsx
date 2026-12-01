import { useEffect, useState } from "react";
import {
  Box, Paper, CircularProgress, Alert, Button, ButtonBase, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions, useMediaQuery,
} from "@mui/material";
import { getWarehouseLocations } from "../services/warehouseService";
import type { WarehouseLocation } from "../services/warehouseService";
import BackButton from "../components/BackButton";
import LoadPallet from "./LoadPallet";
import { useAuth } from "../context/AuthContext";

const COLORS = { transfer: "#2563eb", occupied: "#dc2626", free: "#15803d" };

function WarehouseMap() {
  const [locations, setLocations] = useState<WarehouseLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const [loadOpen, setLoadOpen] = useState(false);
  const canLoad = user?.role === "ADMIN" || user?.role === "TECHNICIAN";
  // Store only the code, so details always come from the latest data
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const isMobile = useMediaQuery("(max-width:599px)"); // true on phones

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLocations(await getWarehouseLocations());
        setError("");
      } catch {
        setError("Unable to refresh warehouse locations.");
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
    const timer = setInterval(fetchLocations, 3000); // poll for other users' changes
    return () => clearInterval(timer); // stop polling when leaving the page
  }, []);

  // Order row by row: A1 B1 C1 D1 E1, then A2...
  const sorted = [...locations].sort(
    (a, b) =>
      a.location_code.slice(1).localeCompare(b.location_code.slice(1)) ||
      a.location_code.localeCompare(b.location_code)
  );

  const selected = locations.find((l) => l.location_code === selectedCode);
  const close = () => setSelectedCode(null);

  // Same content for the PC panel and the mobile popup
  const details = selected?.pallet && (
    <Box sx={{ overflowWrap: "anywhere" }}>
      <p>Pallet Number: {selected.pallet.pallet_number}</p>
      <p>Barcode: {selected.pallet.barcode}</p>
      <p>Item Name: {selected.pallet.item.name}</p>
      <p>Product Type: {selected.pallet.item.product_type}</p>
      <p>Quantity: {selected.pallet.quantity}</p>
    </Box>
  );

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      <BackButton />

      <Typography component="h1" sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, my: 2 }}>
        Warehouse Map
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading && <CircularProgress />}

      {/* PC: details on top of the map */}
      {!isMobile && details && (
        <Paper elevation={3} sx={{ p: 2, mb: 2, width: "100%", boxSizing: "border-box" }}>
          <Typography variant="h6">Pallet Details: {selected?.location_code}</Typography>
          {details}
          <Button onClick={close}>Close</Button>
        </Paper>
      )}

      {/* Only admins and technicians can load */}
      {canLoad && (
        <Button variant="contained" onClick={() => setLoadOpen(true)} sx={{ mb: 2 }}>
          Load
        </Button>
      )}

      <Dialog open={loadOpen} onClose={() => setLoadOpen(false)} fullWidth maxWidth="sm">
        <DialogContent>
          <LoadPallet />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLoadOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Legend */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
        {[
          ["A1 Transfer point", COLORS.transfer],
          ["Occupied", COLORS.occupied],
          ["Free", COLORS.free],
        ].map(([label, color]) => (
          <Box key={label} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 14, height: 14, bgcolor: color }} />
            <Typography variant="body2">{label}</Typography>
          </Box>
        ))}
      </Box>

      {/* Always 5 columns, matching the real floor */}
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: { xs: 0.5, md: 2 }, width: "100%" }}>
        {sorted.map((location) => {
          const type = location.is_transfer_point ? "transfer" : location.is_occupied ? "occupied" : "free";
          const label = { transfer: "Transfer", occupied: "Occupied", free: "Free" }[type];

          return (
            <ButtonBase
              key={location.id}
              disabled={type !== "occupied"}
              onClick={() => setSelectedCode(location.location_code)}
              aria-label={`${location.location_code} ${label}`}
              sx={{ flexDirection: "column", aspectRatio: { xs: "1", md: "auto" }, height: { md: 135 }, borderRadius: 1, color: "white", bgcolor: COLORS[type] }}
            >
              <Typography sx={{ fontWeight: 700 }}>{location.location_code}</Typography>
              <Typography sx={{ fontSize: { xs: 10, md: 14 } }}>{label}</Typography>
            </ButtonBase>
          );
        })}
      </Box>

      {/* Mobile: popup */}
      <Dialog open={isMobile && Boolean(details)} onClose={close} fullWidth maxWidth="xs">
        <DialogTitle>Pallet Details: {selected?.location_code}</DialogTitle>
        <DialogContent>{details}</DialogContent>
        <DialogActions>
          <Button onClick={close}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default WarehouseMap;