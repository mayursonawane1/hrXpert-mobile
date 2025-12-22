import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/components/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PAYSLIPS } from "@/constants/payslips";

export default function PayslipDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);

  const payslip = MOCK_PAYSLIPS.find((p) => p.id === id);

  const formatCurrency = (amount: number) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  if (!payslip) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: theme.textPrimary }}>Payslip not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ color: theme.primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payslip Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainCard}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.monthText}>{payslip.month} {payslip.year}</Text>
              <Text style={styles.dateText}>Paid on {payslip.paymentDate}</Text>
            </View>
            <View style={styles.statusChip}>
              <Text style={styles.statusText}>{payslip.status}</Text>
            </View>
          </View>

          <View style={styles.netPayContainer}>
            <Text style={styles.label}>Net Pay</Text>
            <Text style={styles.netPayAmount}>{formatCurrency(payslip.netPay)}</Text>
          </View>

          <View style={styles.divider} />

          {/* Earnings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Earnings</Text>
            {payslip.earningsBreakdown?.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowValue}>{formatCurrency(item.amount)}</Text>
              </View>
            ))}
            <View style={[styles.row, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Earnings</Text>
              <Text style={styles.totalValue}>{formatCurrency(payslip.earnings)}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Deductions */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.danger }]}>Deductions</Text>
            {payslip.deductionsBreakdown?.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={[styles.rowValue, { color: theme.danger }]}>-{formatCurrency(item.amount)}</Text>
              </View>
            ))}
             <View style={[styles.row, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Deductions</Text>
              <Text style={[styles.totalValue, { color: theme.danger }]}>-{formatCurrency(payslip.deductions)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.downloadButton}>
            <Ionicons name="download-outline" size={20} color="#fff" />
            <Text style={styles.downloadButtonText}>Download PDF</Text>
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
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingTop: insets.top + 10,
      paddingBottom: 15,
      backgroundColor: theme.background,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      zIndex: 10,
    },
    backButton: {
      width: 40,
      height: 40,
      justifyContent: "center",
      alignItems: "flex-start",
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.textPrimary,
    },
    scrollContent: {
      padding: 20,
      paddingBottom: 100,
    },
    mainCard: {
      backgroundColor: theme.card,
      borderRadius: 24,
      padding: 24,
      borderWidth: 1,
      borderColor: theme.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 20,
    },
    monthText: {
      fontSize: 20,
      fontWeight: "bold",
      color: theme.textPrimary,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    statusChip: {
      backgroundColor: "rgba(16, 185, 129, 0.15)",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    statusText: {
      color: theme.success,
      fontSize: 12,
      fontWeight: "600",
    },
    netPayContainer: {
      marginBottom: 24,
    },
    label: {
      fontSize: 14,
      color: theme.textSecondary,
      marginBottom: 4,
    },
    netPayAmount: {
      fontSize: 32,
      fontWeight: "800",
      color: theme.textPrimary,
    },
    divider: {
      height: 1,
      backgroundColor: theme.border,
      marginVertical: 20,
    },
    section: {
      marginBottom: 10,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.textPrimary,
      marginBottom: 16,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    totalRow: {
      marginTop: 8,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.border,
      marginBottom: 0,
    },
    rowLabel: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    rowValue: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.textPrimary,
    },
    totalLabel: {
      fontSize: 15,
      fontWeight: "600",
      color: theme.textPrimary,
    },
    totalValue: {
      fontSize: 15,
      fontWeight: "700",
      color: theme.textPrimary,
    },
    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.background,
      padding: 20,
      paddingBottom: insets.bottom + 20,
      borderTopWidth: 1,
      borderTopColor: theme.border,
    },
    downloadButton: {
      backgroundColor: theme.primary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 16,
      borderRadius: 16,
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    downloadButtonText: {
      color: "#fff",
      fontWeight: "600",
      marginLeft: 8,
      fontSize: 16,
    },
  });
