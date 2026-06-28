import { create } from "zustand";
import api from "../lib/axios.ts";
import { type ExpenseOut } from "../types/expenses.ts";

interface ExpensesState {
  expenses: ExpenseOut[],
  loading: boolean,
  error: string | null,
  fetchExpenses: () => Promise<ExpenseOut[]>,
  addExpense: (amount: number, category: string, desc: string) => Promise<void>,
  deleteExpense: (id: number) => Promise<void>,
}

export const useExpenseStore = create<ExpensesState>((set, get) => ({
  expenses: [],
  loading: false,
  error: null,

  fetchExpenses: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/expenses");
      set({ expenses: res.data, loading: false });
      return res.data;
    } catch (err) {
      set({ error: "Could not load expenses", loading: false });
    }
  },

  addExpense: async (amount, category, desc) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/expenses", { amount, category, desc });
      set({ expenses: [...get().expenses, res.data], loading: false });
    } catch (err) {
      set({ error: "Could not add expense" });
      throw err;
    }
  },

  deleteExpense: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/expenses/${id}`);
      set({ expenses: get().expenses.filter((e) => e.id !== id), loading: false });
    } catch (err) {
      set({ error: "Could not delete expense" });
      throw err;
    }
  },
}));
