import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';

export default function ActiveNavigationScreen() {
  const router = useRouter();
  const [hasReachedDestination, setHasReachedDestination] = useState(false);

  // Simulate reaching destination after 3 seconds (for demo purposes)
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasReachedDestination(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    router.back();
  };

  const handleReCenter = () => {
    // Re-center map functionality
  };

  const handleVolumeToggle = () => {
    // Toggle audio guidance
  };

  const handleUploadPOD = () => {
    router.push('/proof-of-defect');
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="transparent" 
        translucent 
      />
      
      {/* Map Background */}
      <View style={styles.mapContainer}>
        {/* Simulated Map with Route */}
        <View style={styles.mapBackground}>
          {/* Route Line */}
          <View style={styles.routeLine} />
          
          {/* User Location (Blue Dot) */}
          <View style={styles.userLocationDot} />
          
          {/* Defect Location (Red Triangle) */}
          <View style={styles.defectLocationMarker}>
            <View style={styles.triangleIcon} />
          </View>
        </View>
        
        {/* Top Navigation Card - Only show when navigating */}
        {!hasReachedDestination && (
          <View style={styles.navigationCard}>
            <View style={styles.cardContent}>
              <View style={styles.turnIconContainer}>
                <Ionicons 
                  name="arrow-back" 
                  size={24} 
                  color={Color.colorDarkslategray200} 
                />
              </View>
              <View style={styles.instructionContent}>
                <Text style={styles.distanceText}>200 m</Text>
                <Text style={styles.streetNameText}>Rail service track</Text>
              </View>
            </View>
          </View>
        )}
        
        {/* Re-center Button */}
        <TouchableOpacity 
          style={styles.recenterButton} 
          onPress={handleReCenter}
          activeOpacity={0.8}
        >
          <View style={styles.recenterIcon}>
            <View style={styles.crosshairIcon}>
              <View style={styles.crosshairHorizontal} />
              <View style={styles.crosshairVertical} />
            </View>
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerTopRight} />
            <View style={styles.cornerBottomLeft} />
            <View style={styles.cornerBottomRight} />
          </View>
          <Text style={styles.recenterText}>Re-center</Text>
        </TouchableOpacity>
        
        {/* Bottom Control Panel */}
        {!hasReachedDestination ? (
          <View style={styles.bottomPanel}>
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={handleClose}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="close" 
                size={20} 
                color="#FF4444" 
              />
            </TouchableOpacity>
            
            <View style={styles.timeInfoContainer}>
              <Text style={styles.timeText}>15 min</Text>
              <Text style={styles.distanceInfoText}>2.6 kms</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.volumeButton} 
              onPress={handleVolumeToggle}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="volume-high" 
                size={20} 
                color={Color.colorBlack} 
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.destinationReachedPanel}>
            <Text style={styles.destinationTitle}>Your reached the defect location</Text>
            <Text style={styles.destinationSubtitle}>Fix and upload the Proof of Defect</Text>
            
            <View style={styles.completionStats}>
              <Text style={styles.completionTime}>15 min</Text>
              <Text style={styles.completionDistance}>2.6 kms</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.uploadPODButton} 
              onPress={handleUploadPOD}
              activeOpacity={0.9}
            >
              <Text style={styles.uploadPODText}>Upload POD</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    position: 'relative',
  },
  
  // Route Visualization
  routeLine: {
    position: 'absolute',
    width: 6,
    backgroundColor: '#4285F4',
    borderRadius: 3,
    top: '25%',
    bottom: '15%',
    left: '50%',
    marginLeft: -3,
    shadowColor: '#4285F4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  
  // User Location (Blue Dot)
  userLocationDot: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4285F4',
    borderWidth: 4,
    borderColor: Color.colorWhite,
    bottom: '15%',
    left: '50%',
    marginLeft: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  
  // Defect Location (Red Triangle)
  defectLocationMarker: {
    position: 'absolute',
    top: '25%',
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  triangleIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderBottomWidth: 26,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#EA4335',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  
  // Top Navigation Card
  navigationCard: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: Border.br_10,
    paddingHorizontal: 20,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  turnIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Color.colorWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  instructionContent: {
    flex: 1,
  },
  distanceText: {
    fontSize: 36,
    fontWeight: '700',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
    lineHeight: 40,
    marginBottom: 4,
  },
  streetNameText: {
    fontSize: FontSize.fs_12,
    color: 'rgba(255, 255, 255, 0.85)',
    fontFamily: FontFamily.interMedium,
  },
  
  // Re-center Button
  recenterButton: {
    position: 'absolute',
    left: 20,
    bottom: 120,
    backgroundColor: Color.colorWhite,
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  recenterIcon: {
    width: 20,
    height: 20,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairIcon: {
    width: 12,
    height: 12,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairHorizontal: {
    position: 'absolute',
    width: 8,
    height: 1.5,
    backgroundColor: Color.colorDarkslategray200,
  },
  crosshairVertical: {
    position: 'absolute',
    width: 1.5,
    height: 8,
    backgroundColor: Color.colorDarkslategray200,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 6,
    height: 6,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: Color.colorDarkslategray200,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 6,
    height: 6,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: Color.colorDarkslategray200,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 6,
    height: 6,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: Color.colorDarkslategray200,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 6,
    height: 6,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: Color.colorDarkslategray200,
  },
  recenterText: {
    fontSize: FontSize.fs_12,
    fontWeight: '500',
    color: Color.colorDarkslategray200,
    fontFamily: FontFamily.interMedium,
  },
  
  // Bottom Control Panel
  bottomPanel: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: Color.colorWhite,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeInfoContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  timeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#00C853',
    fontFamily: FontFamily.interMedium,
    lineHeight: 28,
  },
  distanceInfoText: {
    fontSize: FontSize.fs_12,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
    marginTop: 2,
  },
  volumeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Destination Reached Panel
  destinationReachedPanel: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_30,
    paddingHorizontal: 32,
    paddingVertical: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  destinationTitle: {
    fontSize: FontSize.fs_20,
    fontWeight: '700',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 28,
  },
  destinationSubtitle: {
    fontSize: FontSize.fs_12,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 18,
  },
  completionStats: {
    alignItems: 'center',
    marginBottom: 32,
  },
  completionTime: {
    fontSize: 32,
    fontWeight: '700',
    color: '#00C853',
    fontFamily: FontFamily.interMedium,
    lineHeight: 36,
    marginBottom: 4,
  },
  completionDistance: {
    fontSize: FontSize.fs_20,
    fontWeight: '600',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    lineHeight: 24,
  },
  uploadPODButton: {
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: Border.br_30,
    paddingHorizontal: 48,
    paddingVertical: 16,
    shadowColor: Color.colorDarkslategray200,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  uploadPODText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
});