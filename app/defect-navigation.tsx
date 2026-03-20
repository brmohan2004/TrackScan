import React from 'react';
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

export default function DefectNavigationScreen() {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  const handleStartNavigation = () => {
    router.push('/active-navigation');
  };

  const handleZoomIn = () => {
    // Zoom in functionality
  };

  const handleZoomOut = () => {
    // Zoom out functionality
  };

  const handleLocate = () => {
    // Locate user functionality
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Teal Header Bar */}
      <View style={styles.headerBar} />

      {/* Map Container */}
      <View style={styles.mapContainer}>
        {/* Map Background */}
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

        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity
            style={styles.mapControlButton}
            onPress={handleZoomIn}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={20} color={Color.colorBlack} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.mapControlButton}
            onPress={handleZoomOut}
            activeOpacity={0.8}
          >
            <Ionicons name="remove" size={20} color={Color.colorBlack} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.mapControlButton}
            onPress={handleLocate}
            activeOpacity={0.8}
          >
            <Ionicons name="locate" size={20} color={Color.colorBlack} />
          </TouchableOpacity>
        </View>

        {/* Bottom Panel */}
        <View style={styles.bottomPanel}>
          {/* Defect Info Header */}
          <View style={styles.defectInfoHeader}>
            <View style={styles.defectTypeRow}>
              <Ionicons name="warning" size={18} color="#FF4444" />
              <Text style={styles.defectTypeText}>Critical Rail Defect</Text>
            </View>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>High</Text>
            </View>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>2 min</Text>
              <Text style={styles.statLabel}>Est. time</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>500 m</Text>
              <Text style={styles.statLabel}>Distance</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleGoBack}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={24} color={Color.colorBlack} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.startNavigationButton}
              onPress={handleStartNavigation}
              activeOpacity={0.9}
            >
              <Ionicons name="navigate" size={20} color={Color.colorWhite} />
              <Text style={styles.startNavigationText}>Start navigation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  // Teal Header Bar
  headerBar: {
    height: 80,
    backgroundColor: Color.colorDarkslategray200,
  },

  // Map Container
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
    top: '20%',
    bottom: '35%',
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
    bottom: '35%',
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
    top: '20%',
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

  // Map Controls
  mapControls: {
    position: 'absolute',
    right: 16,
    bottom: 280,
    gap: 8,
  },
  mapControlButton: {
    width: 48,
    height: 48,
    backgroundColor: Color.colorWhite,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },

  // Bottom Panel
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Color.colorWhite,
    borderTopLeftRadius: Border.br_30,
    borderTopRightRadius: Border.br_30,
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },

  // Defect Info Header
  defectInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  defectTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  defectTypeText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
  },
  priorityBadge: {
    backgroundColor: '#FFB3B3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Border.br_10,
  },
  priorityText: {
    fontSize: FontSize.fs_10,
    fontWeight: '600',
    color: '#FF4444',
    fontFamily: FontFamily.interMedium,
  },

  // Stats Cards
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: Color.colorWhite,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: Border.br_10,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FontSize.fs_10,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
  },

  // Action Buttons
  actionButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Color.colorWhite,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  startNavigationButton: {
    flex: 1,
    backgroundColor: Color.colorLimegreen,
    borderRadius: Border.br_10,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Color.colorLimegreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  startNavigationText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
});