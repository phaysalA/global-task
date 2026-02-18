import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useModal } from 'react-native-modalfy';

import {
  Text,
  Icon,
  IconBox,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { DateSelector } from '@/components/modules/DateSelector';
import { RoomSelector } from '@/components/modules/RoomSelector';
import { TimeGrid } from '@/components/modules/TimeGrid';
import { ModalStackParams } from '@/components/modals';
import { borderRadius, spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';
import { mockTimeSlotsByDate } from '../../constants/mockData';
import {
  generateDatesForMonth,
  getCurrentMonthYear,
  getCurrentDay,
} from '@/utils/dateUtils';

type LoadingStatus = 'idle' | 'loading' | 'error' | 'success';

export default function RosterScreen() {
  const { c } = useThemeStyle();
  const { openModal } = useModal<ModalStackParams>();
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();

  const [selectedDate, setSelectedDate] = useState(getCurrentDay());
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [status, setStatus] = useState<LoadingStatus>('success');

  const dates = useMemo(
    () => generateDatesForMonth(selectedMonth, selectedYear),
    [selectedMonth, selectedYear]
  );

  const shifts = mockTimeSlotsByDate[selectedDate] || [];

  const handleRetry = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1000);
  };

  const handleMonthSelect = (month: number, year: number) => {
    setSelectedMonth(month);
    setSelectedYear(year);
    setSelectedDate(1);
  };

  const handleOpenMonthSelector = () => {
    openModal('MonthSelectorModal', {
      selectedMonth,
      selectedYear,
      onSelectMonth: handleMonthSelect,
    });
  };

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingState message={locale.roster.loading} />;
    }

    if (status === 'error') {
      return (
        <ErrorState
          title={locale.roster.errorTitle}
          message={locale.roster.errorMessage}
          retryLabel={locale.roster.retry}
          onRetry={handleRetry}
        />
      );
    }

    if (shifts.length === 0) {
      return (
        <EmptyState
          icon="Calendar"
          title={locale.roster.emptyTitle}
          message={locale.roster.emptyMessage}
        />
      );
    }

    return (
      <ScrollView
        style={[styles.scrollView, { backgroundColor: c.bgPrimary }]}
        showsVerticalScrollIndicator={false}
      >
        <TimeGrid shifts={shifts} />
      </ScrollView>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: c.bgPrimary }]}
      edges={['top']}
    >
      <View style={[styles.header, { borderBottomColor: c.borderSecondary }]}>
        <Text.H2 style={{ color: c.textPrimary }}>
          {locale.roster.title}
        </Text.H2>
        <IconBox
          iconName="DotsThreeVertical"
          iconSize={24}
          onPress={handleOpenMonthSelector}
        />
      </View>

      <DateSelector
        dates={dates}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <View style={styles.content}>
        <RoomSelector
          room={`${locale.roster.room}1`}
          onPress={() => console.log('Room selector pressed')}
        />

        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  content: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  scrollView: {
    flex: 1,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
});
