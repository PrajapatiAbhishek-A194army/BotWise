
import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

function GuestRoute({ children }) {
  const authStatus = useAuthStore((state) => state.authStatus);
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.authError);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  // Wait until authentication verification is complete.
  if (!isInitialized || authStatus === "checking") {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Checking authentication...
      </div>
    );
  }

  // Handle authentication verification errors.
  if (authStatus === "error") {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <p>{authError || "Unable to verify your session."}</p>

        <button
          onClick={initializeAuth}
          disabled={isLoading}
        >
          {isLoading ? "Checking..." : "Try again"}
        </button>
      </div>
    );
  }

  // Redirect authenticated users away from guest pages.
  if (authStatus === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default GuestRoute;
