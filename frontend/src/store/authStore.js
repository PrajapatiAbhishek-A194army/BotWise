
import { create } from "zustand";
import api from "../services/api";

const useAuthStore = create((set) => ({
  user: null,
  company: null,

  authStatus: "checking",
  isInitialized: false,
  isLoading: false,

  authError: null,
  loginResult: null,

  // Login with company admin, employee, or super admin credentials.
  login: async (credentials) => {
    set({
      isLoading: true,
      authError: null,
      loginResult: null,
    });

    try {
      const response = await api.post("/auth/login", credentials);
      const data = response.data.data;

      // Pending or rejected registrations do not receive an authenticated session.
      if (data.loginStatus !== "APPROVED") {
        set({
          user: null,
          company: null,
          authStatus: "unauthenticated",
          isInitialized: true,
          isLoading: false,
          loginResult: data,
        });

        return {
          success: false,
          loginStatus: data.loginStatus,
          message: data.message,
          registrationRemark: data.registrationRemark,
        };
      }

      const user = data.admin || data.user;
      const company = data.company || null;

      set({
        user,
        company,
        authStatus: "authenticated",
        isInitialized: true,
        isLoading: false,
        authError: null,
        loginResult: null,
      });

      return {
        success: true,
        loginStatus: data.loginStatus,
        message: data.message,
        user,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Unable to log in. Please try again.";

      set({
        user: null,
        company: null,
        authStatus: "unauthenticated",
        isInitialized: true,
        isLoading: false,
        authError: message,
      });

      return {
        success: false,
        message,
      };
    }
  },

  // Restore the existing session using the HttpOnly authentication cookie.
  initializeAuth: async () => {
    set({
      authStatus: "checking",
      isLoading: true,
      authError: null,
    });

    try {
      const response = await api.get("/auth/me");

      const data = response.data.data;

      set({
        user: data.user,
        company: data.company || null,
        authStatus: "authenticated",
        isInitialized: true,
        isLoading: false,
        authError: null,
      });
    } catch (error) {
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        set({
          user: null,
          company: null,
          authStatus: "unauthenticated",
          isInitialized: true,
          isLoading: false,
          authError: null,
        });
      } else {
        set({
          user: null,
          company: null,
          authStatus: "error",
          isInitialized: true,
          isLoading: false,
          authError:
            "Unable to verify authentication. Please try again.",
        });
      }
    }
  },

  clearAuth: () =>
    set({
      user: null,
      company: null,
      authStatus: "unauthenticated",
      isInitialized: true,
      isLoading: false,
      authError: null,
      loginResult: null,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  // Clear local authentication state only after successful server logout.
  logout: async () => {
    try {
      await api.post("/auth/logout");

      set({
        user: null,
        company: null,
        authStatus: "unauthenticated",
        isInitialized: true,
        isLoading: false,
        authError: null,
        loginResult: null,
      });
    } catch (error) {
      set({
        authError:
          error.response?.data?.message ||
          "Unable to log out. Please try again.",
      });

      throw error;
    }
  },
}));

export default useAuthStore;
