import { create } from "zustand";

interface MonthlyTotal {
  month: string,
  amount: number,
}

interface MonthsState {
  expMonths: MonthlyTotal[],
  incMonths: MonthlyTotal[],
  currentExpMonth: number,
  currentIncMonth: number,
  setExpMonths: (months: MonthlyTotal[]) => void,
  setIncMonths: (months: MonthlyTotal[]) => void,
  setCurrentExpMonth: (month: number) => void,
  setCurrentIncMonth: (month: number) => void,
}

export const useMonthsStore = create<MonthsState>((set) => ({
  expMonths: [],
  incMonths: [],
  currentExpMonth: 0,
  currentIncMonth: 0,

  setExpMonths: (months) => {
    set({ expMonths: months })
  },

  setIncMonths: (months) => {
    set({ incMonths: months })
  },

  setCurrentExpMonth: (month) => {
    set({ currentExpMonth: month })
  },

  setCurrentIncMonth: (month) => {
    set({ currentIncMonth: month })
  },
}));
