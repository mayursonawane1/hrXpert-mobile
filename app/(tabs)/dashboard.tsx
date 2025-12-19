import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Dimensions, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/components/ThemeContext';
import Sidebar from '@/components/Sidebar'; // Import Sidebar

const { width } = Dimensions.get('window');

const SWIPE_WIDTH = width - 40;
const SWIPE_THRESHOLD = SWIPE_WIDTH * 0.7;
const BUTTON_WIDTH = 50;
const MAX_TRANSLATE = SWIPE_WIDTH - BUTTON_WIDTH - 10;

export default function DashboardScreen() {
  const [punchedIn, setPunchedIn] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Theme
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];

  // Sidebar State
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  // Timer State
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds

  // Update Data/Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date()); // Live date
      if (punchedIn) {
        setElapsedTime(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [punchedIn]);

  // Formatting Timer
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return {
      h: hours.toString().padStart(2, '0'),
      m: minutes.toString().padStart(2, '0'),
      s: seconds.toString().padStart(2, '0')
    };
  };

  const { h, m, s } = formatTime(elapsedTime);

  // Swipe Animation
  const translateX = useSharedValue(0);

  const handlePunchAction = () => {
    setPunchedIn(!punchedIn);
    // Reset slider
    translateX.value = withSpring(0);
  };

  const onGestureEvent = (event: any) => {
    const { translationX } = event.nativeEvent;
    if (translationX > 0 && translationX <= MAX_TRANSLATE) {
      translateX.value = translationX;
    }
  };

  const onHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      if (translateX.value > SWIPE_THRESHOLD) {
        translateX.value = withSpring(MAX_TRANSLATE);
        runOnJS(handlePunchAction)();
      } else {
        translateX.value = withSpring(0);
      }
    }
  };

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(translateX.value, [0, MAX_TRANSLATE / 2], [1, 0], Extrapolate.CLAMP),
    };
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

      {/* Sidebar Component */}
      <Sidebar
        visible={isSidebarVisible}
        onClose={() => setIsSidebarVisible(false)}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity style={styles.menuButton} onPress={() => setIsSidebarVisible(true)}>
              <Ionicons name="menu" size={28} color={theme.textPrimary} />
            </TouchableOpacity>

            <View>
              <Text style={[styles.welcomeLabel, { color: theme.textSecondary }]}>Welcome</Text>
              <Text style={[styles.userName, { color: theme.textPrimary }]}>Mayur Sonawane</Text>
            </View>
          </View>

          <View style={{ alignItems: 'flex-end', gap: 5 }}>
            <View style={[styles.dateContainer, { backgroundColor: theme.card, shadowColor: theme.secondary }]}>
              <Ionicons name="calendar-outline" size={16} color={theme.primary} style={{ marginRight: 4 }} />
              <Text style={[styles.dateText, { color: theme.textPrimary }]}>
                {currentDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
              </Text>
            </View>
          </View>
        </View>

        {/* Working Hours Card */}
        <View style={[styles.card, { backgroundColor: theme.cardHeader, shadowColor: theme.secondary }]}>
          <Text style={styles.cardHeader}>Working Hours</Text>

          <View style={styles.timerContainer}>
            <View style={[styles.timerBlock, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <Text style={styles.timerValue}>{h}</Text>
              <Text style={styles.timerLabel}>Hour</Text>
            </View>
            <Text style={styles.timerColon}>:</Text>
            <View style={[styles.timerBlock, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <Text style={styles.timerValue}>{m}</Text>
              <Text style={styles.timerLabel}>Min</Text>
            </View>
            <Text style={styles.timerColon}>:</Text>
            <View style={[styles.timerBlock, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <Text style={styles.timerValue}>{s}</Text>
              <Text style={styles.timerLabel}>Sec</Text>
            </View>
          </View>

          <View style={[styles.breakContainer, { backgroundColor: '#FFFBEB' }]}>
            <FontAwesome5 name="coffee" size={14} color="#D97706" style={{ marginRight: 8 }} />
            <Text style={[styles.breakText, { color: '#B45309' }]}>Total Break Time 00h:00m</Text>
          </View>
        </View>

        {/* Shift Timing */}
        <View style={[styles.shiftContainer, { backgroundColor: colorScheme === 'dark' ? theme.card : '#F1F5F9' }]}>
          <Ionicons name="time-outline" size={18} color={theme.textSecondary} style={{ marginRight: 6 }} />
          <Text style={[styles.shiftText, { color: theme.textSecondary }]}>First shift timing is 10:00 am - 07:00 pm</Text>
        </View>

        {/* Today's Activity */}
        <View style={styles.activitySection}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Today's activity</Text>

          {/* Punch In Item */}
          <View style={[styles.activityItem, { backgroundColor: theme.card, shadowColor: theme.secondary }]}>
            <View style={[styles.activityIconContainer, { backgroundColor: colorScheme === 'dark' ? 'rgba(16, 185, 129, 0.2)' : '#ECFDF5' }]}>
              <MaterialCommunityIcons name="login-variant" size={24} color={theme.success} />
            </View>
            <Text style={[styles.activityLabel, { color: theme.textPrimary }]}>Punch In</Text>
            <Text style={[styles.activityTime, { color: theme.textPrimary }]}>{punchedIn ? '09:34 am' : '--:--'}</Text>
          </View>

          {/* Punch Out Item */}
          <View style={[styles.activityItem, { backgroundColor: theme.card, shadowColor: theme.secondary }]}>
            <View style={[styles.activityIconContainer, { backgroundColor: colorScheme === 'dark' ? 'rgba(239, 68, 68, 0.2)' : '#FEF2F2' }]}>
              <MaterialCommunityIcons name="logout-variant" size={24} color={theme.danger} />
            </View>
            <Text style={[styles.activityLabel, { color: theme.textPrimary }]}>Punch Out</Text>
            <Text style={[styles.activityTime, { color: theme.textPrimary }]}>--:--</Text>
          </View>
        </View>

      </ScrollView>

      {/* Swipe to Punch Button (Fixed at Bottom) */}
      <View style={[styles.bottomContainer, { backgroundColor: theme.background }]}>
        <View style={[styles.swipeContainer, { backgroundColor: theme.primary, shadowColor: theme.primary }]}>
          <Animated.Text style={[styles.swipeText, animatedTextStyle]}>
            {punchedIn ? 'Swipe to Punch Out' : 'Swipe to Punch In'}
          </Animated.Text>

          <PanGestureHandler
            onGestureEvent={onGestureEvent}
            onHandlerStateChange={onHandlerStateChange}
          >
            <Animated.View style={[styles.swipeButton, animatedButtonStyle, { backgroundColor: theme.swipeBtnBg }]}>
              <Ionicons
                name="chevron-forward"
                size={28}
                color={punchedIn ? theme.danger : theme.primary}
              />
            </Animated.View>
          </PanGestureHandler>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Space for bottom button
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 25,
    marginTop: Platform.OS === 'android' ? Constants.statusBarHeight + 10 : 10,
  },
  menuButton: {
    marginRight: 15,
    marginTop: 5,
  },
  welcomeLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
  },
  // Card Styles
  card: {
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    marginBottom: 15,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  cardHeader: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 20,
    fontWeight: '500',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  timerBlock: {
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 12,
    alignItems: 'center',
    minWidth: 70,
  },
  timerValue: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  timerLabel: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
  },
  timerColon: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginHorizontal: 8,
    marginBottom: 20, // Align with numbers
  },
  breakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    width: '100%',
    justifyContent: 'center',
  },
  breakText: {
    fontWeight: '600',
    fontSize: 14,
  },

  // Shift Section
  shiftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
  },
  shiftText: {
    fontSize: 14,
    fontWeight: '500',
  },

  // Activity Section
  activitySection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  activityIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  activityLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  activityTime: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Swipe Button
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  swipeContainer: {
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    padding: 5,
    position: 'relative',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  swipeButton: {
    width: BUTTON_WIDTH,
    height: BUTTON_WIDTH,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 5,
    zIndex: 2,
  },
  swipeText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    width: '100%',
  },
});
