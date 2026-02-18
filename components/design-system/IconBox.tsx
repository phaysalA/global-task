import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Icon, IconName } from './Icon';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { borderRadius, spacing } from '@/constants/spacing';

interface IconBoxProps {
  iconName: IconName;
  iconSize?: number;
  iconColor?: string;
  onPress?: () => void;
  hitSlop?: number;
  borderColor?: string;
  backgroundColor?: string;
  style?: ViewStyle;
}

export const IconBox: React.FC<IconBoxProps> = ({
  iconName,
  iconSize = 24,
  iconColor,
  onPress,
  hitSlop = 8,
  borderColor,
  backgroundColor,
  style,
}) => {
  const { c } = useThemeStyle();

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: borderColor || c.borderGrey,
          backgroundColor: backgroundColor || 'transparent',
        },
        style,
      ]}
    >
      <Icon
        name={iconName}
        size={iconSize}
        color={iconColor || c.textPrimary}
        onPress={onPress}
        hitSlop={hitSlop}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
});
