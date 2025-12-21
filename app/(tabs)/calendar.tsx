import React from "react";
import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import { Calendar } from "react-native-calendars";
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/components/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// Mock data for attendance
const attendanceData: Record<string, { status: "present" | "absent" }> = {
  "2025-12-01": { status: "present" },
  "2025-12-02": { status: "present" },
  "2025-12-03": { status: "absent" },
  "2025-12-04": { status: "present" },
  "2025-12-05": { status: "present" },
  "2025-12-08": { status: "present" },
  "2025-12-09": { status: "present" },
  "2025-12-10": { status: "absent" },
  "2025-12-11": { status: "present" },
  "2025-12-12": { status: "present" },
};

export default function CalendarScreen() {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);

  const getMarkedDates = () => {
    const marked: any = {};
    Object.keys(attendanceData).forEach((date) => {
      const status = attendanceData[date].status;
      if (status === "present") {
        marked[date] = {
          customStyles: {
            container: {
              backgroundColor: theme.success,
              borderRadius: 24, // Circular
              justifyContent: "center",
              alignItems: "center",
            },
            text: {
              color: "#ffffff",
              fontWeight: "600",
            },
          },
        };
      } else if (status === "absent") {
        marked[date] = {
          customStyles: {
            container: {
              backgroundColor: theme.danger,
              borderRadius: 24, // Circular
              justifyContent: "center",
              alignItems: "center",
            },
            text: {
              color: "#ffffff",
              fontWeight: "600",
            },
          },
        };
      }
    });
    // Mark today
    const today = new Date().toISOString().split("T")[0];
    if (!marked[today]) {
      marked[today] = {
        customStyles: {
          container: {
            borderColor: theme.primary,
            borderWidth: 1.5,
            borderRadius: 24, // Circular
            justifyContent: "center",
            alignItems: "center",
          },
          text: {
            color: theme.textPrimary,
            fontWeight: "bold",
          },
        },
      };
    }
    return marked;
  };

  return (
    <View style={styles.container}>
      {/* Scrollable Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.calendarContainer}>
          <Calendar
            markingType={"custom"}
            markedDates={getMarkedDates()}
            theme={{
              backgroundColor: theme.card,
              calendarBackground: theme.card,
              textSectionTitleColor: theme.textSecondary,
              selectedDayBackgroundColor: theme.primary,
              selectedDayTextColor: "#ffffff",
              todayTextColor: theme.primary,
              dayTextColor: theme.textPrimary,
              textDisabledColor: theme.textMuted,
              dotColor: theme.primary,
              selectedDotColor: "#ffffff",
              arrowColor: theme.primary,
              monthTextColor: theme.textPrimary,
              indicatorColor: theme.primary,
              textDayFontFamily: Platform.select({
                ios: "System",
                default: "sans-serif",
              }),
              textMonthFontFamily: Platform.select({
                ios: "System",
                default: "sans-serif",
              }),
              textDayHeaderFontFamily: Platform.select({
                ios: "System",
                default: "sans-serif",
              }),
              textDayFontWeight: "400",
              textMonthFontWeight: "700",
              textDayHeaderFontWeight: "600",
              textDayFontSize: 16,
              textMonthFontSize: 20,
              textDayHeaderFontSize: 13,
            }}
            enableSwipeMonths={true}
            style={{ borderRadius: 16 }}
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View
              style={[styles.statIndicator, { backgroundColor: theme.success }]}
            />
            <View>
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Present</Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <View
              style={[styles.statIndicator, { backgroundColor: theme.danger }]}
            />
            <View>
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Absent</Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <View
              style={[
                styles.statIndicator,
                { backgroundColor: theme.textMuted },
              ]}
            />
            <View>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Holidays</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {/* Placeholder for list of daily logs if needed */}
          <View style={styles.activityItem}>
            <View
              style={[styles.activityDot, { backgroundColor: theme.success }]}
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityDate}>Dec 12, 2025</Text>
              <Text style={styles.activityStatus}>Swiped In at 9:00 AM</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View
              style={[styles.activityDot, { backgroundColor: theme.success }]}
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityDate}>Dec 11, 2025</Text>
              <Text style={styles.activityStatus}>Swiped In at 9:15 AM</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View
              style={[styles.activityDot, { backgroundColor: theme.danger }]}
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityDate}>Dec 10, 2025</Text>
              <Text style={styles.activityStatus}>Absent</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <View style={styles.headerIconBg}>
            <Ionicons name="time-outline" size={20} color={theme.primary} />
          </View>
          <Text style={styles.headerTitle}>Attendance</Text>
        </View>
        {/* Optional right side action or spacer */}
        <View style={{ width: 20 }} />
      </View>
    </View>
  );
}

const createStyles = (theme: any, insets: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      backgroundColor: theme.background,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      paddingHorizontal: 20,
      paddingBottom: 15,
      paddingTop: insets.top + 10,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 4,
    },
    headerTitleContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    headerIconBg: {
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: theme.card,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 10,
      borderWidth: 1,
      borderColor: theme.border,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.textPrimary,
    },
    scrollContent: {
      paddingTop: insets.top + 80, // Space for header
      paddingBottom: 20,
    },
    calendarContainer: {
      marginHorizontal: 20,
      marginTop: 20,
      marginBottom: 25,
      borderRadius: 24,
      overflow: "hidden",
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.border,
      elevation: 2, // For Android shadow
      shadowColor: theme.textPrimary, // For iOS shadow
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    statsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      marginBottom: 30,
    },
    statCard: {
      flex: 1,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.card,
      paddingVertical: 16,
      paddingHorizontal: 8,
      borderRadius: 20,
      marginHorizontal: 6,
      borderWidth: 1,
      borderColor: theme.border,
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
    },
    statIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginBottom: 8,
    },
    statValue: {
      fontSize: 20,
      fontWeight: "700",
      color: theme.textPrimary,
      marginBottom: 2,
    },
    statLabel: {
      fontSize: 12,
      fontWeight: "500",
      color: theme.textSecondary,
    },
    infoSection: {
      paddingHorizontal: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: theme.textPrimary,
      marginBottom: 15,
      letterSpacing: 0.5,
    },
    activityItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
      padding: 16,
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      // Removed shadow for cleaner list look, or keep minimal
    },
    activityDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginRight: 15,
    },
    activityContent: {
      flex: 1,
    },
    activityDate: {
      fontSize: 14,
      fontWeight: "600",
      color: theme.textPrimary,
      marginBottom: 4,
    },
    activityStatus: {
      fontSize: 13,
      color: theme.textSecondary,
      fontWeight: "500",
    },
  });
