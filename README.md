# Global Task

React Native app built with Expo and Expo Router.

## Prerequisites

- Node.js (v18 or higher)
- Yarn or npm package manager
- iOS Simulator (macOS only) or Android Studio for emulators

## Setup

Install dependencies:

```bash
yarn
# or
npm install
```

Generate native projects (required before running on iOS/Android):

```bash
npx expo prebuild
```

## Running the App

Start the development server:

```bash
yarn start
# or
npm start
```

Run on specific platforms:

```bash
yarn ios       # iOS simulator
yarn android   # Android emulator
yarn web       # Web browser

# or with npm
npm run ios
npm run android
npm run web
```

## Development

Lint code:

```bash
yarn lint
yarn lint:fix

# or with npm
npm run lint
npm run lint:fix
```

Format code:

```bash
yarn format
yarn check:format

# or with npm
npm run format
npm run check:format
```

Type checking:

```bash
yarn check:types
# or
npm run check:types
```

## Libraries Used

### Core Framework

- **Expo** (~54.0.33) - React Native development platform
- **Expo Router** (~6.0.23) - File-based routing system
- **React Native** (0.81.5) - Mobile app framework

### State Management & Data Fetching

- **TanStack Query** (^5.62.11) - Server state management with caching and refetching
- **Zustand** (^5.0.2) - Lightweight client state management
- **Axios** (^1.7.9) - HTTP client for API requests

### UI & Interactions

- **React Native Gesture Handler** (~2.28.0) - Native gesture system
- **React Native Reanimated** (~4.1.1) - High-performance animations
- **React Native Worklets** (^0.5.0) - JavaScript worklets for animations
- **@gorhom/bottom-sheet** (^5.0.7) - Bottom sheet component
- **React Native Modalfy** (^3.8.0) - Modal management
- **@shopify/flash-list** (^2.2.2) - Performant list component
- **Phosphor React Native** (^3.0.3) - Icon library

### Utilities

- **Day.js** (^1.11.13) - Date manipulation
- **use-debounce** (^10.0.4) - Debouncing utility

## Architecture

### File-Based Routing

Uses Expo Router for navigation with a tab-based structure in `app/(tabs)/`. Screens are automatically registered based on file structure.

### Component Organization

- **Design System** (`components/design-system/`) - Reusable UI primitives (Button, Input, Text, etc.)
- **Modules** (`components/modules/`) - Feature-specific composite components
- **Modals** (`components/modals/`) - Modal components with centralized management

### Theming

Custom theme system with `ThemeProvider` supporting light/dark modes. All components use `useThemeStyle` hook for consistent color application across the app.

### Localization

Centralized locale system in `constants/locale.ts` ensures all user-facing text is translatable. No hardcoded strings in components.

### Data Layer

API hooks in `api/hooks/` use TanStack Query for server state management. Currently using mock data with simulated async behavior, ready to swap for real API endpoints.

### Design Tokens

Spacing, border radius, and other design values are centralized in `constants/` to maintain consistency and enable easy theme updates.

## Implementation Notes

- Mock data is used throughout for development (`constants/mockData.ts`)
- API hooks simulate network delays to test loading states
- Custom tab bar implementation for enhanced navigation UX
- Bottom sheets used for shift details and other contextual information
- Keyboard-aware components for better form handling
- Haptic feedback integrated for improved user experience
