import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import TaskIcon from "@mui/icons-material/Task";
import FolderIcon from "@mui/icons-material/Folder";
import AddBoxIcon from "@mui/icons-material/AddBox";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { path: "/create-task", label: "Add Task", icon: <TaskIcon /> },
  { path: "/projects", label: "Projects", icon: <FolderIcon /> },
  { path: "/create-project", label: "Add Project", icon: <AddBoxIcon /> },
];

function Sidebar({ drawerWidth = 240 }) {
  const nav = useNavigate();
  const location = useLocation();

  // 🔥 Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove auth
    nav("/"); // redirect to login
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          bgcolor: "#0f172a",
          color: "#fff",
          borderRight: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }
      }}
    >
      {/* Top Section */}
      <Box>
        {/* Logo */}
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight="bold">
            Task Manager
          </Typography>
        </Box>

        {/* Menu */}
        <List>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <ListItemButton
                key={item.path}
                onClick={() => nav(item.path)}
                sx={{
                  mx: 1,
                  mb: 0.5,
                  borderRadius: 2,
                  bgcolor: isActive ? "#3b82f6" : "transparent",
                  "&:hover": {
                    bgcolor: isActive ? "#3b82f6" : "#1e293b"
                  }
                }}
              >
                <ListItemIcon sx={{ color: "#fff", minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>

                <ListItemText primary={item.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      {/* 🔥 Logout Bottom */}
      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            "&:hover": {
              bgcolor: "#1e293b"
            }
          }}
        >
          <ListItemIcon sx={{ color: "#fff", minWidth: 36 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}

export default Sidebar;