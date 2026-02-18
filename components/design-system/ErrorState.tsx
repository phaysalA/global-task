import React from 'react';
import { View, StyleSheet } from 'react-native';

import { Text } from './Text';
import { Icon } from './Icon';
import { Button } from './Button';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';

type ErrorStateProps = {
  title: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  title,
  message,
  retryLabel,
  onRetry,
}: ErrorStateProps) => {
  const { c } = useThemeStyle();

  return (
    <View style={styles.container}>
      <Icon name="X" size={48} color={c.accentOrange} />
      <Text.H3 style={[styles.title, { color: c.textPrimary }]}>
        {title}
      </Text.H3>
      {message && (
        <Text.Body2 style={[styles.message, { color: c.textSecondary }]}>
          {message}
        </Text.Body2>
      )}
      {retryLabel && onRetry && (
        <Button onPress={onRetry} variant="primary" style={styles.button}>
          {retryLabel}
        </Button>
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
  title: {
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  message: {
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.lg,
  },
});
