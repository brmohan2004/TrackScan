import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  Image,
  Dimensions,
  Animated,
  Modal,
  TextInput,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import FloatingNavBar from '../components/FloatingNavBar';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useAuth } from '../contexts/AuthContext';

// Custom Icon Components
const SpeedometerIcon = ({ size = 24, color = '#ffffff' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{
      width: size,
      height: size * 0.6,
      borderWidth: 2,
      borderColor: color,
      borderTopLeftRadius: size / 2,
      borderTopRightRadius: size / 2,
      borderBottomWidth: 0,
      position: 'relative',
    }}>
      <View style={{
        position: 'absolute',
        bottom: -1,
        left: '50%',
        marginLeft: -1,
        width: 2,
        height: size * 0.4,
        backgroundColor: color,
        transformOrigin: 'bottom',
        transform: [{ rotate: '45deg' }],
      }} />
    </View>
  </View>
);

const BatteryIcon = ({ size = 24, color = '#4CAF50', percentage = 85 }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{
      width: size * 0.8,
      height: size * 0.5,
      borderWidth: 2,
      borderColor: color,
      borderRadius: 2,
      position: 'relative',
    }}>
      <View style={{
        position: 'absolute',
        right: -4,
        top: '25%',
        width: 2,
        height: '50%',
        backgroundColor: color,
        borderRadius: 1,
      }} />
      <View style={{
        position: 'absolute',
        left: 1,
        top: 1,
        bottom: 1,
        width: `${percentage}%`,
        backgroundColor: color,
        borderRadius: 1,
      }} />
    </View>
  </View>
);

const ConnectionIcon = ({ size = 24, color = '#ffffff' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 2 }}>
      {[0.3, 0.5, 0.7, 1].map((height, index) => (
        <View key={index} style={{
          width: 3,
          height: size * height,
          backgroundColor: color,
          borderRadius: 1,
        }} />
      ))}
    </View>
  </View>
);

const SolarPanelIcon = ({ size = 24, color = '#FFC107' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    {/* Sun */}
    <View style={{
      position: 'absolute',
      top: 2,
      right: 2,
      width: size * 0.3,
      height: size * 0.3,
      borderRadius: size * 0.15,
      backgroundColor: color,
    }} />
    {/* Solar Panel */}
    <View style={{
      position: 'absolute',
      bottom: 2,
      left: 2,
      width: size * 0.7,
      height: size * 0.5,
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: color,
      borderRadius: 2,
    }}>
      <View style={{
        position: 'absolute',
        top: '25%',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: color,
      }} />
      <View style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '33%',
        width: 1,
        backgroundColor: color,
      }} />
      <View style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '66%',
        width: 1,
        backgroundColor: color,
      }} />
    </View>
  </View>
);

const { width, height } = Dimensions.get('window');

// Slide to Scan Component
const SlideToScan = ({ onScanStart }: { onScanStart: () => void }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const [isSliding, setIsSliding] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const SLIDER_WIDTH = width - 80;
  const THUMB_SIZE = 60;
  const SLIDE_THRESHOLD = SLIDER_WIDTH - THUMB_SIZE - 10;

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { 
      useNativeDriver: false,
      listener: (event: any) => {
        const { translationX } = event.nativeEvent;
        if (translationX < 0) {
          translateX.setValue(0);
        } else if (translationX > SLIDE_THRESHOLD) {
          translateX.setValue(SLIDE_THRESHOLD);
        }
      }
    }
  );

  const onHandlerStateChange = (event: any) => {
    const { state, translationX } = event.nativeEvent;
    
    if (state === State.BEGAN) {
      setIsSliding(true);
    }
    
    if (state === State.END || state === State.CANCELLED) {
      setIsSliding(false);
      
      if (translationX >= SLIDE_THRESHOLD * 0.8) {
        // Complete the slide with haptic feedback
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Animated.timing(translateX, {
          toValue: SLIDE_THRESHOLD,
          duration: 200,
          useNativeDriver: false,
        }).start(() => {
          setIsCompleted(true);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          setTimeout(() => {
            onScanStart();
          }, 300);
        });
      } else {
        // Reset to start
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: false,
          tension: 100,
          friction: 8,
        }).start();
      }
    }
  };

  const thumbScale = translateX.interpolate({
    inputRange: [0, SLIDE_THRESHOLD],
    outputRange: [1, 1.1],
    extrapolate: 'clamp',
  });

  const backgroundOpacity = translateX.interpolate({
    inputRange: [0, SLIDE_THRESHOLD],
    outputRange: [0.3, 0.8],
    extrapolate: 'clamp',
  });

  const textOpacity = translateX.interpolate({
    inputRange: [0, SLIDE_THRESHOLD * 0.5, SLIDE_THRESHOLD],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const progressWidth = translateX.interpolate({
    inputRange: [0, SLIDE_THRESHOLD],
    outputRange: [0, SLIDER_WIDTH],
    extrapolate: 'clamp',
  });

  const thumbRotation = translateX.interpolate({
    inputRange: [0, SLIDE_THRESHOLD],
    outputRange: ['0deg', '360deg'],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.slideContainer}>
      <Animated.View 
        style={[
          styles.slideBackground,
          { 
            opacity: backgroundOpacity,
            width: progressWidth
          }
        ]} 
      />
      
      <Animated.Text 
        style={[
          styles.slideText,
          { opacity: textOpacity }
        ]}
      >
        {isCompleted ? 'Starting Scan...' : 'Slide to Start Scan'}
      </Animated.Text>
      
      <PanGestureHandler
        onGestureEvent={onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
        enabled={!isCompleted}
      >
        <Animated.View
          style={[
            styles.slideThumb,
            {
              transform: [
                { translateX },
                { scale: thumbScale },
                { rotate: thumbRotation }
              ]
            }
          ]}
        >
          <View style={styles.thumbIcon}>
            <Text style={styles.thumbArrow}>→</Text>
          </View>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

export default function StartScanScreen() {
  const { darkMode } = useDarkMode();
  const { isAuthenticated } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [showDistanceModal, setShowDistanceModal] = useState(false);
  const [scanDistance, setScanDistance] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/splash');
    }
  }, [isAuthenticated]);

  const handleStartScan = () => {
    setShowDistanceModal(true);
  };

  const handleDistanceSubmit = () => {
    if (!scanDistance || parseFloat(scanDistance) <= 0) {
      Alert.alert('Invalid Distance', 'Please enter a valid distance greater than 0');
      return;
    }
    
    setShowDistanceModal(false);
    setIsScanning(true);
    
    // Navigate to scanning progress screen with distance parameter
    setTimeout(() => {
      router.push({
        pathname: '/scanning-progress',
        params: { targetDistance: scanDistance }
      });
    }, 500);
  };

  // Dynamic gradient colors based on dark mode
  const gradientColors = darkMode 
    ? ['#242424', '#1A1A1A', '#0F0F0F'] as const
    : ['#2B5F5F', '#1A4A4A', '#0F3535'] as const;

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient
        colors={gradientColors}
        style={styles.container}
      >
        {/* Status Cards Grid */}
        <View style={styles.statusGrid}>
          {/* Speed Card */}
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Speed</Text>
            <View style={styles.statusValueContainer}>
              <SpeedometerIcon size={24} color="#ffffff" />
              <Text style={styles.statusValue}>15km/h</Text>
            </View>
          </View>

          {/* Device Battery Card */}
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Device Battery</Text>
            <View style={styles.statusValueContainer}>
              <BatteryIcon size={24} color="#4CAF50" percentage={85} />
              <Text style={styles.statusValue}>85%</Text>
            </View>
          </View>

          {/* Connection Status Card */}
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Connection Status</Text>
            <View style={styles.statusValueContainer}>
              <ConnectionIcon size={24} color="#ffffff" />
              <Text style={styles.statusValue}>Secure</Text>
            </View>
          </View>

          {/* Solar ON/Off Card */}
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Solar ON/Off</Text>
            <View style={styles.statusValueContainer}>
              <SolarPanelIcon size={24} color="#FFC107" />
              <Text style={styles.statusValue}>Auto</Text>
            </View>
          </View>
        </View>

        {/* Main Content Area with Sensor Carrier */}
        <View style={styles.mainContent}>
          {/* Sensor Carrier Image */}
          <View style={styles.sensorCarrierContainer}>
            <Image 
              source={require('../assets/icons/StartScanScreen/Sensor Carrier.png')} 
              style={styles.sensorCarrierImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Slide to Scan */}
        <SlideToScan onScanStart={handleStartScan} />

        <FloatingNavBar currentScreen="scan" />
      </LinearGradient>

      {/* Distance Input Modal */}
      <Modal
        visible={showDistanceModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDistanceModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: darkMode ? '#4B4B4B' : '#ffffff' }]}>
            <Text style={[styles.modalTitle, { color: darkMode ? '#FFFFFF' : '#2B5F5F' }]}>Enter Scan Distance</Text>
            <Text style={[styles.modalSubtitle, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>Please enter the distance you want to scan</Text>
            
            <View style={[styles.inputContainer, { 
              backgroundColor: darkMode ? '#242424' : '#f5f5f5',
              borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : '#e0e0e0'
            }]}>
              <TextInput
                style={[styles.distanceInput, { color: darkMode ? '#FFFFFF' : '#2B5F5F' }]}
                value={scanDistance}
                onChangeText={setScanDistance}
                placeholder="0.0"
                placeholderTextColor={darkMode ? 'rgba(255, 255, 255, 0.5)' : '#999'}
                keyboardType="numeric"
                autoFocus={true}
              />
              <Text style={[styles.unitText, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>km</Text>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowDistanceModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.confirmButton}
                onPress={handleDistanceSubmit}
              >
                <Text style={styles.confirmButtonText}>Start Scan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  statusCard: {
    width: (width - 48) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  statusLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  statusValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  statusValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  sensorCarrierContainer: {
    marginBottom: 20,
  },
  sensorCarrierImage: {
    width: 415.57,
    height: 474.31,
  },

  slideContainer: {
    marginHorizontal: 40,
    marginBottom: 100,
    height: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 35,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  slideBackground: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 33,
  },
  slideText: {
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    zIndex: 1,
  },
  slideThumb: {
    position: 'absolute',
    left: 5,
    width: 60,
    height: 60,
    backgroundColor: '#ffffff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 2,
  },
  thumbIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbArrow: {
    fontSize: 24,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: width * 0.85,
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
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2B5F5F',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  distanceInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#2B5F5F',
    paddingVertical: 16,
    textAlign: 'center',
  },
  unitText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    marginLeft: 8,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});