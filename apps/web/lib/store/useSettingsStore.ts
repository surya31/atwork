"use client";

import { create } from "zustand";

interface SettingsState {
  speechEnabled: boolean;
  translationHints: boolean;
  toggleSpeech: () => void;
  toggleHints: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  speechEnabled: true,
  translationHints: true,
  toggleSpeech: () => set((state) => ({ speechEnabled: !state.speechEnabled })),
  toggleHints: () => set((state) => ({ translationHints: !state.translationHints }))
}));
