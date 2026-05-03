import { useEffect, useState } from "react";
import API from "../services/api";
import {
  Box,
  Typography,
  Alert,
  CircularProgress,
  Card,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔥 Edit states
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [editName, setEditName] = useState("");

  const fetchProjects = () => {
    setLoading(true);
    setError("");

    API.get("/projects")
      .then((res) => setProjects(res.data))
      .catch(() =>
        setError("Error fetching projects. Please try again.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 🔥 Delete
  const handleDelete = async (id) => {
    try {
      await API.delete(`/projects/${id}`);
      fetchProjects();
    } catch {
      setError("Failed to delete project");
    }
  };

  // 🔥 Open edit modal
  const handleEditClick = (project) => {
    setSelectedProject(project);
    setEditName(project.name);
    setOpenEdit(true);
  };

  // 🔥 Update project
  const handleUpdate = async () => {
    if (!editName.trim()) return;

    try {
      await API.put(`/projects/${selectedProject.id}`, {
        ...selectedProject,
        name: editName
      });

      setOpenEdit(false);
      fetchProjects();
    } catch {
      setError("Failed to update project");
    }
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#f8fafc", minHeight: "100vh" }}>
      <Box maxWidth="900px" mx="auto">
        
        {/* Header */}
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Projects
        </Typography>

        {/* Content */}
        {loading ? (
          <Box display="flex" justifyContent="center" mt={5}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <Stack spacing={2}>
            {projects.length === 0 ? (
              <Typography color="text.secondary">
                No projects yet 🚀
              </Typography>
            ) : (
              projects.map((p) => (
                <Card
                  key={p.id}
                  sx={{
                    borderRadius: 3,
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "0.2s",
                    "&:hover": {
                      boxShadow: 6,
                      transform: "translateY(-2px)"
                    }
                  }}
                >
                  {/* Left */}
                  <Box>
                    <Typography variant="h6" fontWeight={600}>
                      {p.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Project workspace
                    </Typography>
                  </Box>

                  {/* Right */}
                  <Box display="flex" gap={1}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => handleEditClick(p)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </Card>
              ))
            )}
          </Stack>
        )}

        {/* 🔥 Edit Dialog */}
        <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
          <DialogTitle>Edit Project</DialogTitle>

          <DialogContent>
            <TextField
              fullWidth
              label="Project Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              sx={{ mt: 2 }}
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleUpdate}>
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}

export default Projects;