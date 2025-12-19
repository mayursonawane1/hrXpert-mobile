import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/components/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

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
    status: 'Approved' | 'Pending' | 'Rejected';
    appliedOn: string;
}

// Mock Data
const leaveTypes: LeaveType[] = [
    { id: '1', title: 'Casual Leave', available: 5, total: 12, color: '#3b82f6', icon: 'cafe' },
    { id: '2', title: 'Sick Leave', available: 8, total: 10, color: '#ef4444', icon: 'medkit' },
    { id: '3', title: 'Privilege Leave', available: 15, total: 18, color: '#10b981', icon: 'airplane' },
];

const leaveHistory: LeaveHistory[] = [
    { id: '1', type: 'Sick Leave', dates: '10 Dec - 11 Dec 2025', days: 2, status: 'Approved', appliedOn: '09 Dec 2025' },
    { id: '2', type: 'Casual Leave', dates: '24 Dec 2025', days: 1, status: 'Pending', appliedOn: '12 Dec 2025' },
    { id: '3', type: 'Privilege Leave', dates: '01 Nov - 05 Nov 2025', days: 5, status: 'Rejected', appliedOn: '20 Oct 2025' },
];

export default function LeavesScreen() {
    const { theme: colorScheme } = useAppTheme();
    const theme = Colors[colorScheme];
    const styles = createStyles(theme);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Approved': return theme.success;
            case 'Pending': return '#f59e0b'; // Amber/Orange
            case 'Rejected': return theme.danger;
            default: return theme.textSecondary;
        }
    };

    const renderLeaveTypeCard = (item: LeaveType) => (
        <View key={item.id} style={[styles.card, styles.leaveCard]}>
            <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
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
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Leaves</Text>
                <TouchableOpacity style={styles.applyButton}>
                    <Text style={styles.applyButtonText}>+ Apply</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <Text style={styles.sectionHeader}>Leave Balance</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsContainer}>
                    {leaveTypes.map(renderLeaveTypeCard)}
                </ScrollView>

                <View style={styles.historySection}>
                    <Text style={styles.sectionHeader}>History</Text>
                    {leaveHistory.map((item) => (
                        <View key={item.id} style={styles.historyCard}>
                            <View style={styles.historyRow}>
                                <Text style={styles.historyType}>{item.type}</Text>
                                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '15' }]}>
                                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                                </View>
                            </View>
                            <Text style={styles.dateText}>{item.dates}</Text>
                            <View style={styles.metaRow}>
                                <Text style={styles.durationText}>{item.days} Day{item.days > 1 ? 's' : ''}</Text>
                                <Text style={styles.appliedDate}>Applied: {item.appliedOn}</Text>
                            </View>
                        </View>
                    ))}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.background,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.textPrimary,
    },
    applyButton: {
        backgroundColor: theme.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    applyButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.textPrimary,
        marginLeft: 20,
        marginBottom: 15,
        marginTop: 10,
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
        elevation: 2,
        shadowColor: theme.textPrimary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    leaveCard: {
        alignItems: 'flex-start'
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
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    balanceText: {
        fontSize: 24,
        fontWeight: 'bold',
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
        fontWeight: '500',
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
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    historyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    historyType: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.textPrimary,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    dateText: {
        fontSize: 14,
        color: theme.textSecondary,
        marginBottom: 12,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: theme.border,
        paddingTop: 12,
    },
    durationText: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.textPrimary,
    },
    appliedDate: {
        fontSize: 12,
        color: theme.textMuted,
    },
});
