import { create } from "zustand";

export type Win = {
    id: string;
    title: string;
    x: number;
    y: number;
    width: number;
    height: number;
    z: number;
    minimised: boolean;
};

type Store = {
    windows: Win[];
    open: (id: string, title: string) => void;
    close: (id: string) => void;
    focus: (id: string) => void;
    update: (id: string, changes: Partial<Win>) => void;
    fitAll: () => void;
};

const topZ = (w: Win[]) => Math.max(0, ...w.map((x) => x.z)) + 1;

// Shrink and move a window so it stays fully on screen.
const fit = (w: Win): Win => {
  const width = Math.min(w.width, window.innerWidth);
  const height = Math.min(w.height, window.innerHeight);
  return {
    ...w, width, height,
    x: Math.max(0, Math.min(w.x, window.innerWidth - width)),
    y: Math.max(0, Math.min(w.y, window.innerHeight - height)),
  };
};

export const useWindows = create<Store>()((set, get) => ({
  windows: [],
  open: (id, title) => {
    // Already open? Bring it back instead of opening a copy.
    if (get().windows.some((w) => w.id === id)) return get().focus(id);
    set((s) => {
      const offset = s.windows.length * 32;
      return { windows: [...s.windows, fit({
        id, title, x: 120 + offset, y: 60 + offset,
        width: 720, height: 480, z: topZ(s.windows), minimised: false,
      })] };
    });
  },
  close: (id) => set((s) => ({ windows: s.windows.filter((w) => w.id !== id) })),
  focus: (id) => set((s) => ({
    windows: s.windows.map((w) =>
      w.id === id ? { ...w, z: topZ(s.windows), minimised: false } : w),
  })),
  update: (id, changes) => set((s) => ({
    windows: s.windows.map((w) => (w.id === id ? { ...w, ...changes } : w)),
  })),
  fitAll: () => set((s) => ({ windows: s.windows.map(fit) })),
}));