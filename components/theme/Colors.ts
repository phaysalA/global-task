export const colors = {
  base: {
    white: '#ffffff',
    black: '#000000',
    transparent: 'rgba(255, 255, 255, 0)',
  },
  primary: {
    50: '#fffbea',
    100: '#fff3bf',
    200: '#f7de7e',
    300: '#ffd43b',
    400: '#f8be35',
    500: '#eab308',
    600: '#c99a02',
    700: '#8f6400',
  },
  secondary: {
    50: '#eaf7ee',
    100: '#c6eace',
    200: '#8fd4a0',
    300: '#68c17f',
    400: '#41b25b',
    500: '#389d4e',
    600: '#2f8240',
    700: '#00492e',
  },
  greyscales: {
    white: '#ffffff',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  system: {
    success500: '#009e15',
    success50: '#caf2c9',
    alert500: '#ff7926',
    alert50: '#ffeab3',
    error500: '#d2393c',
    error50: '#ffdddd',
  },
  accent: {
    blue: '#009FE3',
    blueLight: '#EEF5FF',
    orange: '#E35F00',
    orangeLight: '#FFF8EB',
    purple: '#5653FC',
    purpleLight: '#EFEEFF',
  },
  border: {
    grey: '#E5E7EB',
    dividerGrey: '#D9E5F2',
  },
} as const;

export const Colors = {
  light: {
    // Text
    textPrimary: colors.greyscales[900],
    textSecondary: colors.greyscales[800],
    textTertiary: colors.greyscales[700],
    textPrimaryOnBrand: colors.base.white,
    textPlaceholder: colors.greyscales[500],
    textDisabled: colors.greyscales[500],
    textError: colors.system.error500,
    textSuccess: colors.system.success500,

    // Background
    bgPrimary: colors.base.white,
    bgSecondary: colors.greyscales[100],
    bgBrandPrimary: colors.primary[50],
    bgBrandSolid: colors.primary[400],
    bgBrandSolidHover: colors.primary[500],
    bgBrandSecondary: colors.secondary[50],
    bgError: colors.system.error50,
    bgSuccess: colors.system.success50,
    bgOverlay: 'rgba(0, 0, 0, 0.5)',
    bgColorGrey: '#F3F4F6',

    // Border
    borderPrimary: colors.greyscales[300],
    borderSecondary: colors.greyscales[200],
    borderBrand: colors.primary[400],
    borderError: colors.system.error500,
    borderGrey: colors.border.grey,
    borderDividerGrey: colors.border.dividerGrey,

    // Icons
    iconPrimary: colors.greyscales[900],
    iconSecondary: colors.greyscales[600],
    iconOnBrand: colors.base.white,
    iconDisabled: colors.greyscales[400],

    accentBlue: colors.accent.blue,
    accentBlueLight: colors.accent.blueLight,
    accentOrange: colors.accent.orange,
    accentOrangeLight: colors.accent.orangeLight,
    accentPurple: colors.accent.purple,
    accentPurpleLight: colors.accent.purpleLight,
  },
  dark: {
    // Mirror light theme or customize for dark mode
    textPrimary: colors.base.white,
    textSecondary: colors.greyscales[300],
    textTertiary: colors.greyscales[400],
    textPrimaryOnBrand: colors.base.white,
    textPlaceholder: colors.greyscales[500],
    textDisabled: colors.greyscales[600],
    textError: colors.system.error500,
    textSuccess: colors.system.success500,

    bgPrimary: colors.greyscales[900],
    bgSecondary: colors.greyscales[800],
    bgBrandPrimary: colors.primary[700],
    bgBrandSolid: colors.primary[500],
    bgBrandSolidHover: colors.primary[600],
    bgBrandSecondary: colors.secondary[700],
    bgError: colors.system.error50,
    bgSuccess: colors.system.success50,
    bgOverlay: 'rgba(0, 0, 0, 0.7)',
    bgColorGrey: '#F3F4F6',

    borderPrimary: colors.greyscales[700],
    borderSecondary: colors.greyscales[800],
    borderBrand: colors.primary[500],
    borderError: colors.system.error500,
    borderGrey: colors.border.grey,
    borderDividerGrey: colors.border.dividerGrey,

    iconPrimary: colors.base.white,
    iconSecondary: colors.greyscales[400],
    iconOnBrand: colors.base.white,
    iconDisabled: colors.greyscales[600],

    accentBlue: colors.accent.blue,
    accentBlueLight: colors.accent.blueLight,
    accentOrange: colors.accent.orange,
    accentOrangeLight: colors.accent.orangeLight,
    accentPurple: colors.accent.purple,
    accentPurpleLight: colors.accent.purpleLight,
  },
};

export type Theme = 'light' | 'dark';
export type SemanticColor = keyof (typeof Colors)[keyof typeof Colors];
