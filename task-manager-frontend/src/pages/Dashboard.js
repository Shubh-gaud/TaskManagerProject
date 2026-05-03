import { useEffect, useState } from "react";
import API from "../services/api";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Alert
} from "@mui/material";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch(() => setError("Failed to load tasks"))
      .finally(() => setLoading(false));
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Complete").length;
  const pending = total - completed;

  return (
    <Box sx={{ p: 4, bgcolor: "#f8fafc", minHeight: "100vh" }}>
      <Box maxWidth="1100px" mx="auto">

        {/* Header */}
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Dashboard
        </Typography>

        {/* 🔥 Summary Cards */}
        <Grid container spacing={2} mb={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, borderRadius: 3 }}>
              <Typography color="text.secondary">Total Tasks</Typography>
              <Typography variant="h5" fontWeight="bold">{total}</Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, borderRadius: 3 }}>
              <Typography color="text.secondary">Completed</Typography>
              <Typography variant="h5" fontWeight="bold" color="green">
                {completed}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, borderRadius: 3 }}>
              <Typography color="text.secondary">Pending</Typography>
              <Typography variant="h5" fontWeight="bold" color="orange">
                {pending}
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Content */}
        {loading ? (
          <Box display="flex" justifyContent="center" mt={5}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <Grid container spacing={3}>
            {tasks.map((task) => (
              <Grid item xs={12} sm={6} md={4} key={task.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 2,
                    transition: "0.2s",
                    "&:hover": {
                      boxShadow: 6,
                      transform: "translateY(-3px)"
                    }
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" fontWeight={600}>
                      {task.title}
                    </Typography>

                    <Chip
                      label={task.status}
                      color={
                        task.status === "Complete" ? "success" : "warning"
                      }
                      sx={{ mt: 2 }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
}

export default Dashboard;