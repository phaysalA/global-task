import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/lib/storageKeys';

type SettingsStoreState = {
  theme: 'light' | 'dark';
  currency: string;
};

type SettingsStoreActions = {
  setTheme: (theme: 'light' | 'dark') => void;
  setCurrency: (currency: string) => void;
};

type SettingsStore = SettingsStoreState & SettingsStoreActions;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      // State
      theme: 'light',
      currency: 'USD',

      // Actions
      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: STORAGE_KEYS.SETTINGS,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        theme: state.theme,
        currency: state.currency,
      }),
    }
  )
);
