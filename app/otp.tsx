import React, { useState, useEffect, useRef } from 'react';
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
  Alert,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

export default function OTPScreen() {
  const router = useRouter();
  const { isAuthenticated, verifyOTP } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(90);
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/home');
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendEnabled(true);
    }
  }, [timer]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOTP = () => {
    if (!isResendEnabled) return;
    
    setTimer(18);
    setIsResendEnabled(false);
    setOtp(['', '', '', '', '', '']);
    Alert.alert('OTP Sent', 'A new OTP has been sent to your mobile number');
  };

  const handleVerifyAndContinue = async () => {
    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit OTP');
      return;
    }
    
    if (!acceptTerms) {
      Alert.alert('Error', 'Please accept the Terms and Conditions to continue');
      return;
    }

    setIsLoading(true);
    try {
      await verifyOTP(otpString);
      router.replace('/home');
    } catch (error) {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTermsPress = () => {
    Linking.openURL('https://example.com/terms-and-conditions');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#135764" />
      <LinearGradient colors={['#135764', '#141F2D']} style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          {/* Back Button */}
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.content}>
            {/* Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/icons/LoginScreen/TrackScan.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* Message */}
            <View style={styles.messageContainer}>
              <Text style={styles.messageText}>we are send the 6 Digit Code to</Text>
              <Text style={styles.phoneNumber}>+91 **********</Text>
            </View>

            {/* OTP Title */}
            <Text style={styles.otpTitle}>Enter 6 Digit OTP</Text>

            {/* OTP Input Fields */}
            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  style={[
                    styles.otpInput,
                    digit ? styles.otpInputFilled : null
                  ]}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, index)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                />
              ))}
            </View>

            {/* Timer and Resend */}
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>
                {formatTime(timer)} Sec
              </Text>
              <TouchableOpacity
                style={[
                  styles.resendButton,
                  !isResendEnabled && styles.resendButtonDisabled
                ]}
                onPress={handleResendOTP}
                disabled={!isResendEnabled}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.resendButtonText,
                  !isResendEnabled && styles.resendButtonTextDisabled
                ]}>
                  Resend OTP
                </Text>
              </TouchableOpacity>
            </View>

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => setAcceptTerms(!acceptTerms)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.checkboxInner,
                  acceptTerms && styles.checkboxChecked
                ]}>
                  {acceptTerms && (
                    <Ionicons name="checkmark" size={16} color="#135764" />
                  )}
                </View>
              </TouchableOpacity>
              <Text style={styles.termsText}>
                You must accept the{' '}
                <Text style={styles.termsLink} onPress={handleTermsPress}>
                  Term and Conditions
                </Text>
              </Text>
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={[
                styles.verifyButton,
                isLoading && styles.verifyButtonDisabled
              ]}
              onPress={handleVerifyAndContinue}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.verifyButtonText}>
                {isLoading ? 'Verifying...' : 'Verify and Continue'}
              </Text>
            </TouchableOpacity>

            {/* Developed by Qynta */}
            <View style={styles.footerContainer}>
              <Text style={styles.developedByText}>
                developed by <Text style={styles.qyntaText}>Qynta</Text>
              </Text>
            </View>
          </View>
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
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 100,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  messageText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  phoneNumber: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  otpTitle: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  otpInput: {
    width: 45,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 4,
  },
  otpInputFilled: {
    backgroundColor: '#F0F8FF',
    borderWidth: 2,
    borderColor: '#5A9B97',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  timerText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginRight: 20,
  },
  resendButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  resendButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  resendButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  resendButtonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  checkbox: {
    marginRight: 12,
  },
  checkboxInner: {
    width: 20,
    height: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#E8F5E8',
    borderWidth: 2,
    borderColor: '#5A9B97',
  },
  termsText: {
    fontSize: 14,
    color: '#FFFFFF',
    flex: 1,
  },
  termsLink: {
    color: '#87CEEB',
    textDecorationLine: 'underline',
  },
  verifyButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 16,
    paddingHorizontal: 40,
    alignItems: 'center',
    minWidth: 250,
  },
  verifyButtonDisabled: {
    borderColor: '#FFFFFF80',
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 30,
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