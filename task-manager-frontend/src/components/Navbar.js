import { AppBar, Toolbar, Typography, Box } from "@mui/material";

function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: "#ffffff",
        color: "#111",
        borderBottom: "1px solid #e5e7eb"
      }}
    >
      <Toolbar>
        <Typography variant="h6" fontWeight="bold">
          Task Manager
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="body2" color="text.secondary">
          Welcome 👋
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;