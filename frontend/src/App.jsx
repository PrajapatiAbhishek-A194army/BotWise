import { useEffect, useRef } from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";

import CompanyRegister from "./pages/CompanyRegistration";
import Login from "./pages/Login";
import HomePage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

import useAuthStore from "./store/authStore";
import AuthRoute from "./components/AuthRoute";

function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const initializationStarted = useRef(false);

  useEffect(() => {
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
            <AuthRoute access="guest">
              <CompanyRegister />
            </AuthRoute>
          }
        />

        <Route
          path="/company/login"
          element={
            <AuthRoute access="guest">
              <Login />
            </AuthRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <AuthRoute access="private">
              <Dashboard />
            </AuthRoute>
          }
        />

        <Route path="*" element={<HomePage />} />
      </Routes>
    </MotionConfig>
  );
}

export default App;
