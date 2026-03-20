import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDarkMode } from '../contexts/DarkModeContext';

interface FloatingNavBarProps {
    currentScreen?: string;
}

export default function FloatingNavBar({ currentScreen }: FloatingNavBarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const insets = useSafeAreaInsets();
    const { darkMode } = useDarkMode();

    // Determine current active tab based on pathname or prop
    const getActiveTab = () => {
        if (currentScreen) return currentScreen;
        
        switch (pathname) {
            case '/home':
            case '/':
                return 'home';
            case '/start-scan':
                return 'scan';
            case '/scan-history':
                return 'history';
            case '/profile-settings':
                return 'profile';
            default:
                return 'other';
        }
    };

    const activeTab = getActiveTab();

    const handleNavigation = (screen: string) => {
        switch (screen) {
            case 'back':
                // Only allow back navigation if not on home screen and not going to auth screens
                if (activeTab !== 'home') {
                    // Check if we can safely go back without hitting auth screens
                    const currentPath = pathname;
                    const authScreens = ['/splash', '/login', '/otp'];
                    
                    // Only go back if we're not on an auth screen
                    if (!authScreens.includes(currentPath)) {
                        router.back();
                    } else {
                        // If somehow on auth screen, redirect to home
                        router.replace('/home');
                    }
                }
                break;
            case 'home':
                router.push('/home');
                break;
            case 'scan':
                router.push('/start-scan');
                break;
            case 'history':
                router.push('/scan-history');
                break;
            case 'profile':
                router.push('/profile-settings');
                break;
        }
    };

    // Check if back button should be disabled
    const isBackButtonDisabled = activeTab === 'home';

    // Dynamic styles based on dark mode
    const dynamicStyles = {
        circle: {
            backgroundColor: darkMode ? '#4B4B4B' : '#FFFFFF',
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : '#E0E0E0',
        },
        circleDisabled: {
            backgroundColor: darkMode ? '#2A2A2A' : '#F5F5F5',
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.2)' : '#E0E0E0',
        },
    };

    return (
        <View style={[styles.floatingNav, { bottom: insets.bottom + 20 }]}>
            <TouchableOpacity
                style={styles.floatingNavItem}
                onPress={() => handleNavigation('back')}
                activeOpacity={isBackButtonDisabled ? 1 : 0.7}
                disabled={isBackButtonDisabled}
            >
                <View style={[
                    styles.floatingNavCircle,
                    dynamicStyles.circle,
                    isBackButtonDisabled && { ...styles.floatingNavCircleDisabled, ...dynamicStyles.circleDisabled }
                ]}>
                    <Ionicons 
                        name="arrow-back" 
                        size={24} 
                        color={isBackButtonDisabled ? '#CCCCCC' : '#5A9B97'} 
                    />
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.floatingNavItem}
                onPress={() => handleNavigation('home')}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.floatingNavCircle,
                    dynamicStyles.circle,
                    activeTab === 'home' && { backgroundColor: darkMode ? '#242424' : '#135764', borderColor: darkMode ? '#242424' : '#135764' }
                ]}>
                    <Ionicons
                        name="home"
                        size={24}
                        color={activeTab === 'home' ? '#FFFFFF' : '#5A9B97'}
                    />
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.floatingNavItem}
                onPress={() => handleNavigation('scan')}
                activeOpacity={0.7}
            >
                <View style={styles.floatingNavCenter}>
                    <View style={styles.floatingNavCenterInner}>
                        <Ionicons name="add" size={32} color="#FFFFFF" />
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.floatingNavItem}
                onPress={() => handleNavigation('history')}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.floatingNavCircle,
                    dynamicStyles.circle,
                    activeTab === 'history' && { backgroundColor: darkMode ? '#242424' : '#135764', borderColor: darkMode ? '#242424' : '#135764' }
                ]}>
                    <Ionicons
                        name="document-text"
                        size={24}
                        color={activeTab === 'history' ? '#FFFFFF' : '#5A9B97'}
                    />
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.floatingNavItem}
                onPress={() => handleNavigation('profile')}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.floatingNavCircle,
                    dynamicStyles.circle,
                    activeTab === 'profile' && { backgroundColor: darkMode ? '#242424' : '#135764', borderColor: darkMode ? '#242424' : '#135764' }
                ]}>
                    <Ionicons
                        name="person"
                        size={24}
                        color={activeTab === 'profile' ? '#FFFFFF' : '#5A9B97'}
                    />
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    floatingNav: {
        position: 'absolute',
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'transparent',
        zIndex: 1000,
    },
    floatingNavItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    floatingNavCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    floatingNavCircleActive: {
        backgroundColor: '#135764',
        borderColor: '#135764',
    },
    floatingNavCircleDisabled: {
        backgroundColor: '#F5F5F5',
        borderColor: '#E0E0E0',
        opacity: 0.6,
    },
    floatingNavCenter: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    floatingNavCenterInner: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
});