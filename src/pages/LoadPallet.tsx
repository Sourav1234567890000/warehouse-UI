import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  getWarehouseLocations,
  loadPallet,
} from "../services/warehouseService";

import type {
  WarehouseLocation,
  LoadPalletData,
} from "../services/warehouseService";

function LoadPallet() {
  const [locations, setLocations] = useState<WarehouseLocation[]>([]);
  const [formData, setFormData] = useState<LoadPalletData>({
    pallet_number: "",
    barcode: "",
    item_name: "",
    product_type: "",
    quantity: 1,
    destination: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  

  const fetchLocations = async () => {
    try {
      const data = await getWarehouseLocations();
      setLocations(data);
    } catch {
      setMessage("Unable to load storage locations.");
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await loadPallet({
        ...formData,
        quantity: Number(formData.quantity),
      });

      setMessage("Pallet loaded successfully.");
      await fetchLocations();

      setFormData({
        pallet_number: "",
        barcode: "",
        item_name: "",
        product_type: "",
        quantity: 1,
        destination: "",
      });
    } catch (error: any) {
      setMessage(
        error.response?.data?.error ||
        "Unable to load pallet. Please check the details."
      );
    } finally {
      setLoading(false);
    }
  };

  const availableLocations = locations.filter(
    (location) => !location.is_occupied && !location.is_transfer_point
  );

  return (
    <Box>
      {/* Go back to the home page. type="button" so it never submits a form */}
      <h1>Load Pallet</h1>

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="Pallet Number"
          name="pallet_number"
          value={formData.pallet_number}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Barcode"
          name="barcode"
          value={formData.barcode}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Item Name"
          name="item_name"
          value={formData.item_name}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Product Type"
          name="product_type"
          value={formData.product_type}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Quantity"
          name="quantity"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
          slotProps={{ htmlInput: { min: 1 } }}
        />

        <TextField
          select
          label="Destination"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          fullWidth
          required
          margin="normal"
        >
          {availableLocations.map((location) => (
            <MenuItem
              key={location.id}
              value={location.location_code}
            >
              {location.location_code}
            </MenuItem>
          ))}
        </TextField>

        {message && (
          <Alert severity={message.includes("successfully") ? "success" : "error"} sx={{ mt: 2 }}>
            {message}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={loading || availableLocations.length === 0}
          sx={{ mt: 3 }}
        >
          {loading ? <CircularProgress size={24} /> : "Load Pallet"}
        </Button>
      </Box>
    </Box>
  );
}

export default LoadPallet;