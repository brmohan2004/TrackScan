import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';

export default function ScanCompletedScreen() {
  const router = useRouter();

  const handleViewResults = () => {
    router.push('/view-scan-result');
  };

  const handleNewScan = () => {
    router.push('/start-scan');
  };

  const handleGoHome = () => {
    router.push('/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Color.colorDarkslategray200} />
      
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={80} color={Color.colorLimegreen} />
        </View>

        {/* Title */}
        <Text style={styles.title}>Scan Completed!</Text>
        
        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Your track scanning has been completed successfully.
        </Text>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>2.5km</Text>
            <Text style={styles.statLabel}>Distance Scanned</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statValue}>9</Text>
            <Text style={styles.statLabel}>Defects Found</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statValue}>45min</Text>
            <Text style={styles.statLabel}>Scan Duration</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleViewResults}>
            <Text style={styles.primaryButtonText}>View Results</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton} onPress={handleNewScan}>
            <Text style={styles.secondaryButtonText}>Start New Scan</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.tertiaryButton} onPress={handleGoHome}>
            <Text style={styles.tertiaryButtonText}>Go to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.colorDarkslategray200,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  successIcon: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: Color.colorWhite,
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: FontFamily.interMedium,
  },
  subtitle: {
    fontSize: FontSize.fs_12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 20,
    fontFamily: FontFamily.interMedium,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 40,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Border.br_10,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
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
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    fontFamily: FontFamily.interMedium,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: Color.colorLimegreen,
    borderRadius: Border.br_10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Border.br_10,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  secondaryButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
  tertiaryButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  tertiaryButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: FontFamily.interMedium,
  },
});