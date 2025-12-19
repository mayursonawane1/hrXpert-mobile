import { useAppTheme } from '@/components/ThemeContext';

export function useColorScheme() {
    const { theme } = useAppTheme();
    return theme;
}
