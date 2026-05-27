import { create } from "zustand";

export interface WallpaperItem {
  id: string;
  prompt: string;
  url: string;
  thumbnailUrl: string;
  seed: number;
  style?: string;
  createdAt: number;
  isFavorite?: boolean;
  isDownloaded?: boolean;
}

interface AuraState {
  generated: WallpaperItem[];
  addGenerated: (item: WallpaperItem) => void;

  favorites: WallpaperItem[];
  toggleFavorite: (item: WallpaperItem) => void;
  isFavorite: (id: string) => boolean;

  isGenerating: boolean;
  setGenerating: (v: boolean) => void;

  activePreset: string | null;
  setActivePreset: (id: string | null) => void;

  activeResolution: string;
  setActiveResolution: (id: string) => void;

  dailyDropSeen: string | null;
  setDailyDropSeen: (date: string) => void;
}

export const useAuraStore = create<AuraState>((set, get) => ({
  generated: [],
  addGenerated: (item) =>
    set((state) => ({
      generated: [item, ...state.generated].slice(0, 100),
    })),

  favorites: [],
  toggleFavorite: (item) => {
    const exists = get().favorites.some((f) => f.id === item.id);
    if (exists) {
      set((state) => ({ favorites: state.favorites.filter((f) => f.id !== item.id) }));
    } else {
      set((state) => ({ favorites: [item, ...state.favorites] }));
    }
  },
  isFavorite: (id) => get().favorites.some((f) => f.id === id),

  isGenerating: false,
  setGenerating: (v) => set({ isGenerating: v }),

  activePreset: null,
  setActivePreset: (id) => set({ activePreset: id }),

  activeResolution: "portrait",
  setActiveResolution: (id) => set({ activeResolution: id }),

  dailyDropSeen: null,
  setDailyDropSeen: (date) => set({ dailyDropSeen: date }),
}));
