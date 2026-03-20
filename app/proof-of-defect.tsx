import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';

export default function ProofOfDefectScreen() {
  const router = useRouter();
  const [beforePhotos, setBeforePhotos] = useState<string[]>([]);
  const [afterPhotos, setAfterPhotos] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  // Check if all required fields are completed
  const isFormComplete = beforePhotos.length > 0 && afterPhotos.length > 0 && comment.trim() !== '';

  // Simulate photo upload completion (in real app, this would come from navigation params or global state)
  const simulatePhotoUpload = (type: 'before' | 'after') => {
    if (type === 'before') {
      setBeforePhotos(['photo_before_1']);
    } else {
      setAfterPhotos(['photo_after_1']);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleUploadBeforePhoto = () => {
    // Simulate photo upload for demo
    simulatePhotoUpload('before');
    // In real app: router.push('/geo-tag-camera?type=before');
  };

  const handleUploadAfterPhoto = () => {
    // Simulate photo upload for demo
    simulatePhotoUpload('after');
    // In real app: router.push('/geo-tag-camera?type=after');
  };

  const handleAddPhoto = () => {
    router.push('/geo-tag-camera?type=additional');
  };

  const handleSubmit = () => {
    // Check what's missing and show specific error message
    const missingItems = [];
    
    if (beforePhotos.length === 0) {
      missingItems.push('Before photo');
    }
    
    if (afterPhotos.length === 0) {
      missingItems.push('After photo');
    }
    
    if (comment.trim() === '') {
      missingItems.push('Description/Comment');
    }

    if (missingItems.length > 0) {
      const missingText = missingItems.join(', ');
      Alert.alert(
        'Missing Information', 
        `Please upload the following details before submitting:\n\n• ${missingItems.join('\n• ')}`,
        [{ text: 'OK' }]
      );
      return;
    }

    // All required fields are complete
    Alert.alert('Success', 'Proof of Defect submitted successfully!', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Color.colorDarkslategray200} />

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Map Card */}
        <View style={styles.mapCard}>
          <View style={styles.mapContainer}>
            {/* Simulated Map */}
            <View style={styles.mapBackground}>
              <View style={styles.defectLocationMarker}>
                <View style={styles.triangleIcon} />
              </View>
            </View>
          </View>

          <View style={styles.mapInfo}>
            <Text style={styles.timeText}>15 min</Text>
            <Text style={styles.distanceText}>2.6 kms</Text>
          </View>
        </View>

        {/* Proof of Defect Section */}
        <View style={styles.proofSection}>
          <View style={styles.proofHeader}>
            <Text style={styles.proofTitle}>Proof of defect</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleGoBack}>
              <Ionicons name="close" size={20} color={Color.colorBlack} />
            </TouchableOpacity>
          </View>

          <Text style={styles.proofSubtitle}>Fix and upload the Proof of Defect</Text>

          {/* Defect Info Card */}
          <View style={styles.defectInfoCard}>
            <View style={styles.defectImageContainer}>
              <View style={styles.defectImagePlaceholder}>
                <Ionicons name="image-outline" size={40} color="rgba(0, 0, 0, 0.3)" />
              </View>
            </View>

            <View style={styles.defectDetails}>
              <Text style={styles.defectDetailText}>
                <Text style={styles.detailLabel}>Defect Type : </Text>
                <Text style={styles.detailValue}>Broken Sleeper</Text>
              </Text>
              <Text style={styles.defectDetailText}>
                <Text style={styles.detailLabel}>Defect ID : </Text>
                <Text style={styles.detailValue}>#12345</Text>
              </Text>
              <Text style={styles.defectDetailText}>
                <Text style={styles.detailLabel}>Risk level : </Text>
                <Text style={styles.riskHigh}>High</Text>
              </Text>
            </View>
          </View>

          {/* Photo Upload Section */}
          <View style={styles.photoSection}>
            <View style={styles.photoRow}>
              <View style={styles.photoColumn}>
                <Text style={styles.photoLabel}>Before</Text>
                <TouchableOpacity
                  style={[
                    styles.photoUploadCard,
                    beforePhotos.length > 0 && styles.photoUploadCardUploaded
                  ]}
                  onPress={handleUploadBeforePhoto}
                  activeOpacity={0.8}
                >
                  {beforePhotos.length > 0 ? (
                    <>
                      <Ionicons name="checkmark-circle" size={32} color="#00C853" />
                      <Text style={styles.uploadedText}>Photo uploaded</Text>
                    </>
                  ) : (
                    <>
                      <Ionicons name="cloud-upload-outline" size={32} color="rgba(0, 0, 0, 0.4)" />
                      <Text style={styles.uploadText}>Upload the photos</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>

              <View style={styles.photoColumn}>
                <Text style={styles.photoLabel}>After</Text>
                <TouchableOpacity
                  style={[
                    styles.photoUploadCard,
                    afterPhotos.length > 0 && styles.photoUploadCardUploaded
                  ]}
                  onPress={handleUploadAfterPhoto}
                  activeOpacity={0.8}
                >
                  {afterPhotos.length > 0 ? (
                    <>
                      <Ionicons name="checkmark-circle" size={32} color="#00C853" />
                      <Text style={styles.uploadedText}>Photo uploaded</Text>
                    </>
                  ) : (
                    <>
                      <Ionicons name="cloud-upload-outline" size={32} color="rgba(0, 0, 0, 0.4)" />
                      <Text style={styles.uploadText}>Upload the photos</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.addPhotoButton}
              onPress={handleAddPhoto}
              activeOpacity={0.8}
            >
              <Text style={styles.addPhotoText}>Add Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Comment Section */}
          <View style={styles.commentSection}>
            <Text style={styles.commentLabel}>Enter Your Command</Text>
            <TextInput
              style={styles.commentInput}
              multiline
              numberOfLines={4}
              placeholder="Enter your comments here..."
              placeholderTextColor="rgba(0, 0, 0, 0.4)"
              value={comment}
              onChangeText={setComment}
              textAlignVertical="top"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              isFormComplete && styles.submitButtonComplete
            ]}
            onPress={handleSubmit}
            activeOpacity={0.9}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.colorDarkslategray200,
  },
  scrollContainer: {
    flex: 1,
  },

  // Map Card
  mapCard: {
    backgroundColor: Color.colorWhite,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: Border.br_10,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  mapContainer: {
    flex: 1,
    marginRight: 16,
  },
  mapBackground: {
    height: 80,
    backgroundColor: '#f5f5f5',
    borderRadius: Border.br_5,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  defectLocationMarker: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  triangleIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#EA4335',
  },
  mapInfo: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#00C853',
    fontFamily: FontFamily.interMedium,
    marginBottom: 4,
  },
  distanceText: {
    fontSize: FontSize.fs_12,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
  },

  // Proof Section
  proofSection: {
    backgroundColor: Color.colorWhite,
    marginTop: 16,
    borderTopLeftRadius: Border.br_30,
    borderTopRightRadius: Border.br_30,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    minHeight: '80%',
  },
  proofHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  proofTitle: {
    fontSize: FontSize.fs_20,
    fontWeight: '700',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proofSubtitle: {
    fontSize: FontSize.fs_12,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
    marginBottom: 24,
  },

  // Defect Info Card
  defectInfoCard: {
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  defectImageContainer: {
    marginRight: 16,
  },
  defectImagePlaceholder: {
    width: 80,
    height: 60,
    backgroundColor: '#F5F5F5',
    borderRadius: Border.br_5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  defectDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  defectDetailText: {
    fontSize: FontSize.fs_10,
    fontFamily: FontFamily.interMedium,
    marginBottom: 4,
  },
  detailLabel: {
    color: 'rgba(0, 0, 0, 0.6)',
  },
  detailValue: {
    color: Color.colorBlack,
    fontWeight: '500',
  },
  riskHigh: {
    color: '#FF4444',
    fontWeight: '600',
  },

  // Photo Section
  photoSection: {
    marginBottom: 24,
  },
  photoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  photoColumn: {
    flex: 1,
  },
  photoLabel: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    marginBottom: 12,
    textAlign: 'center',
  },
  photoUploadCard: {
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoUploadCardUploaded: {
    backgroundColor: '#F0FFF4',
    borderColor: '#00C853',
    borderStyle: 'solid',
  },
  uploadText: {
    fontSize: FontSize.fs_10,
    color: 'rgba(0, 0, 0, 0.6)',
    fontFamily: FontFamily.interMedium,
    marginTop: 8,
    textAlign: 'center',
  },
  uploadedText: {
    fontSize: FontSize.fs_10,
    color: '#00C853',
    fontFamily: FontFamily.interMedium,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  addPhotoButton: {
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: Border.br_5,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-end',
  },
  addPhotoText: {
    fontSize: FontSize.fs_10,
    fontWeight: '500',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },

  // Comment Section
  commentSection: {
    marginBottom: 32,
  },
  commentLabel: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorBlack,
    fontFamily: FontFamily.interMedium,
    marginBottom: 12,
  },
  commentInput: {
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: FontSize.fs_12,
    fontFamily: FontFamily.interMedium,
    color: Color.colorBlack,
    minHeight: 80,
  },

  // Submit Button
  submitButton: {
    backgroundColor: '#6BB6FF',
    borderRadius: Border.br_10,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#6BB6FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonComplete: {
    backgroundColor: '#1C74E8',
    shadowColor: '#1C74E8',
  },
  submitButtonText: {
    fontSize: FontSize.fs_12,
    fontWeight: '600',
    color: Color.colorWhite,
    fontFamily: FontFamily.interMedium,
  },
});