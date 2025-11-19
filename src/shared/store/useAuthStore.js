import { create } from "zustand";
import { axiosInstance } from "../utils/axios";
import { toaster } from "../utils/toaster";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isCheckingAuth: true,

  checkAuth: async () => {
    try {
      const response = await axiosInstance.get(`/auth/current-user`);
      set({ authUser: response.data?.info });
    } catch (error) {
      console.error("Auth failed:", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  register: async (data) => {
    set({ isSigningUp: true });
    try {
      const response = await axiosInstance.post(`/auth/register`, data);
      localStorage.setItem("token", response.data.token);
      set({ authUser: response.data.data });
      toaster("success", "User registered successfully!");

      console.log(response);
    } catch (error) {
      console.log(error.response);
      toaster("error", error.response.data.message);
    } finally {
      set({ isSigningUp: false });
    }
  },

  logout: (navigate) => {
    localStorage.removeItem("token");
    set({ authUser: null });
    navigate("/login");
  },

  login: async (data, navigate) => {
    set({ isLoggingIn: true });
    try {
      const response = await axiosInstance.post(`/auth/login`, data);
      localStorage.setItem("token", response.data.token);
      set({ authUser: response.data.data });
      toaster("success", "User logged in successfully!");
      navigate("/");
    } catch (error) {
      toaster("error", error.response.data.message);
    } finally {
      set({ isLoggingIn: false });
    }
  },

  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      await axiosInstance.put(`/auth/update-profile`, data);
      toaster("success", "Profile updated successfully!");
      get().checkAuth();
    } catch (error) {
      console.error("Profile update failed:", error);
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
}));
