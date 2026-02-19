import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';

import { Text } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing, borderRadius } from '@/constants/spacing';
import { DateItem } from '@/constants/mockData';

type DateSelectorProps = {
  dates: DateItem[];
  selectedDate: number;
  onSelectDate: (date: number) => void;
};

const getWeekDates = (dates: DateItem[], weekOffset: number): DateItem[] => {
  const startIndex = weekOffset * 7;
  return dates.slice(startIndex, startIndex + 7);
};

const getWeekIndexForDate = (dates: DateItem[], date: number): number => {
  const dateIndex = dates.findIndex((d) => d.date === date);
  return dateIndex >= 0 ? Math.floor(dateIndex / 7) : 0;
};

const getDayOfWeekIndex = (dates: DateItem[], date: number): number => {
  const dateIndex = dates.findIndex((d) => d.date === date);
  return dateIndex >= 0 ? dateIndex % 7 : 0;
};

export const DateSelector = ({
  dates,
  selectedDate,
  onSelectDate,
}: DateSelectorProps) => {
  const { c } = useThemeStyle();
  const { width } = useWindowDimensions();
  const scrollViewRef = useRef<ScrollView>(null);

  const totalWeeks = Math.ceil(dates.length / 7);
  const initialWeek = getWeekIndexForDate(dates, selectedDate);
  const [currentWeek, setCurrentWeek] = useState(initialWeek);

  const dateCircleSize = Math.max(20, width * 0.08);
  const itemWidth = width / 7;

  useEffect(() => {
    const newWeek = getWeekIndexForDate(dates, selectedDate);
    if (newWeek !== currentWeek) {
      setCurrentWeek(newWeek);
      scrollViewRef.current?.scrollTo({
        x: newWeek * width,
        animated: true,
      });
    }
  }, [selectedDate, dates, width, currentWeek]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newWeek = Math.round(offsetX / width);

    if (newWeek !== currentWeek && newWeek >= 0 && newWeek < totalWeeks) {
      setCurrentWeek(newWeek);

      const dayOfWeekIndex = getDayOfWeekIndex(dates, selectedDate);
      const newWeekDates = getWeekDates(dates, newWeek);
      if (newWeekDates[dayOfWeekIndex]) {
        onSelectDate(newWeekDates[dayOfWeekIndex].date);
      }
    }
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={handleScroll}
      decelerationRate="fast"
      style={styles.scrollView}
      contentOffset={{ x: initialWeek * width, y: 0 }}
    >
      {Array.from({ length: totalWeeks }).map((_, weekIndex) => {
        const weekDates = getWeekDates(dates, weekIndex);

        return (
          <View
            key={weekIndex}
            style={[
              styles.weekContainer,
              { width, borderBottomColor: c.bgColorGrey },
            ]}
          >
            {weekDates.map((item, index) => {
              const isSelected = item.date === selectedDate;
              const hasEvents = item.hasEvents ?? false;

              return (
                <TouchableOpacity
                  key={`${item.date}-${index}`}
                  onPress={() => onSelectDate(item.date)}
                  style={[
                    styles.dateItem,
                    { width: itemWidth },
                    isSelected && {
                      backgroundColor: c.bgSecondary,
                      borderRadius: itemWidth / 2,
                      overflow: 'hidden',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.dateCircle,
                      {
                        width: dateCircleSize,
                        height: dateCircleSize,
                        borderRadius: dateCircleSize / 2,
                      },
                      isSelected && {
                        backgroundColor: c.accentPurple,
                        borderRadius: dateCircleSize / 2,
                      },
                    ]}
                  >
                    <Text.Caption2
                      style={{
                        color: isSelected
                          ? c.textPrimaryOnBrand
                          : c.textPrimary,
                      }}
                    >
                      {item.date}
                    </Text.Caption2>
                  </View>
                  <Text.Caption1
                    style={{
                      color: c.textTertiary,
                      marginTop: spacing.sm,
                    }}
                  >
                    {item.day}
                  </Text.Caption1>
                  {hasEvents && (
                    <View
                      style={[
                        styles.eventIndicator,
                        { backgroundColor: c.accentPurple },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.lg,
    borderBottomWidth: 2,
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  dateCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventIndicator: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    marginTop: spacing.sm,
  },
});
