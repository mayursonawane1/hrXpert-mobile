import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/components/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock data for attendance
const attendanceData: Record<string, { status: 'present' | 'absent' }> = {
    '2025-12-01': { status: 'present' },
    '2025-12-02': { status: 'present' },
    '2025-12-03': { status: 'absent' },
    '2025-12-04': { status: 'present' },
    '2025-12-05': { status: 'present' },
    '2025-12-08': { status: 'present' },
    '2025-12-09': { status: 'present' },
    '2025-12-10': { status: 'absent' },
    '2025-12-11': { status: 'present' },
    '2025-12-12': { status: 'present' },
};

export default function CalendarScreen() {
    const { theme: colorScheme } = useAppTheme();
    const theme = Colors[colorScheme];
    const styles = createStyles(theme);

    const getMarkedDates = () => {
        const marked: any = {};
        Object.keys(attendanceData).forEach((date) => {
            const status = attendanceData[date].status;
            if (status === 'present') {
                marked[date] = {
                    customStyles: {
                        container: {
                            backgroundColor: theme.success,
                            borderRadius: 8,
                        },
                        text: {
                            color: '#ffffff',
                            fontWeight: 'bold',
                        },
                    },
                };
            } else if (status === 'absent') {
                marked[date] = {
                    customStyles: {
                        container: {
                            backgroundColor: theme.danger,
                            borderRadius: 8,
                        },
                        text: {
                            color: '#ffffff',
                            fontWeight: 'bold',
                        },
                    },
                };
            }
        });
        // Mark today
        const today = new Date().toISOString().split('T')[0];
        if (!marked[today]) {
            marked[today] = {
                customStyles: {
                    container: {
                        borderColor: theme.primary,
                        borderWidth: 1,
                        borderRadius: 8
                    },
                    text: {
                        color: theme.textPrimary,
                        fontWeight: 'bold',
                    }
                }
            }
        }
        return marked;
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Attendance</Text>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.calendarContainer}>
                    <Calendar
                        markingType={'custom'}
                        markedDates={getMarkedDates()}
                        theme={{
                            backgroundColor: theme.card,
                            calendarBackground: theme.card,
                            textSectionTitleColor: theme.textSecondary,
                            selectedDayBackgroundColor: theme.primary,
                            selectedDayTextColor: '#ffffff',
                            todayTextColor: theme.primary,
                            dayTextColor: theme.textPrimary,
                            textDisabledColor: theme.textMuted,
                            dotColor: theme.primary,
                            selectedDotColor: '#ffffff',
                            arrowColor: theme.primary,
                            monthTextColor: theme.textPrimary,
                            indicatorColor: theme.primary,
                            textDayFontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
                            textMonthFontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
                            textDayHeaderFontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
                            textDayFontWeight: '500',
                            textMonthFontWeight: 'bold',
                            textDayHeaderFontWeight: '500',
                            textDayFontSize: 16,
                            textMonthFontSize: 18,
                            textDayHeaderFontSize: 14
                        }}
                        enableSwipeMonths={true}
                    />
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <View style={[styles.statIndicator, { backgroundColor: theme.success }]} />
                        <View>
                            <Text style={styles.statValue}>8</Text>
                            <Text style={styles.statLabel}>Present</Text>
                        </View>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIndicator, { backgroundColor: theme.danger }]} />
                        <View>
                            <Text style={styles.statValue}>2</Text>
                            <Text style={styles.statLabel}>Absent</Text>
                        </View>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIndicator, { backgroundColor: theme.textMuted }]} />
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
                        <View style={[styles.activityDot, { backgroundColor: theme.success }]} />
                        <View style={styles.activityContent}>
                            <Text style={styles.activityDate}>Dec 12, 2025</Text>
                            <Text style={styles.activityStatus}>Swiped In at 9:00 AM</Text>
                        </View>
                    </View>
                    <View style={styles.activityItem}>
                        <View style={[styles.activityDot, { backgroundColor: theme.success }]} />
                        <View style={styles.activityContent}>
                            <Text style={styles.activityDate}>Dec 11, 2025</Text>
                            <Text style={styles.activityStatus}>Swiped In at 9:15 AM</Text>
                        </View>
                    </View>
                    <View style={styles.activityItem}>
                        <View style={[styles.activityDot, { backgroundColor: theme.danger }]} />
                        <View style={styles.activityContent}>
                            <Text style={styles.activityDate}>Dec 10, 2025</Text>
                            <Text style={styles.activityStatus}>Absent</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: theme.background,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.textPrimary,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    calendarContainer: {
        margin: 20,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: theme.card,
        elevation: 2, // For Android shadow
        shadowColor: theme.textPrimary, // For iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.card,
        padding: 12,
        borderRadius: 12,
        marginHorizontal: 5,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    statIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.textPrimary,
    },
    statLabel: {
        fontSize: 12,
        color: theme.textSecondary,
    },
    infoSection: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.textPrimary,
        marginBottom: 15,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingLeft: 10,
    },
    activityDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 15,
    },
    activityContent: {
        flex: 1,
    },
    activityDate: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.textPrimary,
        marginBottom: 2,
    },
    activityStatus: {
        fontSize: 13,
        color: theme.textSecondary,
    },
});
