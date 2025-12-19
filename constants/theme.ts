/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#ff5035';
const tintColorDark = '#ff5035';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#f7fafc',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,

    // HrXpert Brand
    primary: '#ff5035',
    primaryDark: '#d63821',
    secondary: '#1a202c',
    card: '#ffffff',
    textPrimary: '#1a202c',
    textSecondary: '#718096',
    textMuted: '#718096',
    border: '#e2e8f0',
    inputBackground: '#ffffff',
    success: '#10b981',
    danger: '#ef4444',
    cardHeader: '#1e293b', // Specific dark card in dashboard
    swipeBtnBg: '#ffffff',
  },
  dark: {
    text: '#ECEDEE',
    background: '#111827', // Gray 900
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,

    // HrXpert Brand
    primary: '#ff5035',
    primaryDark: '#ff725d', // Lighter for dark mode
    secondary: '#ffffff',
    card: '#1f2937', // Gray 800
    textPrimary: '#f9fafb',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    border: '#374151',
    inputBackground: '#374151',
    success: '#34d399',
    danger: '#f87171',
    cardHeader: '#0f172a', // Darker slate
    swipeBtnBg: '#111827',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
