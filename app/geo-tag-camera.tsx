import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';

interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  country: string;
  timestamp: string;
}

export default function GeoTagCameraScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams();
  const [coordinates, setCoordinates] = useState('21.788222, 104.979973');
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [locationData, setLocationData] = useState<LocationData>({
    latitude: 21.788222,
    longitude: 104.979973,
    address: 'Railway Track Section 12',
    city: 'Hanoi',
    country: 'Vietnam',
    timestamp: new Date().toISOString(),
  });

  // Simulate getting GPS coordinates and location data
  useEffect(() => {
    // In a real app, you would get actual GPS coordinates and reverse geocoding here
    const updateLocation = () => {
      const newLocationData: LocationData = {
        latitude: 21.788222 + (Math.random() - 0.5) * 0.001,
        longitude: 104.979973 + (Math.random() - 0.5) * 0.001,
        address: 'Railway Track Section 12',
        city: 'Hanoi',
        country: 'Vietnam',
        timestamp: new Date().toISOString(),
      };

      setLocationData(newLocationData);
      setCoordinates(`${newLocationData.latitude.toFixed(6)}, ${newLocationData.longitude.toFixed(6)}`);
    };

    updateLocation();
    const interval = setInterval(updateLocation, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleCapture = async () => {
    setIsCapturing(true);

    try {
      // In a real app, you would use expo-camera or react-native-camera here
      // For now, we'll simulate camera capture
      setTimeout(() => {
        setIsCapturing(false);
        setCapturedPhoto(`photo_${Date.now()}`);
        Alert.alert('Photo Captured', 'Photo has been captured with GPS coordinates');
      }, 500);
    } catch (error) {
      setIsCapturing(false);
      Alert.alert('Error', 'Failed to capture photo');
    }
  };

  const handleUpload = () => {
    if (!capturedPhoto) {
      Alert.alert('Error', 'Please capture a photo first');
      return;
    }

    const photoType = type as string;
    Alert.alert('Success', `${photoType} photo uploaded successfully with geo-tag data!`, [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  const handleRemovePhoto = () => {
    Alert.alert(
      'Remove Photo',
      'Are you sure you want to remove this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => setCapturedPhoto(null)
        }
      ]
    );
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />



      {/* Camera Viewfinder */}
      <View style={styles.cameraContainer}>
        <View style={styles.cameraViewfinder}>
          {/* Simulated Camera Feed */}
          <View style={styles.cameraFeed}>
            {/* Center Crosshair */}
            <View style={styles.crosshair}>
              <View style={styles.crosshairHorizontal} />
              <View style={styles.crosshairVertical} />
            </View>
          </View>

          {/* Capture Overlay */}
          {isCapturing && (
            <View style={styles.captureOverlay}>
              <View style={styles.captureFlash} />
            </View>
          )}
        </View>

      </View>

      {/* Bottom Section with Geo Tag Card and Controls */}
      <View style={styles.bottomSection}>
        {/* Geo Tag Details Card */}
        <View style={styles.geoTagCard}>
          <View style={styles.mapPreview}>
            {/* Simulated Map */}
            <View style={styles.mapBackground}>
              <View style={styles.mapMarker}>
                <Ionicons name="location" size={16} color="#EA4335" />
              </View>
            </View>
          </View>

          <View style={styles.geoTagInfo}>
            <Text style={styles.geoTagAddress}>{locationData.address}</Text>
            <Text style={styles.geoTagCity}>{locationData.city}, {locationData.country}</Text>
            <Text style={styles.geoTagCoords}>{coordinates}</Text>
            <Text style={styles.geoTagTime}>
              {new Date(locationData.timestamp).toLocaleTimeString()}
            </Text>
          </View>
        </View>

        {/* Bottom Controls */}
        <View style={styles.bottomControls}>
          {/* Captured Photo Thumbnail */}
          {capturedPhoto ? (
            <View style={styles.capturedPhotoContainer}>
              <View style={styles.capturedPhoto}>
                <Ionicons name="image" size={24} color="rgba(0, 0, 0, 0.6)" />
              </View>
              <TouchableOpacity
                style={styles.removePhotoButton}
                onPress={handleRemovePhoto}
                activeOpacity={0.8}
              >
                <Ionicons name="close" size={16} color={Color.colorWhite} />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.emptyThumbnail} />
          )}

          {/* Capture Button */}
          <TouchableOpacity
            style={[styles.captureButton, isCapturing && styles.capturingButton]}
            onPress={handleCapture}
            activeOpacity={0.8}
            disabled={isCapturing}
          >
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>

          {/* Upload Button */}
          <TouchableOpacity
            style={[styles.uploadButton, !capturedPhoto && styles.uploadButtonDisabled]}
            onPress={handleUpload}
            activeOpacity={0.9}
            disabled={!capturedPhoto}
          >
            <Text style={[styles.uploadButtonText, !capturedPhoto && styles.uploadButtonTextDisabled]}>
              Upload
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleGoBack}
        activeOpacity={0.8}
      >
        <Ionicons name="arrow-back" size={24} color={Color.colorWhite} />
      </TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },



  // Camera Container
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  cameraViewfinder: {
    flex: 1,
    position: 'relative',
  },
  cameraFeed: {
    flex: 1,
    backgroundColor: '#A0A0A0', // Neutral gray for camera viewfinder
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Crosshair
  crosshair: {
    position: 'absolute',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairHorizontal: {
    position: 'absolute',
    width: 30,
    height: 2,
    backgroundColor: Color.colorWhite,
    opacity: 0.8,
  },
  crosshairVertical: {
    position: 'absolute',
    width: 2,
    height: 30,
    backgroundColor: Color.colorWhite,
    opacity: 0.8,
  },

  // Capture Overlay
  captureOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureFlash: {
    width: '100%',
    height: '100%',
    backgroundColor: Color.colorWhite,
    opacity: 0.7,
  },

  // Bottom Section
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Color.colorDarkslategray200,
    paddingTop: 20,
  },

  // Geo Tag Details Card
  geoTagCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    padding: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  mapPreview: {
    width: 80,
    height: 80,
    marginRight: 16,
  },
  mapBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    borderRadius: Border.br_5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapMarker: {
    position: 'absolute',
  },
  geoTagInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  geoTagAddress: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    marginBottom: 2,
  },
  geoTagCity: {
    fontSize: FontSize.fs_10,
    color: 'rgba(0, 0, 0, 0.7)',
    fontFamily: FontFamily.interMedium,
    marginBottom: 4,
  },
  geoTagCoords: {
    fontSize: FontSize.fs_10,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
    marginBottom: 2,
  },
  geoTagTime: {
    fontSize: FontSize.fs_10,
    color: 'rgba(0, 0, 0, 0.5)',
    fontFamily: FontFamily.interMedium,
  },

  // Bottom Controls
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 20,
    paddingBottom: 40,
  },

  // Captured Photo Thumbnail
  capturedPhotoContainer: {
    position: 'relative',
    width: 60,
    height: 60,
  },
  capturedPhoto: {
    width: 60,
    height: 60,
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  removePhotoButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  emptyThumbnail: {
    width: 60,
    height: 60,
  },

  // Capture Button
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'transparent',
    borderWidth: 4,
    borderColor: Color.colorWhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  capturingButton: {
    borderColor: '#FF6B6B',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Color.colorWhite,
  },

  // Upload Button
  uploadButton: {
    backgroundColor: Color.colorLimegreen,
    borderRadius: Border.br_30,
    paddingHorizontal: 32,
    paddingVertical: 16,
    minWidth: 100,
    alignItems: 'center',
  },
  uploadButtonDisabled: {
    backgroundColor: 'rgba(48, 210, 72, 0.5)',
  },
  uploadButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
  uploadButtonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.7)',
  },

  // Navigation Buttons
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },

});