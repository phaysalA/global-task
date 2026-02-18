import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { ModalComponentProp } from 'react-native-modalfy';

import { Text, Icon } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing, borderRadius } from '@/constants/spacing';
import { ModalStackParams } from './types';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

type MonthSelectorModalProps = ModalComponentProp<
  ModalStackParams,
  void,
  'MonthSelectorModal'
>;

export const MonthSelectorModal = ({
  modal: { closeModal, params },
}: MonthSelectorModalProps) => {
  const { c } = useThemeStyle();
  const [year, setYear] = useState(
    params?.selectedYear || new Date().getFullYear()
  );

  const handleMonthSelect = (month: number) => {
    params?.onSelectMonth(month, year);
    closeModal();
  };

  return (
    <Pressable style={styles.overlay} onPress={() => closeModal()}>
      <Pressable
        style={[styles.content, { backgroundColor: c.bgPrimary }]}
        onPress={(e) => e.stopPropagation()}
      >
        <View style={[styles.header, { borderBottomColor: c.borderSecondary }]}>
          <TouchableOpacity onPress={() => setYear(year - 1)} hitSlop={8}>
            <Icon name="CaretLeft" size={24} color={c.textPrimary} />
          </TouchableOpacity>
          <Text.H3 style={{ color: c.textPrimary }}>{year}</Text.H3>
          <TouchableOpacity onPress={() => setYear(year + 1)} hitSlop={8}>
            <Icon name="CaretRight" size={24} color={c.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.monthGrid}>
            {MONTHS.map((month, index) => {
              const isSelected =
                index === params?.selectedMonth &&
                year === params?.selectedYear;
              return (
                <TouchableOpacity
                  key={month}
                  style={[
                    styles.monthItem,
                    { backgroundColor: c.bgSecondary },
                    isSelected && { backgroundColor: c.accentPurple },
                  ]}
                  onPress={() => handleMonthSelect(index)}
                >
                  <Text.Body1
                    style={{
                      color: isSelected ? c.textPrimaryOnBrand : c.textPrimary,
                    }}
                  >
                    {month}
                  </Text.Body1>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '85%',
    maxWidth: 400,
    maxHeight: '70%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
  },
  scrollView: {
    maxHeight: 400,
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    gap: spacing.md,
  },
  monthItem: {
    width: '30%',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
});
