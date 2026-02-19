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
