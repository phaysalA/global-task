import React from 'react';
import { TextInput, View, StyleSheet, type TextInputProps } from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';
import { Text } from './Text';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export const Input = ({ label, error, style, ...rest }: InputProps) => {
  const { c } = useThemeStyle();

  return (
    <View style={styles.container}>
      {label && <Text.Body2 style={styles.label}>{label}</Text.Body2>}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: c.bgPrimary,
            borderColor: error ? c.borderError : c.borderPrimary,
            color: c.textPrimary,
          },
          style,
        ]}
        placeholderTextColor={c.textPlaceholder}
        {...rest}
      />
      {error && (
        <Text.Caption1 style={{ color: c.textError }}>{error}</Text.Caption1>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});
