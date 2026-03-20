import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Modal,
    Animated,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useAuth } from '../contexts/AuthContext';

const { height } = Dimensions.get('window');

interface DefectType {
    id: number;
    type: string;
    severity: 'high' | 'medium';
    riskScore: number;
    distance: string;
    estimatedTime: string;
    description: string;
    recommendation: string;
}

export default function ViewScanResultScreen() {
    const router = useRouter();
    const { darkMode } = useDarkMode();
    const { isAuthenticated } = useAuth();
    const [showDefectDetails, setShowDefectDetails] = useState(false);
    const [selectedDefect, setSelectedDefect] = useState<DefectType | null>(null);
    const [activeTab, setActiveTab] = useState('Details');
    const [slideAnim] = useState(new Animated.Value(height));
    const [fadeAnim] = useState(new Animated.Value(0));

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            router.replace('/splash');
        }
    }, [isAuthenticated]);

    const handleGoBack = () => {
        router.back();
    };

    const handleDefectPress = (defect: DefectType) => {
        setSelectedDefect(defect);
        setShowDefectDetails(true);

        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
                tension: 65,
                friction: 11,
            })
        ]).start();
    };

    const closeDefectDetails = () => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: height,
                useNativeDriver: true,
                tension: 65,
                friction: 11,
            })
        ]).start(() => {
            setShowDefectDetails(false);
            setSelectedDefect(null);
        });
    };

    const handleFixNow = () => {
        closeDefectDetails();
        router.push('/defect-navigation');
    };

    const defects: DefectType[] = [
        {
            id: 1,
            type: 'Rail Defect',
            severity: 'high' as const,
            riskScore: 85,
            distance: '2.3 km',
            estimatedTime: '15 min',
            description: 'Critical rail crack detected on the main track. Immediate attention required to prevent potential derailment.',
            recommendation: 'Replace the damaged rail section immediately. Implement temporary speed restrictions until repair is completed.',
        },
        {
            id: 2,
            type: 'Rail Defect',
            severity: 'medium' as const,
            riskScore: 65,
            distance: '1.8 km',
            estimatedTime: '12 min',
            description: 'Minor surface wear detected on rail head. Monitor for progression.',
            recommendation: 'Schedule maintenance within 2 weeks. Apply rail grinding if wear exceeds threshold.',
        },
        {
            id: 3,
            type: 'Rail Defect',
            severity: 'medium' as const,
            riskScore: 58,
            distance: '3.1 km',
            estimatedTime: '20 min',
            description: 'Bolt loosening detected in rail joint. Potential safety concern.',
            recommendation: 'Tighten bolts to specified torque. Inspect adjacent joints for similar issues.',
        },
        {
            id: 4,
            type: 'Rail Defect',
            severity: 'high' as const,
            riskScore: 92,
            distance: '0.9 km',
            estimatedTime: '8 min',
            description: 'Severe rail fracture identified. High risk of complete failure.',
            recommendation: 'Immediate track closure required. Emergency repair team deployment necessary.',
        },
    ];

    const renderDefectCard = (defect: DefectType) => {
        const isHighSeverity = defect.severity === 'high';

        return (
            <TouchableOpacity
                key={defect.id}
                style={[
                    styles.defectCard,
                    { backgroundColor: isHighSeverity ? 'rgba(255, 99, 99, 0.1)' : 'rgba(255, 193, 7, 0.1)' }
                ]}
                onPress={() => handleDefectPress(defect)}
            >
                <View style={styles.defectImagePlaceholder}>
                    <Ionicons
                        name="image-outline"
                        size={40}
                        color="rgba(0, 0, 0, 0.3)"
                    />
                </View>
                <View style={[
                    styles.defectInfo,
                    { backgroundColor: isHighSeverity ? 'rgba(255, 99, 99, 0.2)' : 'rgba(255, 193, 7, 0.2)' }
                ]}>
                    <Ionicons
                        name={isHighSeverity ? "warning" : "alert-circle"}
                        size={16}
                        color={isHighSeverity ? "#FF6363" : "#FFC107"}
                    />
                    <Text style={[
                        styles.defectText,
                        { color: isHighSeverity ? "#FF6363" : "#FFC107" }
                    ]}>
                        {defect.type}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    // Dynamic styles based on dark mode
    const dynamicStyles = {
        container: {
            backgroundColor: darkMode ? '#242424' : '#135764',
        },
        contentWrapper: {
            backgroundColor: darkMode ? '#242424' : Color.colorWhite,
        },
        text: {
            color: darkMode ? '#FFFFFF' : Color.colorBlack,
        },
        card: {
            backgroundColor: darkMode ? '#4B4B4B' : 'rgba(0, 0, 0, 0.02)',
            borderWidth: darkMode ? 1 : 0,
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
        },
        modalContainer: {
            backgroundColor: darkMode ? '#4B4B4B' : Color.colorWhite,
        },
    };

    return (
        <SafeAreaView style={[styles.container, dynamicStyles.container]}>
            <StatusBar barStyle="light-content" backgroundColor={darkMode ? "#242424" : "#135764"} />

            {/* Header - Device Status Indicator */}
            <View style={[styles.header, { backgroundColor: darkMode ? '#242424' : '#135764' }]}>
                <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
                    <Ionicons name="arrow-back" size={24} color={Color.colorWhite} />
                </TouchableOpacity>

                {/* Stats Cards Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>2.5Km</Text>
                        <Text style={styles.statLabel}>Distance Scanned</Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>9</Text>
                        <Text style={styles.statLabel}>Defect Found</Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>45min</Text>
                        <Text style={styles.statLabel}>Scan Duration</Text>
                    </View>
                </View>
            </View>

            {/* Content */}
            <View style={[styles.contentWrapper, dynamicStyles.contentWrapper]}>
                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={[styles.sectionTitle, dynamicStyles.text]}>Defect Identified in this scan</Text>

                    <View style={styles.defectsGrid}>
                        {defects.map((defect, index) => {
                            if (index % 2 === 0) {
                                return (
                                    <View key={`row-${index}`} style={styles.defectRow}>
                                        {renderDefectCard(defect)}
                                        {defects[index + 1] && renderDefectCard(defects[index + 1])}
                                    </View>
                                );
                            }
                            return null;
                        })}
                    </View>
                </ScrollView>
            </View>

            {/* Defect Details Modal */}
            <Modal
                visible={showDefectDetails}
                transparent={true}
                animationType="none"
                onRequestClose={closeDefectDetails}
            >
                <Animated.View
                    style={[
                        styles.modalOverlay,
                        {
                            opacity: fadeAnim
                        }
                    ]}
                >
                    <TouchableOpacity
                        style={styles.modalBackground}
                        onPress={closeDefectDetails}
                        activeOpacity={1}
                    />
                    <Animated.View
                        style={[
                            styles.defectDetailsContainer,
                            dynamicStyles.modalContainer,
                            {
                                transform: [{ translateY: slideAnim }]
                            }
                        ]}
                    >
                        {/* Header with tabs */}
                        <View style={styles.detailsHeader}>
                            <View style={styles.dragHandle} />

                            {/* Tab buttons */}
                            <View style={styles.tabContainer}>
                                {['Details', 'Images', 'Location'].map((tab) => (
                                    <TouchableOpacity
                                        key={tab}
                                        style={[
                                            styles.tabButton,
                                            activeTab === tab && styles.activeTabButton
                                        ]}
                                        onPress={() => setActiveTab(tab)}
                                    >
                                        <Text style={[
                                            styles.tabText,
                                            activeTab === tab && styles.activeTabText
                                        ]}>
                                            {tab}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Content */}
                        <ScrollView style={styles.detailsContent}>
                            {activeTab === 'Details' && selectedDefect && (
                                <View style={styles.detailsTab}>
                                    {/* Risk Score */}
                                    <View style={[styles.infoCard, dynamicStyles.card]}>
                                        <Text style={[styles.infoLabel, dynamicStyles.text]}>Risk Score</Text>
                                        <View style={styles.riskScoreContainer}>
                                            <Text style={[
                                                styles.riskScore,
                                                { color: selectedDefect.severity === 'high' ? '#FF6363' : '#FFC107' }
                                            ]}>
                                                {selectedDefect.riskScore}/100
                                            </Text>
                                            <View style={[
                                                styles.riskIndicator,
                                                { backgroundColor: selectedDefect.severity === 'high' ? '#FF6363' : '#FFC107' }
                                            ]} />
                                        </View>
                                    </View>

                                    {/* Distance & Time */}
                                    <View style={styles.locationInfo}>
                                        <View style={[styles.locationCard, dynamicStyles.card]}>
                                            <Ionicons name="location-outline" size={20} color={darkMode ? '#242424' : '#135764'} />
                                            <Text style={[styles.locationLabel, { color: darkMode ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }]}>Distance</Text>
                                            <Text style={[styles.locationValue, dynamicStyles.text]}>{selectedDefect.distance}</Text>
                                        </View>
                                        <View style={[styles.locationCard, dynamicStyles.card]}>
                                            <Ionicons name="time-outline" size={20} color={darkMode ? '#242424' : '#135764'} />
                                            <Text style={[styles.locationLabel, { color: darkMode ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }]}>Est. Time</Text>
                                            <Text style={[styles.locationValue, dynamicStyles.text]}>{selectedDefect.estimatedTime}</Text>
                                        </View>
                                    </View>

                                    {/* Description */}
                                    <View style={[styles.infoCard, dynamicStyles.card]}>
                                        <Text style={[styles.infoLabel, dynamicStyles.text]}>Defect Details</Text>
                                        <Text style={[styles.infoText, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }]}>{selectedDefect.description}</Text>
                                    </View>

                                    {/* Recommendation */}
                                    <View style={[styles.infoCard, dynamicStyles.card]}>
                                        <Text style={[styles.infoLabel, dynamicStyles.text]}>Recommendation</Text>
                                        <Text style={[styles.infoText, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }]}>{selectedDefect.recommendation}</Text>
                                    </View>
                                </View>
                            )}

                            {activeTab === 'Images' && (
                                <View style={styles.imagesTab}>
                                    <View style={styles.imagePlaceholder}>
                                        <Ionicons name="image-outline" size={60} color="rgba(0, 0, 0, 0.3)" />
                                        <Text style={styles.imagePlaceholderText}>Defect Images</Text>
                                    </View>
                                </View>
                            )}

                            {activeTab === 'Location' && (
                                <View style={styles.locationTab}>
                                    <View style={styles.mapPlaceholder}>
                                        <Ionicons name="map-outline" size={60} color="rgba(0, 0, 0, 0.3)" />
                                        <Text style={styles.mapPlaceholderText}>Defect Location Map</Text>
                                    </View>
                                </View>
                            )}
                        </ScrollView>

                        {/* Fix Now Button */}
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.fixNowButton} onPress={handleFixNow}>
                                <Text style={styles.fixNowButtonText}>Fix Now</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </Animated.View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#135764',
    },
    header: {
        backgroundColor: '#135764',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    backButton: {
        marginBottom: 20,
        alignSelf: 'flex-start',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    statCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: Border.br_10,
        padding: 16,
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '600',
        color: Color.colorWhite,
        marginBottom: 4,
        fontFamily: FontFamily.interMedium,
    },
    statLabel: {
        fontSize: FontSize.fs_10,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        fontFamily: FontFamily.interMedium,
    },
    contentWrapper: {
        flex: 1,
        backgroundColor: Color.colorWhite,
        borderTopLeftRadius: Border.br_30,
        borderTopRightRadius: Border.br_30,
        marginTop: -30,
        paddingTop: 30,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    sectionTitle: {
        fontSize: FontSize.fs_12,
        fontWeight: '600',
        color: Color.colorBlack,
        marginBottom: 16,
        fontFamily: FontFamily.interMedium,
    },
    defectsGrid: {
        paddingBottom: 20,
    },
    defectRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 12,
    },
    defectCard: {
        flex: 1,
        borderRadius: Border.br_10,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.1)',
    },
    defectImagePlaceholder: {
        width: '100%',
        height: 120,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    defectInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 8,
    },
    defectText: {
        fontSize: FontSize.fs_12,
        fontWeight: '500',
        fontFamily: FontFamily.interMedium,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalBackground: {
        flex: 1,
    },
    defectDetailsContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.8,
        backgroundColor: Color.colorWhite,
        borderTopLeftRadius: Border.br_30,
        borderTopRightRadius: Border.br_30,
        paddingTop: 12,
    },
    detailsHeader: {
        alignItems: 'center',
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.1)',
        marginHorizontal: 20,
    },
    dragHandle: {
        width: 40,
        height: 4,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 2,
        marginBottom: 16,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderRadius: Border.br_10,
        padding: 4,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: Border.br_10,
        alignItems: 'center',
    },
    activeTabButton: {
        backgroundColor: Color.colorWhite,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    tabText: {
        fontSize: FontSize.fs_12,
        fontWeight: '500',
        color: 'rgba(0, 0, 0, 0.6)',
        fontFamily: FontFamily.interMedium,
    },
    activeTabText: {
        color: Color.colorBlack,
        fontWeight: '600',
    },
    detailsContent: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    detailsTab: {
        paddingBottom: 20,
    },
    infoCard: {
        backgroundColor: 'rgba(0, 0, 0, 0.02)',
        borderRadius: Border.br_10,
        padding: 16,
        marginBottom: 16,
    },
    infoLabel: {
        fontSize: FontSize.fs_12,
        fontWeight: '600',
        color: Color.colorBlack,
        marginBottom: 8,
        fontFamily: FontFamily.interMedium,
    },
    infoText: {
        fontSize: FontSize.fs_12,
        color: 'rgba(0, 0, 0, 0.7)',
        lineHeight: 18,
        fontFamily: FontFamily.interMedium,
    },
    riskScoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    riskScore: {
        fontSize: 24,
        fontWeight: '600',
        fontFamily: FontFamily.interMedium,
    },
    riskIndicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    locationInfo: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    locationCard: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.02)',
        borderRadius: Border.br_10,
        padding: 16,
        alignItems: 'center',
    },
    locationLabel: {
        fontSize: FontSize.fs_10,
        color: 'rgba(0, 0, 0, 0.6)',
        marginTop: 8,
        marginBottom: 4,
        fontFamily: FontFamily.interMedium,
    },
    locationValue: {
        fontSize: FontSize.fs_12,
        fontWeight: '600',
        color: Color.colorBlack,
        fontFamily: FontFamily.interMedium,
    },
    imagesTab: {
        paddingBottom: 20,
    },
    imagePlaceholder: {
        height: 200,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderRadius: Border.br_10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePlaceholderText: {
        fontSize: FontSize.fs_12,
        color: 'rgba(0, 0, 0, 0.5)',
        marginTop: 8,
        fontFamily: FontFamily.interMedium,
    },
    locationTab: {
        paddingBottom: 20,
    },
    mapPlaceholder: {
        height: 300,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderRadius: Border.br_10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapPlaceholderText: {
        fontSize: FontSize.fs_12,
        color: 'rgba(0, 0, 0, 0.5)',
        marginTop: 8,
        fontFamily: FontFamily.interMedium,
    },
    buttonContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.1)',
    },
    fixNowButton: {
        backgroundColor: Color.colorLimegreen,
        borderRadius: Border.br_10,
        paddingVertical: 16,
        alignItems: 'center',
    },
    fixNowButtonText: {
        fontSize: FontSize.fs_12,
        fontWeight: '600',
        color: Color.colorWhite,
        fontFamily: FontFamily.interMedium,
    },
});