import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

import { Icon } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing } from '@/constants/spacing';

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
};

export const SearchBar = ({
  placeholder,
  value,
  onChangeText,
}: SearchBarProps) => {
  const { c } = useThemeStyle();

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: c.borderSecondary,
        },
      ]}
    >
      <Icon name="SearchCustom" size={20} color={c.iconSecondary} />
      <TextInput
        style={[styles.input, { color: c.textPrimary }]}
        placeholder={placeholder}
        placeholderTextColor={c.textPlaceholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
});
