import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useModal } from 'react-native-modalfy';

import {
  Text,
  IconBox,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { DateSelector } from '@/components/modules/DateSelector';
import { RoomSelector } from '@/components/modules/RoomSelector';
import { TimeGrid } from '@/components/modules/TimeGrid';
import {
  ShiftDetailsBottomSheet,
  type ShiftDetailsBottomSheetRef,
} from '@/components/modules/ShiftDetailsBottomSheet';
import { ModalStackParams } from '@/components/modals';
import { spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';
import {
  mockTimeSlotsByDate,
  type Shift,
  type ShiftDetailsData,
} from '../../constants/mockData';
import {
  generateDatesForMonth,
  getCurrentMonthYear,
  getCurrentDay,
} from '@/utils/dateUtils';
import { calculateCurrentTimePosition } from '@/utils/timeUtils';

type LoadingStatus = 'idle' | 'loading' | 'error' | 'success';

export default function RosterScreen() {
  const { c } = useThemeStyle();
  const { openModal } = useModal<ModalStackParams>();
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
  const { height } = useWindowDimensions();
  const bottomSheetRef = useRef<ShiftDetailsBottomSheetRef>(null);

  const [selectedDate, setSelectedDate] = useState(getCurrentDay());
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [status, setStatus] = useState<LoadingStatus>('success');
  const [selectedShiftDetails, setSelectedShiftDetails] =
    useState<ShiftDetailsData | null>(null);

  const dates = useMemo(
    () => generateDatesForMonth(selectedMonth, selectedYear),
    [selectedMonth, selectedYear]
  );

  const shifts = mockTimeSlotsByDate[selectedDate] || [];

  const slotHeight = Math.max(110, height * 0.14);
  const initialScrollY = calculateCurrentTimePosition(6, 22, slotHeight);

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

  const handleShiftPress = (shift: Shift) => {
    const shiftDetails: ShiftDetailsData = {
      timeRange: shift.timeRange,
      date: `${selectedDate}-${(selectedMonth + 1).toString().padStart(2, '0')}-${selectedYear}`,
      description:
        shift.description ||
        'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over',
      service: shift.service || {
        time: shift.timeRange,
        room: 'Verkoeverruimte',
      },
      team: shift.team || [
        {
          id: '1',
          name: shift.userName,
          timeRange: shift.timeRange,
          variant: shift.variant,
        },
      ],
      notices: shift.notices || [],
    };

    setSelectedShiftDetails(shiftDetails);
    bottomSheetRef.current?.show();
  };

  const handleCloseBottomSheet = () => {
    bottomSheetRef.current?.hide();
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
        contentOffset={{ x: 0, y: initialScrollY }}
      >
        <TimeGrid shifts={shifts} onShiftPress={handleShiftPress} />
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

      <RoomSelector
        room={`${locale.roster.room}1`}
        onPress={() => console.log('Room selector pressed')}
      />

      {renderContent()}

      <ShiftDetailsBottomSheet
        ref={bottomSheetRef}
        data={selectedShiftDetails}
        onClose={handleCloseBottomSheet}
      />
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
  scrollView: {
    flex: 1,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
});
