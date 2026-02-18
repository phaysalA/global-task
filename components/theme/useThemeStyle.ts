import { Colors, type Theme } from './Colors';
import { useTheme } from './ThemeProvider';

export const useThemeStyle = () => {
  const { isDarkMode } = useTheme();

  const theme: Theme = isDarkMode ? 'dark' : 'light';

  return {
    theme,
    c: Colors[theme], // 'c' for colors - short and convenient
  };
};
