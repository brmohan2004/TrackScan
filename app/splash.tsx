import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated, 
  StatusBar,
  Image 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const backgroundOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations sequence
    const animationSequence = Animated.sequence([
      // Background fade in
      Animated.timing(backgroundOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      // Logo zoom and fade in
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      // Text fade in
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]);

    animationSequence.start();

    // Navigate based on authentication status after animations and auth check complete
    const timer = setTimeout(() => {
      if (!isLoading) {
        if (isAuthenticated) {
          router.replace('/home');
        } else {
          router.replace('/login');
        }
      }
    }, 3000); // Reduced time since we need to wait for auth check

    return () => clearTimeout(timer);
  }, [isAuthenticated, isLoading]);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#135764" />
      <Animated.View 
        style={[
          styles.container,
          { opacity: backgroundOpacity }
        ]}
      >
        <LinearGradient
          colors={['#135764', '#141F2D']}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <Animated.View 
              style={[
                styles.logoContainer,
                {
                  opacity: logoOpacity,
                  transform: [{ scale: logoScale }]
                }
              ]}
            >
              <Image 
                source={require('../assets/icons/SplashScreen/TrackScan.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </Animated.View>
            
            <Animated.View 
              style={[
                styles.textContainer,
                { opacity: textOpacity }
              ]}
            >
              <Text style={styles.title}>TrackScan</Text>
              <Text style={styles.subtitle}>Inspect-Fix-Confirm</Text>
            </Animated.View>
          </View>
          
          {/* Developed by Qynta */}
          <Animated.View 
            style={[
              styles.footerContainer,
              { opacity: textOpacity }
            ]}
          >
            <Text style={styles.developedByText}>
              developed by <Text style={styles.qyntaText}>Qynta</Text>
            </Text>
          </Animated.View>
        </LinearGradient>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#B8D4D3',
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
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