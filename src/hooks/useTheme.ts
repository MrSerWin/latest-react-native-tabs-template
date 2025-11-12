import { useAppSelector } from '../store/hooks';
import { lightTheme, darkTheme, Theme } from '../types/theme';

export const useTheme = (): Theme => {
  const themeMode = useAppSelector(state => state.theme.mode);
  return themeMode === 'light' ? lightTheme : darkTheme;
};
