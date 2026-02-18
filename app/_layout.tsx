import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProviders } from '@/components/AppProviders';
import { useThemeStyle } from '@/components/theme/useThemeStyle';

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
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <AppProviders>
      <App />
      <StatusBar style="auto" />
    </AppProviders>
  );
}
