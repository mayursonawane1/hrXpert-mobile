import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/components/ThemeContext';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.tabIconDefault,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            backgroundColor: theme.background,
            borderTopColor: theme.border,
          },
          default: {
            backgroundColor: theme.background,
            borderTopColor: theme.border,
          },
        }),
      }}>

      {/* Hide Index/Login from Tab Bar and Hide Tab Bar on Login Screen */}
      <Tabs.Screen
        name="index"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="home" color={color} />,
        }}
      />

      <Tabs.Screen
        name="leaves"
        options={{
          title: 'Leaves',
          tabBarIcon: ({ color }) => <FontAwesome5 size={20} name="calendar-minus" color={color} />,
        }}
      />

      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="calendar" color={color} />,
        }}
      />

      <Tabs.Screen
        name="payslip"
        options={{
          title: 'Pay Slip',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="document-text" color={color} />,
        }}
      />
    </Tabs>
  );
}
