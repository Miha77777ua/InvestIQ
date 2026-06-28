import { create } from "zustand";

interface ValState {
  val: string,
  setVal: (newVal: string) => void,
}

export const useValStore = create<ValState>((set) => ({
  val: "",
  setVal: (newVal) => {
    set({ val: newVal, });
  }
}));
