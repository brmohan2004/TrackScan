import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { isAuthenticated, login } = useAuth();
  const [accessCode, setAccessCode] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/home');
    }
  }, [isAuthenticated]);

  // Check if form is valid
  const isFormValid = accessCode.trim().length > 0 && mobileNumber.trim().length === 10;

  const handleGetOTP = async () => {
    if (!isFormValid) {
      return; // Don't proceed if form is not valid
    }

    setIsLoading(true);
    try {
      await login(accessCode, mobileNumber);
      router.push('/otp');
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#135764" />
      <LinearGradient colors={['#135764', '#141F2D']} style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/icons/LoginScreen/TrackScan.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* Character Image */}
            <View style={styles.characterContainer}>
              <Image
                source={require('../assets/icons/LoginScreen/Charactor.png')}
                style={styles.characterImage}
                resizeMode="contain"
              />
            </View>

            {/* Login Form */}
            <View style={styles.formContainer}>
              <View style={styles.formHeader}>
                <Text style={styles.formTitle}>log-in</Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Enter your access code</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Example: MOH1234@qw"
                  placeholderTextColor="#AAA"
                  value={accessCode}
                  onChangeText={setAccessCode}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Enter your mobile number</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Example: +91 1234567890"
                  placeholderTextColor="#AAA"
                  value={mobileNumber}
                  onChangeText={(text) => {
                    // Only allow numbers and limit to 10 digits
                    const numericText = text.replace(/[^0-9]/g, '');
                    if (numericText.length <= 10) {
                      setMobileNumber(numericText);
                    }
                  }}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.otpButton,
                  isFormValid ? styles.otpButtonActive : styles.otpButtonInactive,
                  isLoading && styles.otpButtonDisabled
                ]}
                onPress={handleGetOTP}
                disabled={!isFormValid || isLoading}
                activeOpacity={isFormValid ? 0.8 : 1}
              >
                <Text style={[
                  styles.otpButtonText,
                  !isFormValid && styles.otpButtonTextInactive
                ]}>
                  {isLoading ? 'Please wait...' : 'Get OTP'}
                </Text>
              </TouchableOpacity>
            </View>
            
            {/* Developed by Qynta */}
            <View style={styles.footerContainer}>
              <Text style={styles.developedByText}>
                developed by <Text style={styles.qyntaText}>Qynta</Text>
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  logo: {
    width: 60,
    height: 60,
  },
  characterContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  characterImage: {
    width: 280,
    height: 200,
  },
  formContainer: {
    backgroundColor: '#E8E8E8',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    padding: 32,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  formHeader: {
    position: 'relative',
    marginBottom: 32,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#5A9B97',
    textAlign: 'left',
    position: 'absolute',
    top: -20,
    left: 0,
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  inputContainer: {
    marginBottom: 28,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 18,
    fontSize: 16,
    color: '#333',
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  otpButton: {
    borderRadius: 30,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  otpButtonActive: {
    backgroundColor: '#141F2D',
  },
  otpButtonInactive: {
    backgroundColor: '#CCCCCC',
    shadowOpacity: 0,
    elevation: 0,
  },
  otpButtonDisabled: {
    backgroundColor: '#A0A0A0',
  },
  otpButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  otpButtonTextInactive: {
    color: '#999999',
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  developedByText: {
    fontSize: 8,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },
  qyntaText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
});