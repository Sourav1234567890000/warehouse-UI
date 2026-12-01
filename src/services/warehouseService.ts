import api from "./api";

export interface WarehouseLocation {
  id: number;
  location_code: string;
  row: number;
  column: string;
  is_transfer_point: boolean;
  is_occupied: boolean;
  pallet: {
    id: number;
    pallet_number: string;
    barcode: string;
    quantity: number;
    status: string;
    item: {
      name: string;
      product_type: string;
    };
  } | null;
}

export interface LoadPalletData {
  pallet_number: string;
  barcode: string;
  item_name: string;
  product_type: string;
  quantity: number;
  destination: string;
}

export interface Shuttle {
  id: number;
  shuttle_number: string;
  status: "IDLE" | "BUSY" | "MAINTENANCE";
  battery_level: number;
}

export interface OccupancyStats {
  total_locations: number;
  occupied_locations: number;
  free_locations: number;
}

export interface OccupancyHistory {
  snapshot_date: string;
  occupied_locations: number;
  free_locations: number;
}

// location

export const getWarehouseLocations = async (): Promise<WarehouseLocation[]> => {
  const response = await api.get<WarehouseLocation[]>(
    "/api/warehouse/locations/"
  );

  return response.data;
};

// pallet

export const loadPallet = async (data: LoadPalletData) => {
  const response = await api.post("/api/warehouse/load/", data);
  return response.data;
};

export const unloadPallet = async (location_code: string) => {
  const response = await api.post("/api/warehouse/unload/", {
    location_code,
  });

  return response.data;
};

// shuttle

export const getShuttleStatus = async (): Promise<Shuttle[]> => {
  const response = await api.get<Shuttle[]>("/api/warehouse/shuttle/");
  return response.data;
};

// occupancy

export const getOccupancyStats = async (): Promise<OccupancyStats> => {
  const response = await api.get<OccupancyStats>(
    "/api/warehouse/dashboard/occupancy/"
  );

  return response.data;
};

export const getOccupancyHistory = async (): Promise<OccupancyHistory[]> => {
  const response = await api.get<OccupancyHistory[]>(
    "/api/warehouse/dashboard/history/"
  );

  return response.data;
};