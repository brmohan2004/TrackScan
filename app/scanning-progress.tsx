import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';
import MinimizedScanner from '../components/MinimizedScanner';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface DefectItem {
  id: number;
  position: number;
  image: any;
}

export default function ScanningProgressScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const targetDistance = parseFloat(params.targetDistance as string) || 2;
  
  const [isMinimized, setIsMinimized] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [speed, setSpeed] = useState(15);
  const [battery, setBattery] = useState(85);
  const [scannedDistance, setScannedDistance] = useState(0);
  const [showStopModal, setShowStopModal] = useState(false);
  const [showDefectsTab, setShowDefectsTab] = useState(false);
  const [defects, setDefects] = useState<DefectItem[]>([
    { id: 1, position: 80, image: require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png') },
    { id: 2, position: 60, image: require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png') },
    { id: 3, position: 40, image: require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png') },
  ]);

  // Animation values
  const minimizedScale = useRef(new Animated.Value(1)).current;
  const minimizedPosition = useRef(new Animated.Value(0)).current;
  const scannerPosition = useRef(new Animated.Value(0)).current;
  const defectsTabSlide = useRef(new Animated.Value(screenHeight)).current;
  const defectsTabFade = useRef(new Animated.Value(0)).current;
  const scanProgressSlide = useRef(new Animated.Value(0)).current;
  const defectsCardSlide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate scanner movement
    const animateScanner = () => {
      Animated.timing(scannerPosition, {
        toValue: scanProgress,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    };

    animateScanner();
  }, [scanProgress]);

  useEffect(() => {
    // Simulate scanning progress based on target distance
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Auto-navigate to completion screen when scan is finished
          setTimeout(() => {
            router.push('/scan-completed');
          }, 1000);
          return 100;
        }
        return prev + 0.5; // Slower progress for more realistic scanning
      });
      
      // Update scanned distance based on progress
      setScannedDistance(prev => {
        const newDistance = (scanProgress / 100) * targetDistance;
        return Math.min(newDistance, targetDistance);
      });
    }, 200); // Slower interval for more realistic scanning

    return () => clearInterval(interval);
  }, [scanProgress, targetDistance, router]);

  const handleMinimize = () => {
    setIsMinimized(true);
    Animated.parallel([
      Animated.timing(minimizedScale, {
        toValue: 0.3,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(minimizedPosition, {
        toValue: -screenHeight * 0.3,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleMaximize = () => {
    setIsMinimized(false);
    Animated.parallel([
      Animated.timing(minimizedScale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(minimizedPosition, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleNavigation = (screen: string) => {
    if (!isMinimized) {
      handleMinimize();
    }
    // Navigate after minimizing
    setTimeout(() => {
      switch (screen) {
        case 'home':
          router.push('/home');
          break;
        case 'history':
          router.push('/scan-history');
          break;
        case 'profile':
          router.push('/profile-settings');
          break;
      }
    }, 300);
  };

  const handleStopScan = () => {
    setShowStopModal(true);
  };

  const confirmStopScan = () => {
    setShowStopModal(false);
    // Navigate to scan completion screen
    router.push('/scan-completed');
  };

  const handleViewAllDefects = () => {
    setShowDefectsTab(true);
    
    // Animate defects tab up and move scan progress bar to defects card position
    Animated.parallel([
      Animated.timing(defectsTabFade, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(defectsTabSlide, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }),
      Animated.timing(scanProgressSlide, {
        toValue: -200, // Move to defects card position
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(defectsCardSlide, {
        toValue: 200, // Move defects card out of view
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeDefectsTab = () => {
    Animated.parallel([
      Animated.timing(defectsTabFade, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(defectsTabSlide, {
        toValue: screenHeight,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }),
      Animated.timing(scanProgressSlide, {
        toValue: 0, // Return to original position
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(defectsCardSlide, {
        toValue: 0, // Return defects card to original position
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowDefectsTab(false);
    });
  };

  // Custom Icons Components
  const SpeedIcon = () => (
    <View style={styles.speedometerIcon}>
      <View style={styles.speedometerOuter}>
        <View style={styles.speedometerInner}>
          <View style={styles.speedometerNeedle} />
        </View>
      </View>
    </View>
  );

  const BatteryIcon = () => (
    <View style={styles.batteryIcon}>
      <View style={styles.batteryBody}>
        <View style={styles.batteryFill} />
      </View>
      <View style={styles.batteryTip} />
    </View>
  );

  const ScanIcon = ({ animated = false }: { animated?: boolean }) => {
    const scanAnimation = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      if (animated) {
        const animate = () => {
          Animated.sequence([
            Animated.timing(scanAnimation, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(scanAnimation, {
              toValue: 0,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]).start(() => animate());
        };
        animate();
      }
    }, [animated, scanAnimation]);

    const scanLineOpacity = scanAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 1],
    });

    return (
      <View style={styles.scanIconContainer}>
        <View style={styles.scanFrame}>
          <View style={styles.scanCorner} />
          <View style={[styles.scanCorner, styles.scanCornerTopRight]} />
          <View style={[styles.scanCorner, styles.scanCornerBottomLeft]} />
          <View style={[styles.scanCorner, styles.scanCornerBottomRight]} />
          {animated && (
            <Animated.View 
              style={[
                styles.scanLine,
                { opacity: scanLineOpacity }
              ]} 
            />
          )}
        </View>
      </View>
    );
  };

  const renderTrackLine = () => {
    return (
      <View style={styles.trackContainer}>
        {/* Track line */}
        <View style={styles.trackLine} />

        {/* Start point */}
        <View style={[styles.trackPoint, styles.startPoint]}>
          <Text style={styles.startText}>Start</Text>
        </View>

        {/* End point */}
        <View style={[styles.trackPoint, styles.endPoint]}>
          <Text style={styles.endText}>End</Text>
        </View>

        {/* Single Sensor Carrier positioned at current scanning position */}
        <Animated.View
          style={[
            styles.sensorCarrierContainer,
            {
              bottom: scannerPosition.interpolate({
                inputRange: [0, 100],
                outputRange: [0, screenHeight * 0.6],
              }),
            },
          ]}
        >
          <Image
            source={require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png')}
            style={styles.sensorCarrierImage}
            contentFit="cover"
          />
        </Animated.View>

        {/* Defect markers - red dots centered on track line */}
        {defects.map((defect, index) => (
          <View
            key={defect.id}
            style={[
              styles.defectMarker,
              {
                bottom: (defect.position / 100) * screenHeight * 0.6,
              },
            ]}
          >
            <View style={styles.defectDot} />
          </View>
        ))}
      </View>
    );
  };

  if (isMinimized) {
    return (
      <>
        {/* Background overlay to show scanning is still active */}
        <View style={styles.backgroundOverlay} />
        <MinimizedScanner
          progress={scanProgress}
          onMaximize={handleMaximize}
        />
      </>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Color.colorDarkslategray200} />

      {/* Main scanning interface */}
      <View style={styles.scanningArea}>
        {/* Speed Card */}
        <View style={styles.speedCard}>
          <Text style={styles.speedLabel}>Speed</Text>
          <View style={styles.speedContent}>
            <SpeedIcon />
            <Text style={styles.speedValue}>{speed}km/h</Text>
          </View>
        </View>

        {/* Battery Card */}
        <View style={styles.batteryCard}>
          <Text style={styles.batteryLabel}>Device Battery</Text>
          <View style={styles.batteryContent}>
            <BatteryIcon />
            <Text style={styles.batteryValue}>{battery}%</Text>
          </View>
        </View>

        {/* Track visualization */}
        {renderTrackLine()}

        {/* Defects Card */}
        <Animated.View 
          style={[
            styles.defectsCard,
            {
              transform: [{ translateX: defectsCardSlide }]
            }
          ]}
        >
          <View style={styles.defectsHeader}>
            <Text style={styles.defectsTitle}>Defects</Text>
            <View style={styles.defectsBadge}>
              <Text style={styles.defectsBadgeText}>9+</Text>
            </View>
          </View>

          <View style={styles.defectImageContainer}>
            <Image
              source={require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png')}
              style={styles.defectMainImage}
              contentFit="cover"
            />
          </View>

          <TouchableOpacity style={styles.viewAllButton} onPress={handleViewAllDefects}>
            <Text style={styles.viewAllButtonText}>View All</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Scan Progress Indicator at top of nav bar */}
      <Animated.View 
        style={[
          styles.scanProgressContainer,
          {
            transform: [{ translateY: scanProgressSlide }]
          }
        ]}
      >
        <View style={styles.scanProgressPanel}>
          <View style={styles.scanningStatus}>
            <ScanIcon animated={true} />
            <Text style={styles.scanningText}>Scanning</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${scanProgress}%` }]} />
            </View>
            <Text style={styles.distanceText}>{scannedDistance.toFixed(1)}/{targetDistance}km</Text>
          </View>

          <TouchableOpacity style={styles.stopButton} onPress={handleStopScan}>
            <Text style={styles.stopText}>Stop</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Stop Confirmation Modal */}
      <Modal
        visible={showStopModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowStopModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.warningIcon}>
              <Ionicons name="warning" size={48} color="#FF6B6B" />
            </View>
            <Text style={styles.modalTitle}>Stop Scanning?</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to stop the scanning process? This will end the current scan and take you to the scan completion screen.
            </Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowStopModal(false)}
              >
                <Text style={styles.cancelButtonText}>Continue Scan</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.confirmStopButton}
                onPress={confirmStopScan}
              >
                <Text style={styles.confirmStopButtonText}>Stop Scan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Defects Tab Modal */}
      <Modal
        visible={showDefectsTab}
        transparent={true}
        animationType="none"
        onRequestClose={closeDefectsTab}
      >
        <Animated.View
          style={[
            styles.defectsModalOverlay,
            {
              opacity: defectsTabFade
            }
          ]}
        >
          <TouchableOpacity
            style={styles.defectsModalBackground}
            onPress={closeDefectsTab}
            activeOpacity={1}
          />
          <Animated.View
            style={[
              styles.defectsTabContainer,
              {
                transform: [{ translateY: defectsTabSlide }]
              }
            ]}
          >
            <View style={styles.defectsTabHeader}>
              <View style={styles.defectsTabDragHandle} />
              <View style={styles.defectsTabTitleRow}>
                <Text style={styles.defectsTabTitle}>Defect Identified in this scan</Text>
                <TouchableOpacity onPress={closeDefectsTab} style={styles.closeButton}>
                  <Ionicons name="close" size={24} color={Color.colorBlack} />
                </TouchableOpacity>
              </View>
            </View>
            
            <ScrollView style={styles.defectsGrid} contentContainerStyle={styles.defectsGridContent}>
              {/* Defect Grid Items */}
              {[1, 2, 3, 4].map((item, index) => (
                <View key={index} style={styles.defectGridItem}>
                  <Image
                    source={require('../assets/icons/ScanningProgressScreen/Sensor Carrier.png')}
                    style={styles.defectGridImage}
                    contentFit="cover"
                  />
                  <View style={[
                    styles.defectTypeIndicator,
                    { backgroundColor: index % 2 === 0 ? '#FFE5E5' : '#FFF3CD' }
                  ]}>
                    <View style={[
                      styles.defectTypeIcon,
                      { backgroundColor: index % 2 === 0 ? Color.colorRed : '#FFC107' }
                    ]}>
                      <Ionicons 
                        name={index % 2 === 0 ? "warning" : "alert-circle"} 
                        size={16} 
                        color={Color.colorWhite} 
                      />
                    </View>
                    <Text style={[
                      styles.defectTypeText,
                      { color: index % 2 === 0 ? Color.colorRed : '#856404' }
                    ]}>
                      Rail Defect
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </Animated.View>
        </Animated.View>
      </Modal>

      {/* Custom navigation bar */}
      <View style={styles.customNavBar}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => handleNavigation('back')}
        >
          <View style={styles.navCircle}>
            <Ionicons name="arrow-back" size={24} color={Color.colorDarkslategray200} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => handleNavigation('home')}
        >
          <View style={styles.navCircle}>
            <Ionicons name="home" size={24} color={Color.colorDarkslategray200} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <View style={styles.navCenterButton}>
            <Ionicons name="add" size={32} color={Color.colorWhite} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => handleNavigation('history')}
        >
          <View style={styles.navCircle}>
            <Ionicons name="document-text" size={24} color={Color.colorDarkslategray200} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => handleNavigation('profile')}
        >
          <View style={styles.navCircle}>
            <Ionicons name="person" size={24} color={Color.colorDarkslategray200} />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.colorDarkslategray200,
  },
  scanningArea: {
    flex: 1,
    position: 'relative',
  },
  speedCard: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: Color.colorDarkslategray100,
    borderRadius: Border.br_10,
    padding: 16,
    minWidth: 140,
    zIndex: 10,
  },
  speedLabel: {
    color: Color.colorWhite,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
    marginBottom: 12,
  },
  speedContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speedValue: {
    color: Color.colorWhite,
    fontSize: 24,
    fontFamily: FontFamily.interMedium,
    marginLeft: 12,
  },
  batteryCard: {
    position: 'absolute',
    top: 160,
    right: 20,
    backgroundColor: Color.colorDarkslategray100,
    borderRadius: Border.br_10,
    padding: 16,
    minWidth: 140,
    zIndex: 10,
  },
  batteryLabel: {
    color: Color.colorWhite,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
    marginBottom: 12,
  },
  batteryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batteryValue: {
    color: Color.colorWhite,
    fontSize: 24,
    fontFamily: FontFamily.interMedium,
    marginLeft: 12,
  },
  // Custom Speed Icon Styles
  speedometerIcon: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speedometerOuter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Color.colorWhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speedometerInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Color.colorWhite,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  speedometerNeedle: {
    width: 2,
    height: 8,
    backgroundColor: Color.colorDarkslategray200,
    position: 'absolute',
    top: 2,
    transform: [{ rotate: '45deg' }],
  },

  // Custom Battery Icon Styles
  batteryIcon: {
    width: 32,
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  batteryBody: {
    width: 20,
    height: 12,
    borderWidth: 2,
    borderColor: Color.colorWhite,
    borderRadius: 2,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  batteryFill: {
    position: 'absolute',
    left: 1,
    top: 1,
    bottom: 1,
    width: '70%',
    backgroundColor: Color.colorWhite,
    borderRadius: 1,
  },
  batteryTip: {
    width: 2,
    height: 6,
    backgroundColor: Color.colorWhite,
    marginLeft: 1,
    borderRadius: 1,
  },

  // Custom Scan Icon Styles
  scanIconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 20,
    height: 20,
    position: 'relative',
  },
  scanCorner: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: Color.colorDarkslategray200,
    top: 0,
    left: 0,
  },
  scanCornerTopRight: {
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderLeftWidth: 0,
    top: 0,
    right: 0,
    left: 'auto',
  },
  scanCornerBottomLeft: {
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderTopWidth: 0,
    bottom: 0,
    top: 'auto',
    left: 0,
  },
  scanCornerBottomRight: {
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    bottom: 0,
    right: 0,
    top: 'auto',
    left: 'auto',
  },
  scanLine: {
    position: 'absolute',
    top: 8,
    left: 2,
    right: 2,
    height: 2,
    backgroundColor: Color.colorDarkslategray200,
  },
  trackContainer: {
    position: 'absolute',
    left: 80,
    top: 60,
    bottom: 160,
    width: 4,
  },
  trackLine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: Color.colorWhite,
    borderRadius: 2,
  },
  trackPoint: {
    position: 'absolute',
    left: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startPoint: {
    bottom: -10,
    backgroundColor: Color.colorLimegreen,
  },
  endPoint: {
    top: -10,
    backgroundColor: Color.colorRed,
  },
  startText: {
    position: 'absolute',
    left: 30,
    color: Color.colorLimegreen,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
  },
  endText: {
    position: 'absolute',
    left: 30,
    color: Color.colorRed,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
  },
  sensorCarrierContainer: {
    position: 'absolute',
    left: -40,
    alignItems: 'center',
  },
  sensorCarrierImage: {
    width: 80,
    height: 80,
  },
  defectMarker: {
    position: 'absolute',
    left: -6,
    alignItems: 'center',
  },
  defectDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Color.colorRed,
  },
  defectsCard: {
    position: 'absolute',
    top: 280,
    right: 0,
    backgroundColor: Color.colorWhite,
    borderTopLeftRadius: Border.br_10,
    borderBottomLeftRadius: Border.br_10,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    padding: 16,
    width: 180,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  defectsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  defectsTitle: {
    color: Color.colorWhite,
    fontSize: 16,
    fontFamily: FontFamily.interMedium,
    backgroundColor: Color.colorBlack,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Border.br_5,
  },
  defectsBadge: {
    backgroundColor: Color.colorRed,
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  defectsBadgeText: {
    color: Color.colorWhite,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
  },
  defectImageContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  defectMainImage: {
    width: 120,
    height: 80,
    borderRadius: Border.br_10,
  },
  viewAllButton: {
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: Border.br_30,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  viewAllButtonText: {
    color: Color.colorWhite,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
  },
  scanProgressContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    zIndex: 10,
  },
  scanProgressPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_30,
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  scanningStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  scanningText: {
    color: Color.colorBlack,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
    marginRight: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: Color.colorGainsboro,
    borderRadius: 2,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: 2,
  },
  distanceText: {
    color: Color.colorBlack,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
    marginRight: 16,
  },
  stopButton: {
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: Border.br_5,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  stopText: {
    color: Color.colorWhite,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
  },
  customNavBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  navButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Color.colorWhite,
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
  },
  navCenterButton: {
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
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 999,
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    padding: 24,
    width: screenWidth * 0.85,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  warningIcon: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Color.colorBlack,
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: FontFamily.interMedium,
  },
  modalMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
    fontFamily: FontFamily.interMedium,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: Border.br_10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: '#666',
    fontFamily: FontFamily.interMedium,
  },
  confirmStopButton: {
    flex: 1,
    backgroundColor: '#FF6B6B',
    borderRadius: Border.br_10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmStopButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },

  // Defects Tab Modal Styles
  defectsModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  defectsModalBackground: {
    flex: 1,
  },
  defectsTabContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: screenHeight * 0.8,
    backgroundColor: Color.colorWhite,
    borderTopLeftRadius: Border.br_30,
    borderTopRightRadius: Border.br_30,
    paddingTop: 12,
  },
  defectsTabHeader: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginHorizontal: 16,
  },
  defectsTabDragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#CCCCCC',
    borderRadius: 2,
    marginBottom: 16,
  },
  defectsTabTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  defectsTabTitle: {
    color: Color.colorBlack,
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FontFamily.interMedium,
    flex: 1,
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  defectsGrid: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  defectsGridContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  defectGridItem: {
    width: (screenWidth - 48) / 2,
    marginBottom: 16,
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  defectGridImage: {
    width: '100%',
    height: 120,
  },
  defectTypeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  defectTypeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  defectTypeText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    fontFamily: FontFamily.interMedium,
  },
});