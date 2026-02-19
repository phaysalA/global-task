# Project Setup Guide

This guide provides reusable instructions for setting up new React Native Expo projects following this template's architecture.

## Table of Contents

1. [Project Initialization](#project-initialization)
2. [Core Dependencies](#core-dependencies)
3. [Project Structure](#project-structure)
4. [TypeScript Configuration](#typescript-configuration)
5. [State Management (Zustand)](#state-management-zustand)
6. [API Layer Setup](#api-layer-setup)
7. [Design System](#design-system)
8. [Theme System](#theme-system)
9. [Routing & Navigation](#routing--navigation)
10. [Internationalization](#internationalization)
11. [Environment Configuration](#environment-configuration)
12. [Code Quality Tools](#code-quality-tools)

---

## Project Initialization

### 1. Create New Expo Project

```bash
npx create-expo-app@latest my-app --template blank-typescript
cd my-app
```

### 2. Enable New Architecture

Update `app.json`:

```json
{
  "expo": {
    "newArchEnabled": true,
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
```

## Core Dependencies

### Essential Packages

```bash
# Navigation & Routing
npx expo install expo-router react-native-safe-area-context react-native-screens

# State Management
npm install zustand

# API & Data Fetching
npm install @tanstack/react-query axios

# UI & Gestures
npm install react-native-gesture-handler react-native-reanimated
npm install @gorhom/bottom-sheet react-native-modalfy
npm install react-native-keyboard-controller

# Internationalization
npm install i18next react-i18next

# Storage
npx expo install @react-native-async-storage/async-storage expo-secure-store

# Utilities
npm install dayjs use-debounce uuid
npm install banditypes  # Lightweight validation alternative to zod

# Development
npm install -D typescript @types/react @types/react-native
npm install -D prettier eslint eslint-config-expo
npm install -D openapi-typescript  # For API type generation
```

### Optional but Recommended

```bash
# Analytics
npm install posthog-react-native

# Error Tracking
npm install @sentry/react-native

# Fonts
npx expo install expo-font @expo-google-fonts/plus-jakarta-sans

# Additional Expo Modules
npx expo install expo-localization expo-haptics expo-linking
```

## Project Structure

Create the following directory structure:

```
project-root/
├── api/                          # API layer
│   ├── hooks/                    # React Query hooks organized by domain
│   │   ├── accounts/
│   │   ├── analytics/
│   │   └── users/
│   ├── transformers/             # Data transformation functions
│   ├── axios.ts                  # Axios instance configuration
│   ├── queryClient.ts            # React Query client setup
│   ├── queryKey.ts               # Centralized query key factory
│   ├── sdk.ts                    # Auto-generated API SDK
│   └── oas.types.ts              # Auto-generated OpenAPI types
├── app/                          # Expo Router file-based routing
│   ├── (tabs)/                   # Tab navigation group
│   ├── _layout.tsx               # Root layout with providers
│   └── index.tsx                 # Entry screen
├── components/
│   ├── design-system/            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Text.tsx
│   │   ├── Input.tsx
│   │   └── index.ts              # Barrel export
│   ├── modals/                   # Modal components
│   ├── modules/                  # Feature-specific components
│   ├── theme/                    # Theme system
│   │   ├── Colors.ts
│   │   ├── ThemeProvider.tsx
│   │   └── useThemeStyle.ts
│   ├── AppProviders.tsx          # All context providers
│   └── ErrorBoundary.tsx
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions
│   ├── env.ts                    # Environment variable validation
│   ├── storageKeys.ts            # AsyncStorage key constants
│   ├── formatMoney.ts
│   └── date.ts
├── locales/                      # i18n translation files
│   ├── en.json
│   └── vi.json
├── zustand/                      # Zustand stores
│   ├── settings.ts
│   ├── monthYear.ts
│   └── language.ts
├── constants/                    # App constants
├── .env.example                  # Environment variables template
├── app.json                      # Expo configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

## TypeScript Configuration

Create `tsconfig.json`:

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./*"]
    },
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "skipLibCheck": true
  },
  "include": ["**/*.ts", "**/*.tsx", ".expo/types/**/*.ts", "expo-env.d.ts"],
  "exclude": ["node_modules"]
}
```

Add path alias to `babel.config.js`:

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@": "./",
          },
        },
      ],
      "react-native-reanimated/plugin", // Must be last
    ],
  };
};
```

## State Management (Zustand)

### Store Pattern

Create stores in `zustand/` directory following this pattern:

```typescript
// zustand/settings.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { STORAGE_KEYS } from "@/lib/storageKeys";

type SettingsStoreState = {
  theme: "light" | "dark";
  currency: string;
};

type SettingsStoreActions = {
  setTheme: (theme: "light" | "dark") => void;
  setCurrency: (currency: string) => void;
};

type SettingsStore = SettingsStoreState & SettingsStoreActions;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      // State
      theme: "light",
      currency: "USD",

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
    },
  ),
);
```

### Storage Keys

Create `lib/storageKeys.ts`:

```typescript
export const STORAGE_KEYS = {
  SETTINGS: "settings-storage",
  LANGUAGE: "language-storage",
  USER_PREFERENCES: "user-preferences-storage",
} as const;
```

### Key Principles

- Separate state and actions with TypeScript types
- Use `persist` middleware for data that needs to survive app restarts
- Use `partialize` to control what gets persisted
- Store keys in centralized constants file
- Keep stores focused on single domains

## API Layer Setup

### 1. Axios Instance Configuration

Create `api/axios.ts`:

```typescript
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { getCalendars, getLocales } from "expo-localization";

import env from "@/lib/env";
import { STORAGE_KEYS } from "@/lib/storageKeys";

export const API_BASE_URL = env.API_URL;
const FIFTEEN_SECONDS = 15_000;

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: FIFTEEN_SECONDS,
});

axiosInstance.interceptors.request.use(async (config) => {
  // Add auth token
  const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Add locale headers
  const language = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
  config.headers["Accept-Language"] = language || getLocales()[0].languageCode;
  config.headers["x-tz"] = getCalendars()[0].timeZone;

  return config;
});

export default axiosInstance;
```

### 2. React Query Client Setup

Create `api/queryClient.ts`:

```typescript
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

const handleAuthError = (error: AxiosError) => {
  if (error.response?.status === 401 || error.response?.status === 403) {
    // Handle auth errors (sign out, redirect, etc.)
  }
};

const DEFAULT_RETRY_COUNT = 3;

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof AxiosError) {
        handleAuthError(error);
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      if (error instanceof AxiosError) {
        handleAuthError(error);
      }
    },
  }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (!(error instanceof AxiosError)) {
          return failureCount < DEFAULT_RETRY_COUNT;
        }

        const status = error?.response?.status;
        // Don't retry on 4xx client errors
        if (status && status >= 400 && status < 500) {
          return false;
        }
        // Retry on 5xx server errors or network errors
        return failureCount < DEFAULT_RETRY_COUNT;
      },
    },
  },
});
```

### 3. Query Key Factory

Create `api/queryKey.ts`:

```typescript
export const useQueryKeys = () => ({
  user: {
    all: ["user"] as const,
    detail: (id: string) => ["user", id] as const,
    profile: () => ["user", "profile"] as const,
  },
  account: {
    all: ["account"] as const,
    list: (filters: { budgetId: string; includeDeleted?: boolean }) =>
      ["account", "list", filters] as const,
    detail: (id: string) => ["account", id] as const,
  },
  transaction: {
    all: ["transaction"] as const,
    list: (filters: Record<string, unknown>) =>
      ["transaction", "list", filters] as const,
    detail: (id: string) => ["transaction", id] as const,
  },
});
```

### 4. API Hook Pattern

Create hooks in `api/hooks/` organized by domain:

```typescript
// api/hooks/accounts/useAccounts.ts
import { useQuery } from "@tanstack/react-query";

import { useQueryKeys } from "@/api/queryKey";
import { sdk } from "@/api/sdk";
import { accountTransformer } from "@/api/transformers/accounts";

const FIVE_MINUTES_IN_MS = 5 * 60 * 1000;

export const useAccounts = (budgetId: string, enabled = true) => {
  const { account } = useQueryKeys();

  return useQuery({
    queryKey: account.list({ budgetId }),
    queryFn: async () => {
      const result = await sdk.getAccounts({ query: { budgetId } });
      return result.data;
    },
    select: (data) => data.map(accountTransformer),
    staleTime: FIVE_MINUTES_IN_MS,
    enabled: budgetId !== "" && enabled,
  });
};
```

### 5. Data Transformers

Create transformers in `api/transformers/`:

```typescript
// api/transformers/accounts.ts
import type { Account, AccountDTO } from "@/api/oas.types";

export const accountTransformer = (dto: AccountDTO): Account => ({
  id: dto.id,
  name: dto.name,
  balance: dto.balance / 100, // Convert cents to dollars
  createdAt: new Date(dto.created_at),
  updatedAt: new Date(dto.updated_at),
});
```

### 6. OpenAPI Type Generation (Optional)

If you have an OpenAPI spec, add to `package.json`:

```json
{
  "scripts": {
    "generate:types": "openapi-typescript docs/oas.json -o api/oas.types.ts"
  }
}
```

## Design System

### 1. Base Text Component

Create `components/design-system/Text.tsx`:

```typescript
import React from 'react';
import { Text as RNText, StyleSheet, type TextProps } from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';

export const fontFamily = {
  regular: 'PlusJakartaSans-Regular',
  medium: 'PlusJakartaSans-Medium',
  semiBold: 'PlusJakartaSans-SemiBold',
  bold: 'PlusJakartaSans-Bold',
};

export const Typography = StyleSheet.create({
  Display: {
    fontFamily: fontFamily.bold,
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.5,
  },
  H1: {
    fontFamily: fontFamily.semiBold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.25,
  },
  H2: {
    fontFamily: fontFamily.semiBold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  H3: {
    fontFamily: fontFamily.medium,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.15,
  },
  Subtitle1: {
    fontFamily: fontFamily.medium,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.05,
  },
  Body1: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  Body2: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  Caption1: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
});

export type TextType = keyof typeof Typography;

type AppTextProps = TextProps & {
  type: TextType;
};

const AppText = React.forwardRef<RNText, AppTextProps>(
  function AppText({ style, type, ...rest }, ref) {
    const { c } = useThemeStyle();

    return (
      <RNText
        ref={ref}
        style={[Typography[type], { color: c.textPrimary }, style]}
        {...rest}
      />
    );
  }
);

export const Text = {
  Display: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Display" />
  )),
  H1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="H1" />
  )),
  H2: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="H2" />
  )),
  Body1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Body1" />
  )),
  Body2: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Body2" />
  )),
  Caption1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Caption1" />
  )),
} satisfies Record<TextType, React.FC<TextProps>>;
```

### 2. Button Component

Create `components/design-system/Button.tsx`:

```typescript
import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  type TouchableOpacityProps,
} from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';
import { Text } from './Text';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large';

type ButtonProps = TouchableOpacityProps & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
};

export const Button = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  children,
  style,
  ...rest
}: ButtonProps) => {
  const { c } = useThemeStyle();

  const variantStyles = {
    primary: {
      backgroundColor: c.bgBrandSolid,
      borderWidth: 0,
    },
    secondary: {
      backgroundColor: c.bgBrandSecondary,
      borderWidth: 0,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: c.borderBrand,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderWidth: 0,
    },
  };

  const sizeStyles = {
    small: {
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    medium: {
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    large: {
      paddingVertical: 16,
      paddingHorizontal: 24,
    },
  };

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variantStyles[variant],
        sizeStyles[size],
        disabled && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={c.textPrimaryOnBrand} />
      ) : (
        <Text.Body1 style={{ color: c.textPrimaryOnBrand }}>
          {children}
        </Text.Body1>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
```

### 3. Barrel Export

Create `components/design-system/index.ts`:

```typescript
export { Text } from "./Text";
export { Button } from "./Button";
export { Input } from "./Input";
// ... export all design system components
```

## Theme System

### 1. Color Definitions

Create `components/theme/Colors.ts`:

```typescript
export const colors = {
  base: {
    white: "#ffffff",
    black: "#000000",
    transparent: "rgba(255, 255, 255, 0)",
  },
  primary: {
    50: "#fffbea",
    100: "#fff3bf",
    200: "#f7de7e",
    300: "#ffd43b",
    400: "#f8be35",
    500: "#eab308",
    600: "#c99a02",
    700: "#8f6400",
  },
  secondary: {
    50: "#eaf7ee",
    100: "#c6eace",
    200: "#8fd4a0",
    300: "#68c17f",
    400: "#41b25b",
    500: "#389d4e",
    600: "#2f8240",
    700: "#00492e",
  },
  greyscales: {
    white: "#ffffff",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
  },
  system: {
    success500: "#009e15",
    success50: "#caf2c9",
    alert500: "#ff7926",
    alert50: "#ffeab3",
    error500: "#d2393c",
    error50: "#ffdddd",
  },
} as const;

export const Colors = {
  light: {
    // Text
    textPrimary: colors.greyscales[900],
    textSecondary: colors.greyscales[800],
    textTertiary: colors.greyscales[700],
    textPrimaryOnBrand: colors.base.white,
    textPlaceholder: colors.greyscales[500],
    textDisabled: colors.greyscales[500],
    textError: colors.system.error500,
    textSuccess: colors.system.success500,

    // Background
    bgPrimary: colors.base.white,
    bgSecondary: colors.greyscales[100],
    bgBrandPrimary: colors.primary[50],
    bgBrandSolid: colors.primary[400],
    bgBrandSolidHover: colors.primary[500],
    bgBrandSecondary: colors.secondary[50],
    bgError: colors.system.error50,
    bgSuccess: colors.system.success50,
    bgOverlay: "rgba(0, 0, 0, 0.5)",

    // Border
    borderPrimary: colors.greyscales[300],
    borderSecondary: colors.greyscales[200],
    borderBrand: colors.primary[400],
    borderError: colors.system.error500,

    // Icons
    iconPrimary: colors.greyscales[900],
    iconSecondary: colors.greyscales[600],
    iconOnBrand: colors.base.white,
    iconDisabled: colors.greyscales[400],
  },
  dark: {
    // Mirror light theme or customize for dark mode
    textPrimary: colors.base.white,
    textSecondary: colors.greyscales[300],
    // ... add dark mode colors
  },
};

export type Theme = "light" | "dark";
export type SemanticColor = keyof (typeof Colors)[keyof typeof Colors];
```

### 2. Theme Provider

Create `components/theme/ThemeProvider.tsx`:

```typescript
import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';

type ThemeContextType = {
  isDarkMode: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

### 3. Theme Style Hook

Create `components/theme/useThemeStyle.ts`:

```typescript
import { Colors, type Theme } from "./Colors";
import { useTheme } from "./ThemeProvider";

export const useThemeStyle = () => {
  const { isDarkMode } = useTheme();

  const theme: Theme = isDarkMode ? "dark" : "light";

  return {
    theme,
    c: Colors[theme], // 'c' for colors - short and convenient
  };
};
```

### Usage Example

```typescript
import { View } from 'react-native';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { Text } from '@/components/design-system';

export const MyComponent = () => {
  const { c } = useThemeStyle();

  return (
    <View style={{ backgroundColor: c.bgPrimary }}>
      <Text.H1 style={{ color: c.textPrimary }}>Hello World</Text.H1>
    </View>
  );
};
```

## Routing & Navigation

### 1. App Providers Setup

Create `components/AppProviders.tsx`:

```typescript
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from '@/api/queryClient';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <KeyboardProvider>
              <ThemeProvider>
                {children}
              </ThemeProvider>
            </KeyboardProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
```

### 2. Root Layout

Create `app/_layout.tsx`:

```typescript
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AppProviders } from '@/components/AppProviders';
import { useThemeStyle } from '@/components/theme/useThemeStyle';

SplashScreen.preventAutoHideAsync();

const App = () => {
  const { c } = useThemeStyle();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: c.bgPrimary,
        },
        headerTintColor: c.textPrimary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="settings" options={{ title: 'Settings' }} />
    </Stack>
  );
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'PlusJakartaSans-Regular': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
    'PlusJakartaSans-Medium': require('../assets/fonts/PlusJakartaSans-Medium.ttf'),
    'PlusJakartaSans-SemiBold': require('../assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    'PlusJakartaSans-Bold': require('../assets/fonts/PlusJakartaSans-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProviders>
      <App />
      <StatusBar style="auto" />
    </AppProviders>
  );
}
```

### 3. Tab Navigation

Create `app/(tabs)/_layout.tsx`:

```typescript
import { Tabs } from 'expo-router';
import { Home, Settings, User } from 'phosphor-react-native';

import { useThemeStyle } from '@/components/theme/useThemeStyle';

export default function TabLayout() {
  const { c } = useThemeStyle();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: c.textPrimary,
        tabBarInactiveTintColor: c.textSecondary,
        tabBarStyle: {
          backgroundColor: c.bgPrimary,
          borderTopColor: c.borderPrimary,
        },
        headerStyle: {
          backgroundColor: c.bgPrimary,
        },
        headerTintColor: c.textPrimary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Settings size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
```

## Internationalization

### 1. i18n Configuration

Create `lib/usei18n.ts`:

```typescript
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getLocales } from "expo-localization";
import i18n from "i18next";
import { useEffect, useState } from "react";
import { initReactI18next } from "react-i18next";

import { STORAGE_KEYS } from "./storageKeys";
import en from "../locales/en.json";
import vi from "../locales/vi.json";

const resources = {
  en: { translation: en },
  vi: { translation: vi },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: "v3",
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export const useI18n = () => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [hasSavedLanguage, setHasSavedLanguage] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);

        if (savedLanguage) {
          await i18n.changeLanguage(savedLanguage);
          setHasSavedLanguage(true);
        } else {
          const deviceLanguage = getLocales()[0].languageCode;
          await i18n.changeLanguage(deviceLanguage);
          setHasSavedLanguage(false);
        }

        setLoaded(true);
      } catch (err) {
        setError(err as Error);
        setLoaded(true);
      }
    };

    loadLanguage();
  }, []);

  return { loaded, error, hasSavedLanguage };
};

export default i18n;
```

### 2. Translation Files

Create `locales/en.json`:

```json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "loading": "Loading..."
  },
  "home": {
    "title": "Welcome",
    "subtitle": "Get started with your app"
  },
  "errors": {
    "generic": "Something went wrong",
    "network": "Network error. Please try again."
  }
}
```

### 3. Usage

```typescript
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/design-system';

export const MyComponent = () => {
  const { t } = useTranslation();

  return (
    <Text.H1>{t('home.title')}</Text.H1>
  );
};
```

## Environment Configuration

### 1. Environment Variables Setup

Create `.env.example`:

```bash
# API Configuration
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_NODE_ENV=development

# Analytics (Optional)
EXPO_PUBLIC_POSTHOG_API_KEY=
EXPO_PUBLIC_POSTHOG_HOST=

# Error Tracking (Optional)
EXPO_PUBLIC_SENTRY_DSN=

# Feature Flags
EXPO_PUBLIC_ENABLE_DEV_MODE=false
```

### 2. Environment Validation

Create `lib/env.ts`:

```typescript
import { type Infer, boolean, object, optional, string } from "banditypes";
import { Platform } from "react-native";

import { parseBooleanString } from "./boolean";

const createSchema = () => {
  const isDevelopment = process.env.EXPO_PUBLIC_NODE_ENV === "development";

  return object({
    API_URL: string(),
    NODE_ENV: string(),
    SENTRY_DSN: isDevelopment ? string().or(optional()) : string(),
    POSTHOG_API_KEY: string().or(optional()),
    POSTHOG_HOST: string().or(optional()),
    ENABLE_DEV_MODE: boolean(),
  });
};

const envSchema = createSchema();

type Env = Infer<typeof envSchema>;

const rawEnv = {
  API_URL:
    Platform.OS === "android" &&
    process.env.EXPO_PUBLIC_NODE_ENV === "development"
      ? "http://10.0.2.2:3000" // Android emulator localhost
      : process.env.EXPO_PUBLIC_API_URL,
  NODE_ENV: process.env.EXPO_PUBLIC_NODE_ENV,
  SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
  POSTHOG_API_KEY: process.env.EXPO_PUBLIC_POSTHOG_API_KEY,
  POSTHOG_HOST: process.env.EXPO_PUBLIC_POSTHOG_HOST,
  ENABLE_DEV_MODE: parseBooleanString(process.env.EXPO_PUBLIC_ENABLE_DEV_MODE),
};

let env: Env;
try {
  env = envSchema(rawEnv);
} catch (e) {
  console.error("Error parsing environment variables:", e);
  throw e;
}

export const isDevelopment = env.NODE_ENV === "development";
export const isDevMode = isDevelopment || env.ENABLE_DEV_MODE;

export default env;
```

### 3. Boolean Parser Utility

Create `lib/boolean.ts`:

```typescript
export const parseBooleanString = (value: string | undefined): boolean => {
  if (!value) return false;
  return value.toLowerCase() === "true";
};
```

## Code Quality Tools

### 1. Prettier Configuration

Create `.prettierrc`:

```json
{
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true,
  "singleQuote": true
}
```

### 2. ESLint Configuration

Create `eslint.config.js`:

```javascript
import js from "@eslint/js";
import expo from "eslint-config-expo";
import prettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import react from "eslint-plugin-react";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...expo.configs["flat/recommended"],
  prettier,
  {
    plugins: {
      react,
      import: importPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index",
          ],
          "newlines-between": "always",
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react-native",
              importNames: ["Text"],
              message:
                "Please use Text from @/components/design-system instead.",
            },
          ],
        },
      ],
    },
  },
);
```

### 3. Git Hooks with Husky

```bash
npm install -D husky
npx husky init
```

Create `.husky/pre-commit`:

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npm run lint
npm run check:format
npm run check:types
```

### 4. Package.json Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint --fix .",
    "format": "prettier --write .",
    "check:format": "prettier --check .",
    "check:types": "tsc --noEmit"
  }
}
```

## Best Practices & Conventions

### TypeScript

- **Always use `type` over `interface`** for type definitions
- Enable strict mode in `tsconfig.json`
- Use path aliases (`@/`) for cleaner imports
- Avoid `any` - use `unknown` when type is truly unknown

### Component Organization

```typescript
// 1. Imports (grouped and sorted)
import React from 'react';
import { View, StyleSheet } from 'react-native';

import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { Text, Button } from '@/components/design-system';
import { useAccounts } from '@/api/hooks/accounts/useAccounts';

// 2. Types
type MyComponentProps = {
  title: string;
  onPress: () => void;
};

// 3. Component
export const MyComponent = ({ title, onPress }: MyComponentProps) => {
  const { c } = useThemeStyle();
  const { data: accounts } = useAccounts('budget-id');

  return (
    <View style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <Text.H1>{title}</Text.H1>
      <Button onPress={onPress}>Click Me</Button>
    </View>
  );
};

// 4. Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
```

### File Naming

- Components: `PascalCase.tsx` (e.g., `Button.tsx`, `UserProfile.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useAccounts.ts`)
- Utils: `camelCase.ts` (e.g., `formatMoney.ts`, `date.ts`)
- Types: `camelCase.ts` or `PascalCase.ts` (e.g., `types.ts`, `Account.types.ts`)
- Constants: `SCREAMING_SNAKE_CASE` in files (e.g., `STORAGE_KEYS`)

### State Management Guidelines

- Use Zustand for global app state (settings, user preferences)
- Use React Query for server state (API data)
- Use local state (useState) for component-specific UI state
- Avoid prop drilling - use context or Zustand for deeply nested data

### API Layer Guidelines

- Organize hooks by domain in `api/hooks/`
- Use transformers to convert API DTOs to app models
- Centralize query keys in `api/queryKey.ts`
- Set appropriate `staleTime` for each query
- Handle loading and error states consistently

### Design System Guidelines

- All colors must come from theme system (`useThemeStyle`)
- Use semantic color names (e.g., `textPrimary`, not `gray900`)
- Typography must use predefined styles from `Text` component
- Spacing should use multiples of 4 (4, 8, 12, 16, 24, 32, etc.)
- Components should support theme switching

## Common Patterns

### Custom Hook Pattern

```typescript
// hooks/useDebounceInput.ts
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

type UseDebounceInputReturn = {
  value: string;
  debouncedValue: string;
  setValue: (value: string) => void;
};

export const useDebounceInput = (
  initialValue = "",
  delay = 500,
): UseDebounceInputReturn => {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  const debouncedSetValue = useDebouncedCallback((newValue: string) => {
    setDebouncedValue(newValue);
  }, delay);

  useEffect(() => {
    debouncedSetValue(value);
  }, [value, debouncedSetValue]);

  return { value, debouncedValue, setValue };
};
```

### Modal Pattern with react-native-modalfy

```typescript
// components/modals/index.ts
import { createModalStack } from 'react-native-modalfy';

import { ConfirmModal } from './ConfirmModal';
import { AlertModal } from './AlertModal';

export type ModalStackParams = {
  ConfirmModal: {
    title: string;
    message: string;
    onConfirm: () => void;
  };
  AlertModal: {
    title: string;
    message: string;
  };
};

export const modalStack = createModalStack<ModalStackParams>({
  ConfirmModal,
  AlertModal,
});

// Usage in component
import { useModal } from 'react-native-modalfy';

export const MyComponent = () => {
  const { openModal } = useModal<ModalStackParams>();

  const handleDelete = () => {
    openModal('ConfirmModal', {
      title: 'Delete Item',
      message: 'Are you sure?',
      onConfirm: () => {
        // Delete logic
      },
    });
  };

  return <Button onPress={handleDelete}>Delete</Button>;
};
```

### Bottom Sheet Pattern

```typescript
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRef } from 'react';

export const MyComponent = () => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const handleOpen = () => {
    bottomSheetRef.current?.present();
  };

  return (
    <>
      <Button onPress={handleOpen}>Open Sheet</Button>

      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={['50%', '90%']}
        enablePanDownToClose
      >
        {/* Sheet content */}
      </BottomSheetModal>
    </>
  );
};
```

### Error Boundary Pattern

```typescript
// components/ErrorBoundary.tsx
import React, { Component, type ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

import { Text, Button } from './design-system';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error tracking service (Sentry, etc.)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text.H2>Something went wrong</Text.H2>
          <Text.Body1 style={styles.message}>
            {this.state.error?.message}
          </Text.Body1>
          <Button onPress={this.handleReset}>Try Again</Button>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  message: {
    marginVertical: 16,
    textAlign: 'center',
  },
});
```

### Form Pattern with react-hook-form

```typescript
import { useForm, Controller } from 'react-hook-form';
import { View } from 'react-native';

import { Input, Button } from '@/components/design-system';

type FormData = {
  email: string;
  password: string;
};

export const LoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    // Handle form submission
    console.log(data);
  };

  return (
    <View>
      <Controller
        control={control}
        name="email"
        rules={{
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            value={value}
            onChangeText={onChange}
            placeholder="Email"
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{ required: 'Password is required' }}
        render={({ field: { onChange, value } }) => (
          <Input
            value={value}
            onChangeText={onChange}
            placeholder="Password"
            secureTextEntry
            error={errors.password?.message}
          />
        )}
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        loading={isSubmitting}
      >
        Login
      </Button>
    </View>
  );
};
```

## Testing Setup (Optional)

### Jest Configuration

```bash
npm install -D jest jest-expo @testing-library/react-native
```

Add to `package.json`:

```json
{
  "jest": {
    "preset": "jest-expo",
    "transformIgnorePatterns": [
      "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)"
    ]
  },
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### Example Test

```typescript
// components/design-system/__tests__/Button.test.tsx
import { render, fireEvent } from '@testing-library/react-native';

import { Button } from '../Button';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Button>Click Me</Button>);
    expect(getByText('Click Me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button onPress={onPress}>Click Me</Button>
    );

    fireEvent.press(getByText('Click Me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    const { getByTestId } = render(
      <Button loading testID="button">
        Click Me
      </Button>
    );

    expect(getByTestId('button')).toBeTruthy();
  });
});
```

## Performance Optimization

### React Compiler

Already enabled in `app.json`:

```json
{
  "expo": {
    "experiments": {
      "reactCompiler": true
    }
  }
}
```

### FlashList for Long Lists

```typescript
import { FlashList } from '@shopify/flash-list';

export const MyList = ({ data }: { data: Item[] }) => {
  return (
    <FlashList
      data={data}
      renderItem={({ item }) => <ItemComponent item={item} />}
      estimatedItemSize={100}
      keyExtractor={(item) => item.id}
    />
  );
};
```

### Image Optimization with expo-image

```typescript
import { Image } from 'expo-image';

export const OptimizedImage = ({ uri }: { uri: string }) => {
  return (
    <Image
      source={{ uri }}
      style={{ width: 200, height: 200 }}
      contentFit="cover"
      transition={200}
      cachePolicy="memory-disk"
    />
  );
};
```

### Memoization Best Practices

```typescript
import { memo, useMemo, useCallback } from 'react';

type ItemProps = {
  item: Item;
  onPress: (id: string) => void;
};

export const ListItem = memo(({ item, onPress }: ItemProps) => {
  const handlePress = useCallback(() => {
    onPress(item.id);
  }, [item.id, onPress]);

  const formattedDate = useMemo(() => {
    return formatDate(item.createdAt);
  }, [item.createdAt]);

  return (
    <TouchableOpacity onPress={handlePress}>
      <Text.Body1>{item.name}</Text.Body1>
      <Text.Caption1>{formattedDate}</Text.Caption1>
    </TouchableOpacity>
  );
});
```

## Deployment

### EAS Build Setup

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### EAS Configuration

Create `eas.json`:

```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "channel": "production"
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@example.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCD123456"
      },
      "android": {
        "serviceAccountKeyPath": "./path/to/api-key.json",
        "track": "production"
      }
    }
  }
}
```

### Build Commands

Add to `package.json`:

```json
{
  "scripts": {
    "build:ios:preview": "eas build --platform ios --profile preview",
    "build:ios:prod": "eas build --platform ios --profile production",
    "build:android:preview": "eas build --platform android --profile preview",
    "build:android:prod": "eas build --platform android --profile production",
    "submit:ios": "eas submit --platform ios --profile production",
    "submit:android": "eas submit --platform android --profile production"
  }
}
```

### OTA Updates

```bash
# Update preview
eas update --channel preview --message "Bug fixes"

# Update production
eas update --channel production --message "New features"
```

## Quick Start Checklist

Use this checklist when starting a new project:

- [x] Create Expo project with TypeScript template
- [x] Install core dependencies (navigation, state management, API)
- [x] Set up TypeScript configuration with path aliases
- [x] Configure Babel for module resolution
- [x] Create project directory structure
- [ ] Set up environment variables and validation
- [x] Configure Prettier and ESLint
- [ ] Set up Git hooks with Husky
- [x] Create theme system (Colors, ThemeProvider, useThemeStyle)
- [x] Build base design system components (Text, Button, Input)
- [x] Set up Zustand stores with persistence
- [ ] Configure Axios instance with interceptors
- [ ] Set up React Query client
- [ ] Create query key factory
- [ ] Set up i18n with translation files
- [x] Configure app providers in root layout
- [x] Set up Expo Router navigation structure
- [ ] Add error boundary
- [ ] Configure EAS for builds and updates
- [ ] Set up analytics and error tracking (optional)
- [ ] Write initial tests (optional)

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [React Hook Form Documentation](https://react-hook-form.com/)

---

## Summary

This template provides a production-ready foundation for React Native Expo applications with:

- **Type-safe API layer** with auto-generated types and centralized query management
- **Robust state management** using Zustand for global state and React Query for server state
- **Comprehensive design system** with theme support and reusable components
- **Developer experience** optimized with TypeScript, ESLint, Prettier, and path aliases
- **Internationalization** ready with i18next
- **Performance optimized** with React Compiler and FlashList
- **Production ready** with EAS Build, OTA updates, and error tracking

Follow the patterns and conventions outlined in this guide to maintain consistency and code quality across your project.
