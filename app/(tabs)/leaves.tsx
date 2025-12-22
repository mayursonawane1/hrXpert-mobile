import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/components/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { EndOfListFooter } from "@/components/EndOfListFooter";

// Types
interface LeaveType {
  id: string;
  title: string;
  available: number;
  total: number;
  color: string;
  icon: string;
}

interface LeaveHistory {
  id: string;
  type: string;
  dates: string;
  days: number;
  status: "Approved" | "Pending" | "Rejected";
  appliedOn: string;
}

// Mock Data
const leaveTypes: LeaveType[] = [
  {
    id: "1",
    title: "Casual Leave",
    available: 5,
    total: 12,
    color: "#3b82f6",
    icon: "cafe",
  },
  {
    id: "2",
    title: "Sick Leave",
    available: 8,
    total: 10,
    color: "#ef4444",
    icon: "medkit",
  },
  {
    id: "3",
    title: "Privilege Leave",
    available: 15,
    total: 18,
    color: "#10b981",
    icon: "airplane",
  },
];

const leaveHistory: LeaveHistory[] = [
  {
    id: "1",
    type: "Sick Leave",
    dates: "10 Dec - 11 Dec 2025",
    days: 2,
    status: "Approved",
    appliedOn: "09 Dec 2025",
  },
  {
    id: "2",
    type: "Casual Leave",
    dates: "24 Dec 2025",
    days: 1,
    status: "Pending",
    appliedOn: "12 Dec 2025",
  },
  {
    id: "3",
    type: "Privilege Leave",
    dates: "01 Nov - 05 Nov 2025",
    days: 5,
    status: "Rejected",
    appliedOn: "20 Oct 2025",
  },
  {
    id: "4",
    type: "Casual Leave",
    dates: "15 Sep 2025",
    days: 1,
    status: "Approved",
    appliedOn: "10 Sep 2025",
  },
  {
    id: "5",
    type: "Sick Leave",
    dates: "20 Aug - 21 Aug 2025",
    days: 2,
    status: "Approved",
    appliedOn: "20 Aug 2025",
  },
];

export default function LeavesScreen() {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return theme.success;
      case "Pending":
        return "#f59e0b"; // Amber/Orange
      case "Rejected":
        return theme.danger;
      default:
        return theme.textSecondary;
    }
  };

  const renderLeaveTypeCard = (item: LeaveType) => (
    <View key={item.id} style={[styles.card, styles.leaveCard]}>
      <View
        style={[styles.iconContainer, { backgroundColor: item.color + "20" }]}
      >
        <Ionicons name={item.icon as any} size={24} color={item.color} />
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceText}>{item.available}</Text>
        <Text style={styles.totalText}>/ {item.total}</Text>
      </View>
      <Text style={styles.availableLabel}>Available</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Scrollable Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeaderContainer}>
          <Ionicons
            name="pie-chart-outline"
            size={20}
            color={theme.textPrimary}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.sectionHeader}>Leave Balance</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsContainer}
        >
          {leaveTypes.map(renderLeaveTypeCard)}
        </ScrollView>

        <View style={styles.historySection}>
          <View
            style={[
              styles.sectionHeaderContainer,
              { paddingHorizontal: 0, marginBottom: 10 },
            ]}
          >
            <Ionicons
              name="time-outline"
              size={20}
              color={theme.textPrimary}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionHeader}>History</Text>
          </View>
          {leaveHistory.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.historyRow}>
                <Text style={styles.historyType}>{item.type}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(item.status) + "15" },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: getStatusColor(item.status) },
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.dateText}>{item.dates}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.durationText}>
                  {item.days} Day{item.days > 1 ? "s" : ""}
                </Text>
                <Text style={styles.appliedDate}>
                  Applied: {item.appliedOn}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <EndOfListFooter message="No more leave history" />
      </ScrollView>

      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <View style={styles.headerIconBg}>
            <Ionicons name="calendar" size={20} color={theme.primary} />
          </View>
          <Text style={styles.headerTitle}>My Leaves</Text>
        </View>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={() => router.push("/add-leave")}
        >
          <Ionicons
            name="add"
            size={18}
            color="#fff"
            style={{ marginRight: 4 }}
          />
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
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
      backgroundColor: theme.background, // Solid background to hide content behind
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      paddingHorizontal: 20,
      paddingBottom: 15,
      paddingTop: insets.top + 10, // Handle status bar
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
    applyButton: {
      backgroundColor: theme.primary,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 25,
      flexDirection: "row",
      alignItems: "center",
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    applyButtonText: {
      color: "#fff",
      fontWeight: "600",
      fontSize: 14,
    },
    scrollContent: {
      paddingTop: insets.top + 80, // Push content down to start below header
      paddingBottom: 20,
    },
    sectionHeaderContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginLeft: 20,
      marginBottom: 15,
      marginTop: 10,
    },
    sectionHeader: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.textPrimary,
    },
    cardsContainer: {
      paddingHorizontal: 20,
      paddingBottom: 10,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 16,
      marginRight: 12,
      width: 140,
      borderWidth: 1,
      borderColor: theme.border,
    },
    leaveCard: {
      alignItems: "flex-start",
    },
    iconContainer: {
      padding: 8,
      borderRadius: 12,
      marginBottom: 12,
    },
    cardTitle: {
      fontSize: 14,
      color: theme.textSecondary,
      marginBottom: 4,
    },
    balanceContainer: {
      flexDirection: "row",
      alignItems: "baseline",
    },
    balanceText: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.textPrimary,
    },
    totalText: {
      fontSize: 14,
      color: theme.textSecondary,
      marginLeft: 4,
    },
    availableLabel: {
      fontSize: 12,
      color: theme.success,
      marginTop: 4,
      fontWeight: "500",
    },
    historySection: {
      paddingHorizontal: 20,
      marginTop: 10,
    },
    historyCard: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.border,
    },
    historyRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 8,
    },
    historyType: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textPrimary,
    },
    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    statusText: {
      fontSize: 12,
      fontWeight: "600",
    },
    dateText: {
      fontSize: 14,
      color: theme.textSecondary,
      marginBottom: 12,
    },
    metaRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      borderTopWidth: 1,
      borderTopColor: theme.border,
      paddingTop: 12,
    },
    durationText: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.textPrimary,
    },
    appliedDate: {
      fontSize: 12,
      color: theme.textMuted,
    },
  });
