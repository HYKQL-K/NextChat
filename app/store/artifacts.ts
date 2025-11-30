import { create } from "zustand";

export type ViewMode = "desktop" | "mobile";

interface ArtifactsState {
  isOpen: boolean;
  codeContent: string;
  viewMode: ViewMode;
  open: (code: string) => void;
  close: () => void;
  setViewMode: (mode: ViewMode) => void;
  updateCode: (code: string) => void;
}

export const useArtifactsStore = create<ArtifactsState>((set) => ({
  isOpen: false,
  codeContent: "",
  viewMode: "desktop",
  
  open: (code: string) => set({ isOpen: true, codeContent: code }),
  close: () => set({ isOpen: false, codeContent: "" }),
  setViewMode: (mode: ViewMode) => set({ viewMode: mode }),
  updateCode: (code: string) => set({ codeContent: code }),
}));