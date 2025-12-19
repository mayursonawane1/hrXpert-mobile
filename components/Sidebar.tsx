import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    Platform,
    Alert,
} from 'react-native';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
    runOnJS,
} from 'react-native-reanimated';
import { useAppTheme } from './ThemeContext';
import { Colors } from '@/constants/theme';
import { authService } from '@/services/auth.service';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.8;

interface SidebarProps {
    visible: boolean;
    onClose: () => void;
}

export default function Sidebar({ visible, onClose }: SidebarProps) {
    const { theme: colorScheme, toggleTheme } = useAppTheme();
    const theme = Colors[colorScheme];
    const router = useRouter();

    // Animation State
    const translateX = useSharedValue(-SIDEBAR_WIDTH);
    const backdropOpacity = useSharedValue(0);

    // Internal visibility state
    const [show, setShow] = useState(visible);

    useEffect(() => {
        if (visible) {
            setShow(true);
            translateX.value = withTiming(0, {
                duration: 300,
                easing: Easing.out(Easing.quad),
            });
            backdropOpacity.value = withTiming(0.5, { duration: 300 });
        } else {
            translateX.value = withTiming(-SIDEBAR_WIDTH, {
                duration: 250,
                easing: Easing.in(Easing.quad),
            }, (finished) => {
                if (finished) {
                    runOnJS(setShow)(false);
                }
            });
            backdropOpacity.value = withTiming(0, { duration: 250 });
        }
    }, [visible]);

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        await authService.logout();
                        // Explicitly navigate to the index route
                        router.replace('/index');
                    }
                }
            ]
        );
    };

    const animatedSidebarStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const animatedBackdropStyle = useAnimatedStyle(() => ({
        opacity: backdropOpacity.value,
    }));

    if (!show) return null;

    return (
        <View style={styles.overlay} pointerEvents="box-none">
            {/* Backdrop */}
            <Animated.View style={[styles.backdrop, animatedBackdropStyle]}>
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                    activeOpacity={1}
                />
            </Animated.View>

            {/* Sidebar Content */}
            <Animated.View
                style={[
                    styles.sidebar,
                    animatedSidebarStyle,
                    { backgroundColor: theme.background, borderColor: theme.border },
                ]}
            >
                {/* Header with Profile & Theme Toggle */}
                <View style={[styles.profileHeader, { borderBottomColor: theme.border }]}>
                    <View style={styles.profileContent}>
                        <View style={styles.profileImageContainer}>
                            <ImagePlaceholder theme={theme} />
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={[styles.profileName, { color: theme.textPrimary }]}>Mayur Sonawane</Text>
                            <Text style={[styles.profileRole, { color: theme.textSecondary }]}>HR Manager</Text>
                        </View>
                    </View>

                    {/* Top Right Theme Toggle Icon */}
                    <TouchableOpacity
                        style={[styles.themeIconBtn, { backgroundColor: colorScheme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }]}
                        onPress={() => toggleTheme()}
                    >
                        <Ionicons
                            name={colorScheme === 'dark' ? 'sunny' : 'moon'}
                            size={22}
                            color={theme.primary}
                        />
                    </TouchableOpacity>
                </View>

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    <MenuItem
                        icon="person-outline"
                        label="My Profile"
                        theme={theme}
                    />
                    <MenuItem
                        icon="settings-outline"
                        label="Settings"
                        theme={theme}
                    />
                    {/* Add more items here if needed */}
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                    style={[styles.logoutButton, { borderTopColor: theme.border }]}
                    onPress={handleLogout}
                >
                    <MaterialIcons name="logout" size={24} color={theme.danger} />
                    <Text style={[styles.logoutText, { color: theme.danger }]}>Logout</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

// Helper Components
const MenuItem = ({ icon, label, theme }: { icon: any, label: string, theme: any }) => (
    <TouchableOpacity style={styles.menuItem}>
        <Ionicons name={icon} size={24} color={theme.textSecondary} style={styles.menuIcon} />
        <Text style={[styles.menuText, { color: theme.textPrimary }]}>{label}</Text>
    </TouchableOpacity>
);

const ImagePlaceholder = ({ theme }: { theme: any }) => (
    <View style={[styles.imagePlaceholder, { backgroundColor: 'rgba(255, 80, 53, 0.1)' }]}>
        <FontAwesome5 name="user" size={24} color={theme.primary} />
    </View>
);

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 1000,
        elevation: 1000,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#000',
    },
    sidebar: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: SIDEBAR_WIDTH,
        borderRightWidth: 1,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },
    profileHeader: {
        padding: 24,
        borderBottomWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', // Push items to edges
    },
    profileContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileImageContainer: {
        marginRight: 16,
    },
    imagePlaceholder: {
        width: 50, // Slightly smaller to fit header nicely
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileInfo: {
        // 
    },
    profileName: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    profileRole: {
        fontSize: 12,
    },
    themeIconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuContainer: {
        padding: 24,
        flex: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    menuIcon: {
        marginRight: 16,
        width: 24,
    },
    menuText: {
        fontSize: 16,
        fontWeight: '500',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
        borderTopWidth: 1,
        marginBottom: 20,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 12,
    },
});
