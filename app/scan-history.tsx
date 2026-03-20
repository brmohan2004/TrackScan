import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import FloatingNavBar from '../components/FloatingNavBar';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useAuth } from '../contexts/AuthContext';

const { width } = Dimensions.get('window');

const filterOptions = ['All', 'Risk type', 'Status'];

const scanHistoryData = [
  {
    id: 1,
    type: 'Rail damage',
    severity: 89,
    distance: '2.6 km away from your location',
    riskLevel: 'high',
    defectPoints: [
      { x: 30, y: 40, type: 'critical' },
      { x: 30, y: 60, type: 'critical' },
      { x: 30, y: 80, type: 'warning' }
    ]
  },
  {
    id: 2,
    type: 'Rail damage',
    severity: 78,
    distance: '2.6 km away from your location',
    riskLevel: 'high',
    defectPoints: [
      { x: 30, y: 50, type: 'critical' },
      { x: 30, y: 70, type: 'warning' }
    ]
  },
  {
    id: 3,
    type: 'Rail damage',
    severity: 53,
    distance: '2.6 km away from your location',
    riskLevel: 'medium',
    defectPoints: [
      { x: 30, y: 45, type: 'warning' },
      { x: 30, y: 65, type: 'warning' }
    ]
  },
  {
    id: 4,
    type: 'Rail damage',
    severity: 40,
    distance: '2.6 km away from your location',
    riskLevel: 'medium',
    defectPoints: [
      { x: 30, y: 55, type: 'warning' }
    ]
  }
];

export default function ScanHistoryScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const { darkMode } = useDarkMode();
  const { isAuthenticated } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/splash');
    }
  }, [isAuthenticated]);

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#242424' : '#f5f5f5',
    },
    text: {
      color: darkMode ? '#FFFFFF' : '#333',
    },
    card: {
      backgroundColor: darkMode ? '#4B4B4B' : '#FFFFFF',
      borderWidth: darkMode ? 1 : 0,
      borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
    },
  };

  const handleDefectPress = (defectId: number) => {
    // Navigate to view scan result screen
    router.push('/view-scan-result');
  };

  const handleDownload = (defectId: number) => {
    // Handle download scan details
    console.log('Download scan details for:', defectId);
    // In a real app, this would trigger a download
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 70) return '#FF4444';
    if (severity >= 50) return '#FFA500';
    return '#4CAF50';
  };

  const getCardBackgroundColor = (riskLevel: string) => {
    if (riskLevel === 'high') return '#FFE5E5';
    if (riskLevel === 'medium') return '#FFF8E1';
    return '#E8F5E8';
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={darkMode ? "#242424" : "#135764"} />
      <View style={[styles.container, dynamicStyles.container]}>
        {/* Header - Device Status Indicator */}
        <View style={[styles.header, { backgroundColor: darkMode ? '#242424' : '#135764' }]}>
          {/* Filter Pills */}
          <View style={styles.filterContainer}>
            {filterOptions.map((filter, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.filterPill,
                  selectedFilter === filter && styles.selectedFilterPill
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[
                  styles.filterText,
                  selectedFilter === filter && styles.selectedFilterText
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Instruction Text */}
          <Text style={styles.instructionText}>
            • Click any defect it show the defect detail and defect tracing from you location
          </Text>
        </View>

        {/* Scan History List */}
        <ScrollView
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {scanHistoryData.map((item) => (
            <View
              key={item.id}
              style={[
                styles.historyCard,
                { backgroundColor: getCardBackgroundColor(item.riskLevel) }
              ]}
            >
              <TouchableOpacity
                style={styles.cardContent}
                onPress={() => handleDefectPress(item.id)}
              >
                {/* Track Visualization */}
                <View style={[styles.trackVisualization, { backgroundColor: darkMode ? '#242424' : '#135764' }]}>
                  {/* Rail Lines */}
                  <View style={styles.railContainer}>
                    <View style={styles.leftRail} />
                    <View style={styles.rightRail} />
                  </View>

                  {/* Defect Points */}
                  {item.defectPoints.map((point, index) => (
                    <View
                      key={index}
                      style={[
                        styles.defectPoint,
                        {
                          left: `${point.x}%`,
                          top: `${point.y}%`,
                          backgroundColor: point.type === 'critical' ? '#FF4444' : '#FFA500'
                        }
                      ]}
                    />
                  ))}
                </View>

                {/* Defect Information */}
                <View style={styles.defectInfo}>
                  <Text style={[styles.defectType, dynamicStyles.text]}>{item.type}</Text>

                  <View style={styles.severityContainer}>
                    <View style={styles.severityIndicator}>
                      <Text style={styles.severityIcon}>
                        {item.riskLevel === 'high' ? '⚠️' : '⚠️'}
                      </Text>
                    </View>
                    <View style={styles.severityBar}>
                      <View
                        style={[
                          styles.severityFill,
                          {
                            width: `${item.severity}%`,
                            backgroundColor: getSeverityColor(item.severity)
                          }
                        ]}
                      />
                    </View>
                    <Text style={[styles.severityValue, dynamicStyles.text]}>{item.severity}</Text>
                  </View>

                  <View style={styles.locationContainer}>
                    <Text style={styles.locationIcon}>📍</Text>
                    <Text style={[styles.locationText, { color: darkMode ? 'rgba(255, 255, 255, 0.7)' : '#666' }]}>{item.distance}</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Download Button */}
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => handleDownload(item.id)}
              >
                <Ionicons name="download-outline" size={20} color={darkMode ? '#242424' : '#135764'} />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <FloatingNavBar currentScreen="history" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#135764',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  filterPill: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  selectedFilterPill: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
  },
  filterText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedFilterText: {
    color: '#135764',
  },
  instructionText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    lineHeight: 16,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  historyCard: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
  },
  downloadButton: {
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(0, 0, 0, 0.1)',
  },
  trackVisualization: {
    width: 80,
    height: 80,
    backgroundColor: '#135764',
    borderRadius: 8,
    marginRight: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  railContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftRail: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: '#ffffff',
  },
  rightRail: {
    position: 'absolute',
    right: 20,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: '#ffffff',
  },
  defectPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  defectInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  defectType: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  severityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  severityIndicator: {
    marginRight: 8,
  },
  severityIcon: {
    fontSize: 16,
  },
  severityBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 3,
    marginRight: 8,
  },
  severityFill: {
    height: '100%',
    borderRadius: 3,
  },
  severityValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    minWidth: 30,
    textAlign: 'right',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
  },
});