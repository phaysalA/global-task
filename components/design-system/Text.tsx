import React from 'react';
import { Text as RNText, StyleSheet, type TextProps } from 'react-native';

import { useThemeStyle } from '../theme/useThemeStyle';

export const fontFamily = {
  regular: 'Manrope-Regular',
  medium: 'Manrope-Medium',
  semiBold: 'Manrope-SemiBold',
  bold: 'Manrope-Bold',
};

export const Typography = StyleSheet.create({
  Display: {
    fontFamily: fontFamily.bold,
    fontWeight: '700',
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.5,
  },
  H1: {
    fontFamily: fontFamily.semiBold,
    fontWeight: '600',
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.25,
  },
  H2: {
    fontFamily: fontFamily.semiBold,
    fontWeight: '700',
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  H3: {
    fontFamily: fontFamily.medium,
    fontWeight: '500',
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.15,
  },
  Subtitle1: {
    fontFamily: fontFamily.medium,
    fontWeight: '500',
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.05,
  },
  Body1: {
    fontFamily: fontFamily.regular,
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  Body2: {
    fontFamily: fontFamily.regular,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  Caption1: {
    fontFamily: fontFamily.medium,
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  Caption2: {
    fontFamily: fontFamily.medium,
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  Caption3: {
    fontFamily: fontFamily.medium,
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
});

export type TextType = keyof typeof Typography;

type AppTextProps = TextProps & {
  type: TextType;
};

const AppText = React.forwardRef<RNText, AppTextProps>(function AppText(
  { style, type, ...rest },
  ref
) {
  const { c } = useThemeStyle();

  return (
    <RNText
      ref={ref}
      style={[Typography[type], { color: c.textPrimary }, style]}
      {...rest}
    />
  );
});

export const Text = {
  Display: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Display" />
  )),
  H1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="H1" />
  )),
  H2: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="H2" />
  )),
  H3: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="H3" />
  )),
  Subtitle1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Subtitle1" />
  )),
  Body1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Body1" />
  )),
  Body2: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Body2" />
  )),
  Caption1: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Caption1" />
  )),
  Caption2: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Caption2" />
  )),
  Caption3: React.forwardRef<RNText, TextProps>((props, ref) => (
    <AppText {...props} ref={ref} type="Caption3" />
  )),
} satisfies Record<TextType, React.FC<TextProps>>;
