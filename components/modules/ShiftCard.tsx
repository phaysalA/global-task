import React from 'react';
import {
  StyleSheet,
  Image,
  useWindowDimensions,
  TouchableOpacity,
  View,
  ImageSourcePropType,
} from 'react-native';

import { Text } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing, borderRadius } from '@/constants/spacing';

type Shift = {
  id: string;
  title: string;
  timeRange: string;
  userName: string;
  userRole: string;
  avatarUrl?: ImageSourcePropType;
  variant?: 'blue' | 'orange';
};

type ShiftCardProps = {
  shift: Shift;
  onPress?: () => void;
};

export const ShiftCard = ({ shift, onPress }: ShiftCardProps) => {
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

  const colors = variantColors[shift.variant || 'blue'];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
          borderLeftColor: colors.border,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text.Caption3
          style={{ color: c.textPrimary, marginBottom: spacing.sm }}
        >
          {shift.title}
        </Text.Caption3>
        <Text.Body2 style={{ color: colors.time }}>
          {shift.timeRange}
        </Text.Body2>
      </View>

      <View style={styles.userInfo}>
        {shift.avatarUrl && (
          <Image
            source={shift.avatarUrl}
            style={[styles.avatar, { width: avatarSize, height: avatarSize }]}
          />
        )}
        <Text.Body2 style={{ color: c.textPrimary }}>
          {shift.userName}
        </Text.Body2>
        <Text.Caption1 style={{ color: c.textTertiary }}>
          {shift.userRole}
        </Text.Caption1>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    gap: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
