import { create } from "zustand";
import api from "../lib/axios.ts";

interface UserState {
  token: string | null,
  email: string | null,
  isAuthenticated: boolean,
  balance: number,
  loading: boolean,
  error: string | null,
  register: (email: string, password: string) => Promise<void>,
  login: (email: string, password: string) => Promise<void>,
  logout: () => void,
  getEmail: () => Promise<string>,
  getBalance: () => Promise<number>,
  changeBalance: (balance: number) => Promise<void>,
}

export const useAuthStore = create<UserState>((set) => ({
  token: localStorage.getItem("access_token"),
  email: null,
  isAuthenticated: !!localStorage.getItem("access_token"),
  balance: 0,
  loading: false,
  error: null,

  register: async (email, password) => {
    set({ loading: true, error: null });
    try {
      await api.post("/register", { email, password });
      set({ loading: false, });
    } catch (err: any) {
      set({
        error: err.response?.data?.detail || "Registration failed",
        loading: false,
      });
      throw err;
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/login", { email, password });
      const token = res.data.token.access_token;
      const balance = res.data.balance;
      localStorage.setItem("access_token", token);
      set({ token, email, isAuthenticated: true, loading: false, balance, });
    } catch (err: any) {
      set({
        error: err.response?.data?.detail || "Invalid email or password",
        loading: false,
      });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem("access_token");
    set({ email: null, token: null, isAuthenticated: false, loading: false, });
  },

  getEmail: async () => {
    set({ loading: true, });
    try {
      const res = await api.get("/user");
      const email = res.data.email;
      set({ email, loading: false, });
      return email;
    } catch (err: any) {
      set({
        error: err.response?.data?.detail || "No user",
        loading: false,
      });
      throw err;
    }
  },

  getBalance: async () => {
    set({ loading: true, });
    try {
      const res = await api.get("/user");
      const balance = res.data.balance;
      set({ balance, loading: false, });
      return balance;
    } catch (err: any) {
      set({
        error: err.response?.data?.detail || "No user",
        loading: false,
      });
      throw err;
    }
  },

  changeBalance: async (balance: number) => {
    set({ loading: true, });
    try {
      const res = await api.patch("/user", { balance });
      const bal = res.data.balance;
      set({ balance: bal, loading: false });
    } catch (err: any) {
      set({
        error: err.response?.data?.detail || "No user",
        loading: false,
      });
      throw err;
    }
  },
}));
