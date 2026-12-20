import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

function GuestRoute({ children }) {
  const authStatus = useAuthStore((state) => state.authStatus);
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const authError = useAuthStore((state) => state.authError);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  // Wait until authentication is checked.
  if (!isInitialized) {
    return <div>Checking authentication...</div>;
  }

  // If authentication verification fails due to a server/network issue.
  if (authStatus === "error") {
    return (
      <div>
        <p>{authError || "Unable to verify your session."}</p>
        <button onClick={initializeAuth}>Try again</button>
      </div>
    );
  }

  // Already authenticated users should not see guest pages.
  if (authStatus === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default GuestRoute;