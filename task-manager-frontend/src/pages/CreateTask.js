import { useState } from "react";
import API from "../services/api";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Card,
  Stack,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function CreateTask() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");

  const nav = useNavigate();

  const handleCreate = async () => {
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      await API.post("/tasks", { title, status });
      nav("/tasks"); // redirect after create
    } catch {
      setError("Failed to create task");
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
          Create Task
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
          >
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Complete">Complete</MenuItem>
          </TextField>

          {error && <Alert severity="error">{error}</Alert>}

          <Button
            variant="contained"
            size="large"
            onClick={handleCreate}
            disabled={!title.trim()}
          >
            Create Task
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}

export default CreateTask;