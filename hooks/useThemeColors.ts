import { Colors } from '@/constants/Colors';
import { useTheme } from '@/context/ThemeContext';

export const useThemeColors = () => {
    const { isDarkMode } = useTheme();
    return isDarkMode ? Colors.dark : Colors.light;
};
