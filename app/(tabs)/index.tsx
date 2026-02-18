import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';

export default function HomeScreen() {
  const { c } = useThemeStyle();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: c.bgPrimary }]}
      edges={['top']}
    >
      <Text.H2 style={{ color: c.textPrimary }}>{locale.tabs.home}</Text.H2>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
