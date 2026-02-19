import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';

import { Text } from './Text';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';

type LoadingStateProps = {
  message?: string;
  size?: 'small' | 'large';
};

export const LoadingState = ({
  message,
  size = 'large',
}: LoadingStateProps) => {
  const { c } = useThemeStyle();

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={c.accentPurple} />
      {message && (
        <Text.Body2 style={[styles.message, { color: c.textSecondary }]}>
          {message}
        </Text.Body2>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  message: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
});
