
import { create } from "zustand";
import api from "../services/api";

const useAuthStore = create((set) => ({
  // Authentication information
  user: null,
  company: null,

  authStatus: "checking",
  isInitialized: false,
  isLoading: false,

  authError: null,
  loginResult: null,

  // Login action
  login: async (credentials) => {
    set({
      isLoading: true,
      authError: null,
      loginResult: null,
    });

    try {
      const response = await api.post(
        "/auth/login",
        credentials
      );

      const data = response.data.data;

      // Handle pending and rejected registrations.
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

      // Super Admin uses "admin".
      // Company users use "user".
      const user = data.admin || data.user;

      set({
        user,
        company: data.company || null,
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

  // Restore authentication after browser refresh.
  initializeAuth: async () => {
    set({ isLoading: true, authError: null });

    try {
      const response = await api.get("/auth/me");
      const user = response.data.data.user;

      set({
        user,
        company: null,
        authStatus: "authenticated",
        isInitialized: true,
        isLoading: false,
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
          authError: "Unable to verify authentication. Please try again.",
        });
      }
    }
  },

  // Clear authentication information.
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
