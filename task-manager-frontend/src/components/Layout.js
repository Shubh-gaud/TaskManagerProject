import { Box } from "@mui/material";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  const drawerWidth = 240;

  return (
    <Box sx={{ display: "flex", bgcolor: "#f8fafc" }}>
      
      {/* Sidebar */}
      <Sidebar drawerWidth={drawerWidth} />

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          p: 4,
          minHeight: "100vh"
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default Layout;