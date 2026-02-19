import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
  style?: ViewStyle;
};

export const Divider = ({
  orientation = 'horizontal',
  style,
}: DividerProps) => {
  const { c } = useThemeStyle();

  return (
    <View
      style={[
        orientation === 'horizontal' ? styles.horizontal : styles.vertical,
        { backgroundColor: c.borderDividerGrey },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal: {
    height: 1,
    alignSelf: 'stretch',
  },
  vertical: {
    width: 1,
    alignSelf: 'stretch',
  },
});
