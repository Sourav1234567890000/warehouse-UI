import { useEffect, useState } from "react";
import { Box, Paper, CircularProgress, Alert, Typography } from "@mui/material";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { getOccupancyStats, getOccupancyHistory } from "../services/warehouseService";
import type { OccupancyStats, OccupancyHistory } from "../services/warehouseService";
import BackButton from "../components/BackButton";

function AuditorDashboard() {
  const [stats, setStats] = useState<OccupancyStats | null>(null);
  const [history, setHistory] = useState<OccupancyHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statsData, historyData] = await Promise.all([
          getOccupancyStats(),
          getOccupancyHistory(),
        ]);
        setStats(statsData);
        setHistory(historyData);
      } catch {
        setError("Unable to load auditor dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Keep the back button available while loading or after an error
  if (loading || error) {
    return (
      <Box sx={{ p: 2 }}>
        <BackButton />
        <Box sx={{ mt: 2 }}>
          {loading ? <CircularProgress /> : <Alert severity="error">{error}</Alert>}
        </Box>
      </Box>
    );
  }

  const cards = [
    { label: "Total Locations", value: stats?.total_locations },
    { label: "Occupied", value: stats?.occupied_locations },
    { label: "Free", value: stats?.free_locations },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <BackButton />

      <Typography component="h1" sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, my: 2 }}>
        Auditor Dashboard
      </Typography>

      {/* One column on phones, three from 600px up */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 }}>
        {cards.map((card) => (
          <Paper key={card.label} sx={{ p: 2 }}>
            <Typography>{card.label}</Typography>
            <Typography variant="h4">{card.value ?? 0}</Typography>
          </Paper>
        ))}
      </Box>

      <Paper sx={{ p: { xs: 1, md: 3 }, mt: 3 }}>
        <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
          7-Day Occupancy History
        </Typography>

        {history.length === 0 ? (
          <Typography>No occupancy history available yet.</Typography>
        ) : (
          // Shorter chart on phones
          <Box sx={{ width: "100%", height: { xs: 260, md: 350 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                {/* Show MM-DD only, so labels fit */}
                <XAxis dataKey="snapshot_date" fontSize={12} tickFormatter={(d) => String(d).slice(5)} />
                <YAxis width={30} fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="occupied_locations" name="Occupied" stroke="#dc2626" strokeWidth={2} />
                <Line type="monotone" dataKey="free_locations" name="Free" stroke="#16a34a" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default AuditorDashboard;