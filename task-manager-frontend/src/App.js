import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CreateTask from "./pages/CreateTask";
import CreateProject from "./pages/CreateProject";

import Layout from "./components/Layout";

import { Alert, Box } from "@mui/material";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box m={4}>
          <Alert severity="error">
            {this.state.error?.toString()}
          </Alert>
        </Box>
      );
    }
    return this.props.children;
  }
}

/* 🔐 Protected Layout */
function PrivateLayout() {
  const isAuth = !!localStorage.getItem("token");

  if (!isAuth) {
    return <Navigate to="/" replace />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

function App() {
  const isAuth = !!localStorage.getItem("token");

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>

          {/* 🔓 Public Routes */}
          <Route
            path="/"
            element={isAuth ? <Navigate to="/dashboard" /> : <Login />}
          />

          <Route
            path="/signup"
            element={isAuth ? <Navigate to="/dashboard" /> : <Signup />}
          />

          {/* 🔐 Protected Routes */}
          <Route element={<PrivateLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/create-task" element={<CreateTask />} />
            <Route path="/create-project" element={<CreateProject />} />
          </Route>

          {/* 🔁 Catch all */}
          <Route
            path="*"
            element={
              isAuth
                ? <Navigate to="/dashboard" />
                : <Navigate to="/" />
            }
          />

        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;