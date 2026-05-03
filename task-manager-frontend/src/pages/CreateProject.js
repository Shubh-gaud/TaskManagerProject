import { useState } from "react";
import API from "../services/api";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  Alert,
  Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function CreateProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleCreate = async () => {
    if (!name.trim()) {
      setError("Project name is required");
      return;
    }

    try {
      await API.post("/projects", { name, description });
      nav("/projects"); // redirect after success
    } catch {
      setError("Failed to create project");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f8fafc"
      }}
    >
      <Card
        sx={{
          width: 420,
          p: 4,
          borderRadius: 3,
          boxShadow: 3
        }}
      >
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Create Project
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Button
            variant="contained"
            size="large"
            onClick={handleCreate}
            disabled={!name.trim()}
          >
            Create Project
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}

export default CreateProject;