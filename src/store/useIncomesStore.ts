import { create } from "zustand";
import api from "../lib/axios.ts";
import { type IncomeOut } from "../types/incomes.ts";

interface IncomesState {
  incomes: IncomeOut[],
  loading: boolean,
  error: string | null,
  fetchIncomes: () => Promise<IncomeOut[]>,
  addIncome: (amount: number, category: string, desc: string) => Promise<void>,
  deleteIncome: (id: number) => Promise<void>,
}

export const useIncomeStore = create<IncomesState>((set, get) => ({
  incomes: [],
  loading: false,
  error: null,

  fetchIncomes: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/incomes");
      set({ incomes: res.data, loading: false });
      return res.data;
    } catch (err) {
      set({ error: "Could not load incomes", loading: false });
    }
  },

  addIncome: async (amount, category, desc) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/incomes", { amount, category, desc });
      set({ incomes: [...get().incomes, res.data], loading: false });
    } catch (err) {
      set({ error: "Could not add income" });
      throw err;
    }
  },

  deleteIncome: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/incomes/${id}`);
      set({ incomes: get().incomes.filter((e) => e.id !== id), loading: false });
    } catch (err) {
      set({ error: "Could not delete income" });
      throw err;
    }
  },
}));
