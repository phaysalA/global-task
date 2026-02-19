import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import { Text, IconBox } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';

type RoomSelectorProps = {
  room: string;
  onPress: () => void;
};

export const RoomSelector = ({ room, onPress }: RoomSelectorProps) => {
  const { c } = useThemeStyle();

  return (
    <View
      style={[styles.borderContainer, { borderBottomColor: c.bgColorGrey }]}
    >
      <TouchableOpacity style={[styles.container]} onPress={onPress}>
        <Text.Body1 style={{ color: c.textPrimary }}>{room}</Text.Body1>
        <IconBox
          iconName="CaretDown"
          iconSize={20}
          iconColor={c.textTertiary}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  borderContainer: { borderBottomWidth: 2 },
});
