import React from 'react';
import { View, StyleSheet } from 'react-native';

import { Text } from './Text';
import { Icon } from './Icon';
import { Button } from './Button';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';

type EmptyStateProps = {
  icon?: 'Calendar' | 'List' | 'UserCircle' | 'House' | 'X';
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const EmptyState = ({
  icon = 'List',
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  const { c } = useThemeStyle();

  return (
    <View style={styles.container}>
      <Icon name={icon} size={48} color={c.textTertiary} />
      <Text.H3 style={[styles.title, { color: c.textPrimary }]}>
        {title}
      </Text.H3>
      {message && (
        <Text.Body2 style={[styles.message, { color: c.textSecondary }]}>
          {message}
        </Text.Body2>
      )}
      {actionLabel && onAction && (
        <Button onPress={onAction} variant="primary" style={styles.button}>
          {actionLabel}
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
