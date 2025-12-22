import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/components/ThemeContext';

interface EndOfListFooterProps {
  message?: string;
}

export function EndOfListFooter({ message = "That's all for now" }: EndOfListFooterProps) {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -6,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.quad),
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.quad),
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <Ionicons name="chevron-up-circle-outline" size={24} color={theme.textMuted} />
      </Animated.View>
      <Text style={[styles.text, { color: theme.textMuted }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 30,
    paddingBottom: 50, // Extra padding for overscroll feel
    gap: 8,
  },
  text: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
