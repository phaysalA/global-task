import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';

type CurrentTimeLineProps = {
  startHour?: number;
  endHour?: number;
  slotHeight: number;
};

export const CurrentTimeLine = ({
  startHour = 6,
  endHour = 22,
  slotHeight,
}: CurrentTimeLineProps) => {
  const { c } = useThemeStyle();
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const calculatePosition = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      if (currentHour < startHour || currentHour > endHour) {
        setPosition(-1);
        return;
      }

      const totalMinutesFromStart =
        (currentHour - startHour) * 60 + currentMinute;
      const calculatedPosition = (totalMinutesFromStart / 30) * slotHeight - 8;

      setPosition(calculatedPosition);
    };

    calculatePosition();
    const interval = setInterval(calculatePosition, 60000);

    return () => clearInterval(interval);
  }, [startHour, endHour, slotHeight]);

  if (position < 0) {
    return null;
  }

  return (
    <View style={[styles.container, { top: position }]}>
      <View style={[styles.circle, { backgroundColor: c.accentPurple }]} />
      <View style={[styles.line, { backgroundColor: c.accentPurple }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 50,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  circle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 4,
  },
  line: {
    flex: 1,
    height: 2,
  },
});
