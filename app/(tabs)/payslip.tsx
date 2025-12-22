import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/components/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { EndOfListFooter } from "@/components/EndOfListFooter";
import { MOCK_PAYSLIPS, Payslip } from "@/constants/payslips";

export default function PaySlipScreen() {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);
  const router = useRouter();

  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const years = ["All", "2025", "2024"];
  const statuses = ["All", "Paid", "Processing"];

  const filteredPayslips = MOCK_PAYSLIPS.filter((item) => {
    const yearMatch = selectedYear === "All" || item.year === selectedYear;
    const statusMatch =
      selectedStatus === "All" || item.status === selectedStatus;
    return yearMatch && statusMatch;
  });

  const latestPayslip =
    filteredPayslips.length > 0 ? filteredPayslips[0] : null;
  const historyPayslips =
    filteredPayslips.length > 0 ? filteredPayslips.slice(1) : [];

  const formatCurrency = (amount: number) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  const renderLatestPayslip = () => {
    if (!latestPayslip) return null;

    return (
      <View style={styles.featuredCard}>
        <View style={styles.featuredHeader}>
          <View>
            <Text style={styles.featuredLabel}>Latest Payslip</Text>
            <Text style={styles.featuredDate}>
              {latestPayslip.month} {latestPayslip.year}
            </Text>
          </View>
          <View style={styles.statusChip}>
            <Text style={styles.statusText}>{latestPayslip.status}</Text>
          </View>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.netPayLabel}>Net Pay</Text>
          <Text style={styles.netPayAmount}>
            {formatCurrency(latestPayslip.netPay)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.breakdownRow}>
          <View>
            <Text style={styles.breakdownLabel}>Earnings</Text>
            <Text style={styles.earningText}>
              {formatCurrency(latestPayslip.earnings)}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.breakdownLabel}>Deductions</Text>
            <Text style={styles.deductionText}>
              {formatCurrency(latestPayslip.deductions)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.downloadButtonMain}
          onPress={() =>
            router.push({
              pathname: "/payslip/[id]",
              params: { id: latestPayslip.id },
            })
          }
        >
          <Ionicons name="eye-outline" size={20} color="#fff" />
          <Text style={styles.downloadButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderHistoryItem = ({ item }: { item: Payslip }) => (
    <TouchableOpacity
      style={styles.historyCard}
      onPress={() =>
        router.push({ pathname: "/payslip/[id]", params: { id: item.id } })
      }
    >
      <View style={styles.historyIcon}>
        <Ionicons
          name="document-text-outline"
          size={24}
          color={theme.primary}
        />
      </View>
      <View style={styles.historyContent}>
        <Text style={styles.historyMonth}>
          {item.month} {item.year}
        </Text>
        <Text style={styles.historyDate}>Paid on {item.paymentDate}</Text>
      </View>
      <View style={styles.historyRight}>
        <Text style={styles.historyAmount}>{formatCurrency(item.netPay)}</Text>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.textSecondary}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Scrollable Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderLatestPayslip()}

        {historyPayslips.length > 0 && (
          <>
            <View style={styles.sectionHeaderContainer}>
              <Text style={styles.sectionHeader}>History</Text>
            </View>

            <View style={styles.listContainer}>
              {historyPayslips.map((item) => (
                <React.Fragment key={item.id}>
                  {renderHistoryItem({ item })}
                </React.Fragment>
              ))}
            </View>
          </>
        )}

        {filteredPayslips.length === 0 && (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: theme.textSecondary }}>
              No payslips found matching filters.
            </Text>
          </View>
        )}

        <EndOfListFooter message="No older payslips" />
      </ScrollView>

      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <View style={styles.headerIconBg}>
            <Ionicons name="receipt-outline" size={20} color={theme.primary} />
          </View>
          <Text style={styles.headerTitle}>Pay Slips</Text>
        </View>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setFilterModalVisible(true)}
        >
          <Ionicons name="filter-outline" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setFilterModalVisible(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Payslips</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
            </View>

            <Text style={styles.filterLabel}>Year</Text>
            <View style={styles.filterOptions}>
              {years.map((year) => (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.filterOption,
                    selectedYear === year && styles.filterOptionSelected,
                    selectedYear === year && { backgroundColor: theme.primary },
                  ]}
                  onPress={() => setSelectedYear(year)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      { color: theme.textPrimary },
                      selectedYear === year && { color: "#fff" },
                    ]}
                  >
                    {year}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterLabel}>Status</Text>
            <View style={styles.filterOptions}>
              {statuses.map((status) => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.filterOption,
                    selectedStatus === status && styles.filterOptionSelected,
                    selectedStatus === status && {
                      backgroundColor: theme.primary,
                    },
                  ]}
                  onPress={() => setSelectedStatus(status)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      { color: theme.textPrimary },
                      selectedStatus === status && { color: "#fff" },
                    ]}
                  >
                    {status}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.applyButton, { backgroundColor: theme.primary }]}
              onPress={() => setFilterModalVisible(false)}
            >
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
    filterBtn: {
      padding: 8,
      backgroundColor: theme.card,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border, // Add border to match icon bg style slightly
    },
    scrollContent: {
      paddingTop: insets.top + 80, // Space for header
      paddingBottom: 20,
    },
    featuredCard: {
      margin: 20,
      backgroundColor: theme.cardHeader, // Dark card for contrast even in light mode if defined, or fallback to primary
      borderRadius: 24,
      padding: 24,
      elevation: 4,
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
    },
    featuredHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 20,
    },
    featuredLabel: {
      fontSize: 14,
      color: "#94a3b8",
      fontWeight: "500",
    },
    featuredDate: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#fff",
      marginTop: 4,
    },
    statusChip: {
      backgroundColor: "rgba(16, 185, 129, 0.2)", // Green transparent
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
    },
    statusText: {
      color: "#34d399",
      fontSize: 12,
      fontWeight: "600",
    },
    amountContainer: {
      marginBottom: 20,
    },
    netPayLabel: {
      fontSize: 14,
      color: "#94a3b8",
    },
    netPayAmount: {
      fontSize: 36,
      fontWeight: "800",
      color: "#fff",
      marginTop: 4,
      letterSpacing: 0.5,
    },
    divider: {
      height: 1,
      backgroundColor: "rgba(255,255,255,0.1)",
      marginBottom: 20,
    },
    breakdownRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 24,
    },
    breakdownLabel: {
      fontSize: 12,
      color: "#94a3b8",
      marginBottom: 4,
    },
    earningText: {
      fontSize: 16,
      color: "#fff",
      fontWeight: "600",
    },
    deductionText: {
      fontSize: 16,
      color: "#ef4444", // Red for deductions
      fontWeight: "600",
    },
    downloadButtonMain: {
      backgroundColor: theme.primary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 14,
      borderRadius: 16,
    },
    downloadButtonText: {
      color: "#fff",
      fontWeight: "600",
      marginLeft: 8,
      fontSize: 15,
    },
    sectionHeaderContainer: {
      paddingHorizontal: 20,
      marginBottom: 10,
    },
    sectionHeader: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.textPrimary,
    },
    listContainer: {
      paddingHorizontal: 20,
    },
    historyCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 16,
      marginBottom: 12,
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
    },
    historyIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.background,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    historyContent: {
      flex: 1,
    },
    historyMonth: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textPrimary,
      marginBottom: 2,
    },
    historyDate: {
      fontSize: 12,
      color: theme.textSecondary,
    },
    historyRight: {
      alignItems: "flex-end",
    },
    historyAmount: {
      fontSize: 15,
      fontWeight: "600",
      color: theme.textPrimary,
      marginBottom: 4,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    modalContent: {
      backgroundColor: theme.card,
      borderRadius: 24,
      padding: 24,
      width: "100%",
      maxWidth: 400,
      elevation: 5,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: theme.textPrimary,
    },
    filterLabel: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textPrimary,
      marginTop: 10,
      marginBottom: 10,
    },
    filterOptions: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
      marginBottom: 20,
    },
    filterOption: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.background,
    },
    filterOptionSelected: {
      borderColor: theme.primary,
    },
    filterOptionText: {
      fontSize: 14,
      fontWeight: "500",
    },
    applyButton: {
      paddingVertical: 14,
      borderRadius: 16,
      alignItems: "center",
      marginTop: 10,
    },
    applyButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
  });
