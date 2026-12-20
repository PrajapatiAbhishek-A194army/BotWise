import { useEffect, useRef } from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";

import CompanyRegister from "./pages/CompanyRegistration";
import Login from "./pages/Login";
import HomePage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import useAuthStore from "./store/authStore";

import GuestRoute from "./components/GuestRoute";
function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  const initializationStarted = useRef(false);

  useEffect(() => {
    // Avoid duplicate initialization in React StrictMode.
    if (!initializationStarted.current) {
      initializationStarted.current = true;
      initializeAuth();
    }
  }, [initializeAuth]);

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/company/register"
          element={
            <GuestRoute>
              <CompanyRegister />
            </GuestRoute>
          }
        />

        <Route
          path="/company/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<HomePage />} />
      </Routes>
    </MotionConfig>
  );
}

export default App;
