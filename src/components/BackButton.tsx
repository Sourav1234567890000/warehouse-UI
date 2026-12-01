import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

// Reusable button that returns to the home page
function BackButton() {
  const navigate = useNavigate();

  return (
    <Button type="button" variant="outlined" onClick={() => navigate("/")}>
      ← Back
    </Button>
  );
}

export default BackButton;