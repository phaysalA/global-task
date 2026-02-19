import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
  ImageSourcePropType,
} from 'react-native';

import { Text } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';
import { ShiftCard } from './ShiftCard';

type Shift = {
  id: string;
  title: string;
  timeRange: string;
  userName: string;
  userRole: string;
  avatarUrl?: ImageSourcePropType;
  variant?: 'blue' | 'orange';
};

type TimeSlotProps = {
  time: string;
  shift?: Shift;
  slotHeight?: number;
  onShiftPress?: (shift: Shift) => void;
};

export const TimeSlot = ({
  time,
  shift,
  slotHeight,
  onShiftPress,
}: TimeSlotProps) => {
  const { c } = useThemeStyle();
  const { height } = useWindowDimensions();

  const calculatedSlotHeight = slotHeight || Math.max(50, height * 0.08);

  return (
    <View style={[styles.container, { height: calculatedSlotHeight }]}>
      <View style={styles.timeContainer}>
        <Text.Body2 style={{ color: c.textTertiary }}>{time}</Text.Body2>
      </View>
      <View style={styles.contentContainer}>
        <View
          style={[styles.gridLine, { borderTopColor: c.borderSecondary }]}
        />
        <View style={styles.shiftContainer}>
          {shift && (
            <ShiftCard shift={shift} onPress={() => onShiftPress?.(shift)} />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  timeContainer: {
    paddingRight: spacing.sm,
    alignItems: 'flex-end',
    marginTop: -8,
    minWidth: 50,
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    zIndex: -1,
  },
  shiftContainer: {
    flex: 1,
    paddingTop: spacing.xs,
  },
});
