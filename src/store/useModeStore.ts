import { create } from "zustand";

interface ModeState {
  mode: string | null,
  changeMode: (mode: "exp" | "inc") => void;
}

export const useModeStore = create<ModeState>((set) => ({
  mode: localStorage.getItem("mode") || "exp",
  changeMode: (mode: "exp" | "inc") => {
    localStorage.setItem("mode", mode);
    set({ mode, });
  }
}));
