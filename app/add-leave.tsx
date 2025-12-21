import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/components/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function AddLeaveScreen() {
  const { theme: colorScheme } = useAppTheme();
  const theme = Colors[colorScheme];
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [reason, setReason] = useState("");

  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const handleSubmit = () => {
    if (!reason.trim()) {
      Alert.alert("Error", "Please provide a reason for your leave.");
      return;
    }
    Alert.alert("Success", "Leave application submitted successfully!", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  const onStartDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowStartDatePicker(false);
    }

    if (event.type === "dismissed") {
      return;
    }

    if (selectedDate) {
      setStartDate(selectedDate);
      if (selectedDate > endDate) {
        setEndDate(selectedDate);
      }
    }
  };

  const onEndDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowEndDatePicker(false);
    }

    if (event.type === "dismissed") {
      return;
    }

    if (selectedDate) {
      setEndDate(selectedDate);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen
        options={{
          headerShown: false,
          presentation: "modal",
        }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backButton, { borderColor: theme.border }]}
        >
          <Ionicons name="close" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
          Apply for Leave
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Leave Type Selection */}
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          Leave Type
        </Text>
        <View style={styles.typeContainer}>
          {["Casual Leave", "Sick Leave", "Privilege Leave"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                {
                  backgroundColor:
                    leaveType === type ? theme.primary : theme.card,
                  borderColor:
                    leaveType === type ? theme.primary : theme.border,
                },
              ]}
              onPress={() => setLeaveType(type)}
            >
              <Text
                style={[
                  styles.typeText,
                  {
                    color: leaveType === type ? "#ffffff" : theme.textPrimary,
                  },
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selection */}
        <View style={styles.row}>
          <View style={styles.dateInputContainer}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Start Date
            </Text>
            <TouchableOpacity
              style={[
                styles.dateButton,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
              onPress={() => setShowStartDatePicker(!showStartDatePicker)}
            >
              <Ionicons
                name="calendar-outline"
                size={20}
                color={theme.primary}
              />
              <Text style={[styles.dateText, { color: theme.textPrimary }]}>
                {startDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            {showStartDatePicker && Platform.OS !== "web" && (
              <DateTimePicker
                value={startDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={onStartDateChange}
                minimumDate={new Date()}
              />
            )}
            {/* Web Fallback (Simple Text or Alert) */}
            {Platform.OS === "web" && showStartDatePicker && (
              <Text style={{ color: theme.danger, fontSize: 12, marginTop: 4 }}>
                Date picker not supported on web demo
              </Text>
            )}
          </View>

          <View style={styles.dateInputContainer}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              End Date
            </Text>
            <TouchableOpacity
              style={[
                styles.dateButton,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
              onPress={() => setShowEndDatePicker(!showEndDatePicker)}
            >
              <Ionicons
                name="calendar-outline"
                size={20}
                color={theme.primary}
              />
              <Text style={[styles.dateText, { color: theme.textPrimary }]}>
                {endDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            {showEndDatePicker && Platform.OS !== "web" && (
              <DateTimePicker
                value={endDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={onEndDateChange}
                minimumDate={startDate}
              />
            )}
            {Platform.OS === "web" && showEndDatePicker && (
              <Text style={{ color: theme.danger, fontSize: 12, marginTop: 4 }}>
                Date picker not supported on web demo
              </Text>
            )}
          </View>
        </View>

        {/* Duration Display */}
        <View
          style={[
            styles.durationCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.durationLabel, { color: theme.textSecondary }]}>
            Total Duration
          </Text>
          <Text style={[styles.durationValue, { color: theme.primary }]}>
            {Math.max(
              1,
              Math.ceil(
                (endDate.getTime() - startDate.getTime()) /
                  (1000 * 60 * 60 * 24),
              ) + 1,
            )}{" "}
            Days
          </Text>
        </View>

        {/* Reason Input */}
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          Reason for Leave
        </Text>
        <TextInput
          style={[
            styles.textArea,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              color: theme.textPrimary,
            },
          ]}
          multiline
          numberOfLines={4}
          placeholder="Enter your reason here..."
          placeholderTextColor={theme.textMuted}
          value={reason}
          onChangeText={setReason}
        />
      </ScrollView>

      {/* Footer Button */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.background,
            borderColor: theme.border,
            paddingBottom: insets.bottom + 20,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.submitButton, { backgroundColor: theme.primary }]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Submit Application</Text>
          <Ionicons
            name="checkmark-circle-outline"
            size={20}
            color="#ffffff"
            style={{ marginRight: 9 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    marginTop: 10,
  },
  typeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  typeButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  typeText: {
    fontSize: 14,
    fontWeight: "500",
  },
  row: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 20,
  },
  dateInputContainer: {
    flex: 1,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 5,
  },
  dateText: {
    marginLeft: 8,
    fontWeight: "500",
  },
  durationCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  durationLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  durationValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  textArea: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
    height: 120,
    textAlignVertical: "top",
    fontSize: 16,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopWidth: 1,
  },
  submitButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
