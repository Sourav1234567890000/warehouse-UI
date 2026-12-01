import { useEffect, useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Alert,
  CircularProgress,
  Paper,
} from "@mui/material";

import {
  getWarehouseLocations,
  unloadPallet,
} from "../services/warehouseService";

import type { WarehouseLocation } from "../services/warehouseService";
import BackButton from "../components/BackButton";


function UnloadPallet() {
  const [locations, setLocations] = useState<WarehouseLocation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchLocations = async () => {
    try {
      const data = await getWarehouseLocations();
      setLocations(data);
    } catch {
      setMessage("Unable to load warehouse locations.");
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const occupiedLocations = locations.filter(
    (location) => location.is_occupied && !location.is_transfer_point
  );

  const selectedPallet = occupiedLocations.find(
    (location) => location.location_code === selectedLocation
  )?.pallet;

  const handleUnload = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedLocation) return;

    setLoading(true);
    setMessage("");

    try {
      await unloadPallet(selectedLocation);
      setMessage("Pallet unloaded successfully.");
      setSelectedLocation("");
      await fetchLocations();
    } catch {
      setMessage("Unable to unload pallet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 600 }}>
      <BackButton />
      <h1>Unload Pallet</h1>

      <Box component="form" onSubmit={handleUnload}>
        <TextField
          select
          label="Storage Location"
          value={selectedLocation}
          onChange={(event) => setSelectedLocation(event.target.value)}
          fullWidth
          required
          margin="normal"
        >
          {occupiedLocations.map((location) => (
            <MenuItem
              key={location.id}
              value={location.location_code}
            >
              {location.location_code}
            </MenuItem>
          ))}
        </TextField>

        {selectedPallet && (
          <Paper sx={{ p: 2, mt: 2 }}>
            <h3>Pallet Details</h3>
            <p>Pallet Number: {selectedPallet.pallet_number}</p>
            <p>Barcode: {selectedPallet.barcode}</p>
            <p>Quantity: {selectedPallet.quantity}</p>
            <p>Item: {selectedPallet.item.name}</p>
          </Paper>
        )}

        {message && (
          <Alert
            severity={
              message.includes("successfully") ? "success" : "error"
            }
            sx={{ mt: 2 }}
          >
            {message}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={loading || !selectedLocation}
          sx={{ mt: 3 }}
        >
          {loading ? <CircularProgress size={24} /> : "Unload Pallet"}
        </Button>
      </Box>
    </Box>
  );
}

export default UnloadPallet;