import { createPersistStore } from "../utils/store";
import { StoreKey } from "../constant";

export type ViewMode = "html" | "svg" | "react";

export interface ArtifactsState {
  isOpen: boolean;
  codeContent: string;
  viewMode: ViewMode;
  language: string;
}

const DEFAULT_ARTIFACTS_STATE: ArtifactsState = {
  isOpen: false,
  codeContent: "",
  viewMode: "html",
  language: "",
};

export const useArtifactsStore = createPersistStore(
  DEFAULT_ARTIFACTS_STATE,
  (set, get) => ({
    open(codeContent: string, language: string) {
      let viewMode: ViewMode = "html";
      const languageLower = language.toLowerCase();
      
      if (languageLower.includes("svg")) {
        viewMode = "svg";
      } else if (languageLower.includes("react") || languageLower.includes("jsx") || languageLower.includes("tsx")) {
        viewMode = "react";
      }
      
      set({
        isOpen: true,
        codeContent: codeContent || "",
        viewMode,
        language: language || "",
      });
    },
    
    close() {
      set({ isOpen: false });
    },
    
    updateCodeContent(codeContent: string) {
      set({ codeContent: codeContent || "" });
    },
    
    setViewMode(viewMode: ViewMode) {
      set({ viewMode });
    },
  }),
  {
    name: StoreKey.Artifacts,
  },
);