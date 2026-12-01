import { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Button,
    CircularProgress,
    Alert,
    LinearProgress,
} from "@mui/material";

import { getShuttleStatus } from "../services/warehouseService";
import type { Shuttle } from "../services/warehouseService";
import BackButton from "../components/BackButton";



function ShuttleStatus() {
    const [shuttles, setShuttles] = useState<Shuttle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchShuttleStatus = async () => {
        try {
            setError("");
            const data = await getShuttleStatus();
            setShuttles(data);
        } catch {
            setError("Unable to fetch shuttle status.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShuttleStatus();
    }, []);

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <BackButton />
            <h1>Shuttle Status</h1>

            <Button variant="contained" onClick={fetchShuttleStatus}>
                Refresh
            </Button>

            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

            {shuttles.map((shuttle) => (
                <Paper key={shuttle.id} sx={{ p: 3, mt: 3, maxWidth: 500 }}>
                    <h2>{shuttle.shuttle_number}</h2>

                    <p>
                        Status: <strong>{shuttle.status}</strong>
                    </p>

                    <p>Battery: {shuttle.battery_level}%</p>

                    <LinearProgress
                        variant="determinate"
                        value={shuttle.battery_level}
                        sx={{ height: 10, borderRadius: 5 }}
                    />
                </Paper>
            ))}
        </Box>
    );
}

export default ShuttleStatus;