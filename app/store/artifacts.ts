import { create } from 'zustand';

interface ArtifactsState {
  isOpen: boolean;
  codeContent: string;
  viewMode: 'html' | 'svg' | 'react';
  open: (content: string, mode: 'html' | 'svg' | 'react') => void;
  close: () => void;
  updateContent: (content: string) => void;
}

export const useArtifactsStore = create<ArtifactsState>((set) => ({
  isOpen: false,
  codeContent: '',
  viewMode: 'html',
  open: (content, mode) => set({ isOpen: true, codeContent: content, viewMode: mode }),
  close: () => set({ isOpen: false, codeContent: '', viewMode: 'html' }),
  updateContent: (content) => set({ codeContent: content }),
}));