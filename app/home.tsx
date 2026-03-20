import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    StatusBar,
    ScrollView,
    BackHandler,
} from 'react-native';

import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FloatingNavBar from '../components/FloatingNavBar';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useAuth } from '../contexts/AuthContext';

interface ScanItem {
    id: string;
    status: 'Completed' | 'Pending';
    type: 'Rail Defect';
    color: 'red' | 'yellow';
}

export default function HomeScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { darkMode } = useDarkMode();
    const { isAuthenticated } = useAuth();

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            router.replace('/splash');
        }
    }, [isAuthenticated]);

    // Prevent back navigation to auth screens
    useEffect(() => {
        const backAction = () => {
            // Prevent default back action on home screen
            return true;
        };

        const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

        return () => backHandler.remove();
    }, []);

    const recentScans: ScanItem[] = [
        { id: '1', status: 'Completed', type: 'Rail Defect', color: 'red' },
        { id: '2', status: 'Pending', type: 'Rail Defect', color: 'yellow' },
        { id: '3', status: 'Pending', type: 'Rail Defect', color: 'yellow' },
        { id: '4', status: 'Completed', type: 'Rail Defect', color: 'red' },
    ];

    // Dynamic styles based on dark mode
    const dynamicStyles = {
        container: {
            backgroundColor: darkMode ? '#242424' : '#F5F5F5',
        },
        text: {
            color: darkMode ? '#FFFFFF' : '#333',
        },
        card: {
            backgroundColor: darkMode ? '#4B4B4B' : '#FFFFFF',
            borderWidth: darkMode ? 1 : 0,
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
        },
        sectionTitle: {
            color: darkMode ? '#FFFFFF' : '#333',
        },
    };



    const handleTutorial = () => {
        router.push('/tutorial');
    };

    const handleScanItem = (scanId: string) => {
        // Navigate to view scan results
        router.push('/view-scan-result');
    };

    const renderScanItem = (item: ScanItem) => (
        <TouchableOpacity
            key={item.id}
            style={styles.scanItem}
            onPress={() => handleScanItem(item.id)}
            activeOpacity={0.7}
        >
            <View style={[styles.scanCard, dynamicStyles.card]}>
                <View style={styles.scanHeader}>
                    <View style={[
                        styles.statusIndicator,
                        { backgroundColor: item.status === 'Completed' ? '#4CAF50' : '#FF9800' }
                    ]} />
                    <Text style={[styles.scanStatus, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>{item.status}</Text>
                </View>

                <View style={styles.scanIconWrapper}>
                    <View style={[
                        styles.scanIconBg,
                        { backgroundColor: item.color === 'red' ? '#FFE5E5' : '#FFF3E0' }
                    ]}>
                        {item.color === 'red' ? (
                            <Ionicons name="warning" size={28} color="#F44336" />
                        ) : (
                            <Ionicons name="alert-circle" size={28} color="#FF9800" />
                        )}
                    </View>
                </View>

                <Text style={[styles.scanType, dynamicStyles.text]}>{item.type}</Text>
                <Text style={[styles.scanDate, { color: darkMode ? 'rgba(255, 255, 255, 0.5)' : '#999' }]}>Today</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <>
            <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} backgroundColor={darkMode ? "#242424" : "#F5F5F5"} />
            <View style={[styles.container, dynamicStyles.container, { paddingTop: insets.top }]}>
                {/* Header - Clean Design */}
                <View style={styles.header}>
                    <View style={styles.headerContent}>
                        {/* Left side - TrackScan Logo */}
                        <Image
                            source={require('../assets/icons/HomeScreen/TrackScan.png.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />

                        {/* Right side - Tutorial Button */}
                        <TouchableOpacity
                            style={styles.tutorialButton}
                            onPress={handleTutorial}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.tutorialIconContainer, dynamicStyles.card]}>
                                <Image
                                    source={require('../assets/icons/HomeScreen/Tutorial.png')}
                                    style={styles.tutorialIcon}
                                    resizeMode="contain"
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Content */}
                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Stats Cards - Single Row Design */}
                    <View style={styles.statsRow}>
                        {/* Card 1: Last Scan */}
                        <View style={[styles.statCard, dynamicStyles.card]}>
                            <View style={styles.statIconContainer}>
                                <Image
                                    source={require('../assets/icons/HomeScreen/Last Scan.png')}
                                    style={styles.statIcon}
                                    resizeMode="contain"
                                />
                            </View>
                            <View style={styles.statContent}>
                                <Text style={[styles.statLabel, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>Last Scan</Text>
                                <Text style={[styles.statValue, dynamicStyles.text]}>26-05-2025</Text>
                            </View>
                        </View>

                        {/* Card 2: Defects Fixed */}
                        <View style={[styles.statCard, dynamicStyles.card]}>
                            <View style={styles.statIconContainer}>
                                <Image
                                    source={require('../assets/icons/HomeScreen/Defect.png')}
                                    style={styles.statIcon}
                                    resizeMode="contain"
                                />
                            </View>
                            <View style={styles.statContent}>
                                <Text style={[styles.statLabel, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>Defects Fixed</Text>
                                <Text style={[styles.statValue, dynamicStyles.text]}>34</Text>
                            </View>
                        </View>
                    </View>

                    {/* Tutorial Banner */}
                    <TouchableOpacity
                        style={styles.tutorialBanner}
                        onPress={handleTutorial}
                        activeOpacity={0.9}
                    >
                        <View style={styles.bannerContent}>
                            <View style={styles.bannerTextContainer}>
                                <Text style={styles.bannerTitle}>Learn TrackScan</Text>
                                <Text style={styles.bannerSubtitle}>Watch tutorial videos to master the app</Text>
                            </View>
                            <View style={styles.bannerIconContainer}>
                                <Ionicons name="play-circle" size={40} color="#FFFFFF" />
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Recent Scans */}
                    <View style={styles.recentScansContainer}>
                        <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>Recent Scans</Text>
                        <View style={styles.scansGrid}>
                            {recentScans.map((item) => renderScanItem(item))}
                        </View>
                    </View>
                </ScrollView>

                {/* Floating Bottom Navigation */}
                <FloatingNavBar currentScreen="home" />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        backgroundColor: 'transparent',
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        width: 60,
        height: 60,
    },
    tutorialButton: {
        padding: 8,
    },
    tutorialIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    tutorialIcon: {
        width: 24,
        height: 24,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 20,
    },
    statCard: {
        width: 180,
        height: 90,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statIconContainer: {
        marginRight: 16,
    },
    statIcon: {
        width: 36,
        height: 36,
    },
    statContent: {
        flex: 1,
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },

    // Tutorial Banner
    tutorialBanner: {
        backgroundColor: '#4285F4',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
    },
    bannerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    bannerTextContainer: {
        flex: 1,
    },
    bannerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    bannerSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    bannerIconContainer: {
        marginLeft: 16,
    },
    recentScansContainer: {
        marginBottom: 120,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
        marginBottom: 16,
    },
    scansGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    scanItem: {
        width: '48%',
        marginBottom: 16,
    },
    scanCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    scanHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    statusIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    scanStatus: {
        fontSize: 12,
        fontWeight: '500',
        color: '#666',
    },
    scanIconWrapper: {
        alignItems: 'center',
        marginBottom: 12,
    },
    scanIconBg: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scanType: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
        marginBottom: 4,
    },
    scanDate: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
    },
    floatingNav: {
        position: 'absolute',
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'transparent',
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
        backgroundColor: '#5A9B97',
        borderColor: '#5A9B97',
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