
import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

// Controls route access based on the user's authentication status.
function AuthRoute({ children, access }) {
  // Reads the current authentication status.
  const authStatus = useAuthStore((state) => state.authStatus);

  // Checks whether initial authentication verification is complete.
  const isInitialized = useAuthStore((state) => state.isInitialized);

  // Tracks whether authentication verification is running.
  const isLoading = useAuthStore((state) => state.isLoading);

  // Stores any authentication verification error.
  const authError = useAuthStore((state) => state.authError);

  // Retries authentication verification after an error.
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  // Waits until authentication verification is complete.
  if (!isInitialized || authStatus === "checking") {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Checking authentication...
      </div>
    );
  }

  // Displays an error and allows the user to retry verification.
  if (authStatus === "error") {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <p>{authError || "Unable to verify your session."}</p>

        <button onClick={initializeAuth} disabled={isLoading}>
          {isLoading ? "Checking..." : "Try again"}
        </button>
      </div>
    );
  }

  // Determines whether the user is currently authenticated.
  const isAuthenticated = authStatus === "authenticated";

  // Redirects unauthenticated users away from protected routes.
  if (access === "private" && !isAuthenticated) {
    return <Navigate to="/company/login" replace />;
  }

  // Redirects authenticated users away from guest routes.
  if (access === "guest" && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Renders the requested page when access is permitted.
  return children;
}

export default AuthRoute;
