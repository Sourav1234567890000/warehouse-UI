import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Paper,
    TextField,
} from "@mui/material";

import { loginUser, getCurrentUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event: React.FormEvent) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            console.log("Step 1: Requesting JWT tokens");

            const tokens = await loginUser({ username, password });

            console.log("Step 2: JWT received successfully");

            const user = await getCurrentUser(tokens.access);

            console.log("Step 3: User profile received successfully");

            localStorage.setItem("accessToken", tokens.access);
            localStorage.setItem("refreshToken", tokens.refresh);
            localStorage.setItem("user", JSON.stringify(user));

            setUser(user);
            navigate("/");
        } catch (error) {
            console.error("Login error:", error);
            setError("Login failed. Check browser console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="xs">
            <Paper elevation={3} sx={{ mt: 12, p: 4 }}>
                <h1 style={{ textAlign: "center", fontSize: "1.5rem" }}>
                    Warehouse Management
                </h1>

                <p style={{ textAlign: "center", color: "#666", fontSize: "0.875rem" }}>
                    Sign in to continue
                </p>

                <Box component="form" onSubmit={handleLogin} sx={{ mt: 3 }}>
                    <TextField
                        label="Username"
                        fullWidth
                        required
                        margin="normal"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />

                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        required
                        margin="normal"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />

                    {error && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3 }}
                    >
                        {loading ? <CircularProgress size={24} /> : "Login"}
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}

export default Login;