import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { TimeSlot } from './TimeSlot';
import { spacing } from '@/constants/spacing';
import { TimeSlotData } from '@/constants/mockData';

type TimeGridProps = {
  shifts: TimeSlotData[];
  startHour?: number;
  endHour?: number;
};

const generateTimeSlots = (startHour = 6, endHour = 22): string[] => {
  const slots: string[] = [];
  for (let hour = startHour; hour <= endHour; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
    if (hour < endHour) {
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
  }
  return slots;
};

export const TimeGrid = ({ shifts, startHour, endHour }: TimeGridProps) => {
  const timeSlots = useMemo(() => {
    const allSlots = generateTimeSlots(startHour, endHour);

    const shiftsMap = new Map<string, TimeSlotData>();
    shifts.forEach((slot) => {
      shiftsMap.set(slot.time, slot);
    });

    return allSlots.map((time) => ({
      time,
      shift: shiftsMap.get(time)?.shift,
    }));
  }, [shifts, startHour, endHour]);

  return (
    <View style={styles.container}>
      {timeSlots.map((slot) => (
        <TimeSlot key={slot.time} time={slot.time} shift={slot.shift} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.xl,
  },
});
