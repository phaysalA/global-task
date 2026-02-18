import React from 'react';
import { View, StyleSheet, Image, useWindowDimensions } from 'react-native';

import { Text } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing, borderRadius } from '@/constants/spacing';

type ShiftCardProps = {
  title: string;
  timeRange: string;
  userName: string;
  userRole: string;
  avatarUrl?: string;
  variant?: 'blue' | 'orange';
};

export const ShiftCard = ({
  title,
  timeRange,
  userName,
  userRole,
  avatarUrl,
  variant = 'blue',
}: ShiftCardProps) => {
  const { c } = useThemeStyle();
  const { width } = useWindowDimensions();

  const avatarSize = Math.max(20, width * 0.06);

  const variantColors = {
    blue: {
      bg: c.accentBlueLight,
      border: c.accentBlue,
      time: c.accentBlue,
    },
    orange: {
      bg: c.accentOrangeLight,
      border: c.accentOrange,
      time: c.accentOrange,
    },
  };

  const colors = variantColors[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
          borderLeftColor: colors.border,
        },
      ]}
    >
      <View style={styles.content}>
        <Text.Body1 style={{ color: c.textPrimary, marginBottom: spacing.sm }}>
          {title}
        </Text.Body1>
        <View style={styles.userInfo}>
          {avatarUrl && (
            <Image
              source={{ uri: avatarUrl }}
              style={[styles.avatar, { width: avatarSize, height: avatarSize }]}
            />
          )}
          <View style={styles.userDetails}>
            <Text.Body2 style={{ color: c.textPrimary }}>{userName}</Text.Body2>
            <Text.Caption1 style={{ color: c.textTertiary }}>
              {userRole}
            </Text.Caption1>
          </View>
        </View>
      </View>
      <Text.Body2 style={{ color: colors.time }}>{timeRange}</Text.Body2>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
  },
  content: {
    flex: 1,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    borderRadius: borderRadius.full,
  },
  userDetails: {
    flex: 1,
  },
});
