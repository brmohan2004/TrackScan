import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  ScrollView, 
  TouchableOpacity, 
  Switch,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import FloatingNavBar from '../components/FloatingNavBar';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useAuth } from '../contexts/AuthContext';

// Custom 2D Vector Icons
const DarkModeIcon = ({ size = 24, color = '#333' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{
      width: size * 0.7,
      height: size * 0.7,
      borderRadius: size * 0.35,
      backgroundColor: color,
      position: 'relative',
    }}>
      <View style={{
        position: 'absolute',
        top: -2,
        right: -2,
        width: size * 0.4,
        height: size * 0.4,
        borderRadius: size * 0.2,
        backgroundColor: '#f5f5f5',
      }} />
    </View>
  </View>
);

const LogoutIcon = ({ size = 24, color = '#FFFFFF' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    {/* Door frame */}
    <View style={{
      width: size * 0.7,
      height: size * 0.8,
      borderWidth: 2,
      borderColor: color,
      borderRadius: 3,
      borderRightWidth: 0,
      position: 'relative',
    }}>
      {/* Door handle */}
      <View style={{
        position: 'absolute',
        left: size * 0.1,
        top: '45%',
        width: 2,
        height: 2,
        backgroundColor: color,
        borderRadius: 1,
      }} />
    </View>
    {/* Arrow */}
    <View style={{
      position: 'absolute',
      right: 0,
      top: '50%',
      marginTop: -1,
      width: size * 0.4,
      height: 2,
      backgroundColor: color,
    }} />
    {/* Arrow head */}
    <View style={{
      position: 'absolute',
      right: -1,
      top: '50%',
      marginTop: -3,
      width: 0,
      height: 0,
      borderLeftWidth: 6,
      borderTopWidth: 3,
      borderBottomWidth: 3,
      borderLeftColor: color,
      borderTopColor: 'transparent',
      borderBottomColor: 'transparent',
    }} />
  </View>
);

export default function ProfileSettingsScreen() {
  const router = useRouter();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { isAuthenticated, logout } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [camera, setCamera] = useState(true);
  const [location, setLocation] = useState(true);

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/splash');
    }
  }, [isAuthenticated]);

  const handleDarkModeToggle = () => {
    toggleDarkMode();
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: async () => {
            await logout();
            router.replace('/splash');
          }
        }
      ]
    );
  };

  const handleMenuPress = (item: string) => {
    console.log(`Navigate to ${item}`);
  };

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
    sectionTitle: {
      color: darkMode ? '#FFFFFF' : '#333',
    },
    permissionCard: {
      backgroundColor: darkMode ? '#4B4B4B' : '#B0BEC5',
      borderWidth: darkMode ? 1 : 0,
      borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
    },
    menuCard: {
      backgroundColor: darkMode ? '#4B4B4B' : '#ffffff',
      borderWidth: darkMode ? 1 : 0,
      borderColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
    },
  };

  return (
    <>
      <StatusBar 
        barStyle={darkMode ? "light-content" : "dark-content"} 
        backgroundColor={darkMode ? "#242424" : "#135764"} 
      />
      <View style={[styles.container, dynamicStyles.container]}>
        {/* Header - Device Status Indicator */}
        <View style={[styles.header, { backgroundColor: darkMode ? '#242424' : '#135764' }]}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogoutIcon size={25} color="#ef4242ff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <View style={[styles.profileSection, dynamicStyles.card]}>
            <View style={styles.profileImageContainer}>
              <View style={styles.profileImage}>
                <View style={styles.profileColorBar} />
                <Text style={styles.profileBrand}>FAINT</Text>
              </View>
            </View>
            
            <View style={styles.profileInfo}>
              <Text style={[styles.profileRole, dynamicStyles.text]}>Supervisor</Text>
              <Text style={[styles.profilePhone, dynamicStyles.text]}>+91 1234567890</Text>
              <Text style={[styles.profileEmail, dynamicStyles.text]}>abcd123@gmail.com</Text>
            </View>
          </View>

          {/* Dark Mode Setting */}
          <View style={[styles.settingItem, dynamicStyles.card]}>
            <View style={styles.settingLeft}>
              <View style={styles.iconContainer}>
                <DarkModeIcon size={20} color={darkMode ? '#FFFFFF' : '#333'} />
              </View>
              <Text style={[styles.settingText, dynamicStyles.text]}>Dark Mode</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={handleDarkModeToggle}
              trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
              thumbColor="#ffffff"
              ios_backgroundColor="#E0E0E0"
            />
          </View>

          {/* Permissions Section */}
          <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>Permissions</Text>
          
          <View style={[styles.permissionItem, dynamicStyles.permissionCard]}>
            <View style={styles.settingLeft}>
              <View style={styles.iconContainer}>
                <Text style={styles.settingIconText}>🔔</Text>
              </View>
              <Text style={[styles.settingText, dynamicStyles.text]}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#E0E0E0', true: darkMode ? '#242424' : '#135764' }}
              thumbColor="#ffffff"
              ios_backgroundColor={darkMode ? '#242424' : '#135764'}
            />
          </View>

          <View style={[styles.permissionItem, dynamicStyles.permissionCard]}>
            <View style={styles.settingLeft}>
              <View style={styles.iconContainer}>
                <Text style={styles.settingIconText}>📷</Text>
              </View>
              <Text style={[styles.settingText, dynamicStyles.text]}>Camera</Text>
            </View>
            <Switch
              value={camera}
              onValueChange={setCamera}
              trackColor={{ false: '#E0E0E0', true: darkMode ? '#242424' : '#135764' }}
              thumbColor="#ffffff"
              ios_backgroundColor={darkMode ? '#242424' : '#135764'}
            />
          </View>

          <View style={[styles.permissionItem, dynamicStyles.permissionCard]}>
            <View style={styles.settingLeft}>
              <View style={styles.iconContainer}>
                <Text style={styles.settingIconText}>📍</Text>
              </View>
              <Text style={[styles.settingText, dynamicStyles.text]}>Location</Text>
            </View>
            <Switch
              value={location}
              onValueChange={setLocation}
              trackColor={{ false: '#E0E0E0', true: darkMode ? '#242424' : '#135764' }}
              thumbColor="#ffffff"
              ios_backgroundColor={darkMode ? '#242424' : '#135764'}
            />
          </View>

          {/* Support Section */}
          <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>Support</Text>

          <TouchableOpacity 
            style={[styles.menuItem, dynamicStyles.menuCard]}
            onPress={() => handleMenuPress('Privacy Policy')}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.settingIconText}>🛡</Text>
            </View>
            <Text style={[styles.settingText, dynamicStyles.text]}>Privacy Policy</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, dynamicStyles.menuCard]}
            onPress={() => handleMenuPress('Terms & Conditions')}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.settingIconText}>📄</Text>
            </View>
            <Text style={[styles.settingText, dynamicStyles.text]}>Terms & Conditions</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, dynamicStyles.menuCard]}
            onPress={() => handleMenuPress('Contact Us')}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.settingIconText}>✉</Text>
            </View>
            <Text style={[styles.settingText, dynamicStyles.text]}>Contact Us</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, dynamicStyles.menuCard]}
            onPress={() => handleMenuPress('Help & FAQ')}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.settingIconText}>❓</Text>
            </View>
            <Text style={[styles.settingText, dynamicStyles.text]}>Help & FAQ</Text>
          </TouchableOpacity>

          <View style={styles.bottomSpacing} />
        </ScrollView>

        <FloatingNavBar currentScreen="profile" />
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
    paddingBottom: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutIcon: {
    color: '#FF4444',
    fontSize: 20,
    marginRight: 8,
    fontWeight: 'bold',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  scrollContainer: {
    flex: 1,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  profileImageContainer: {
    marginRight: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileColorBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: '#FFA500',
    borderTopLeftRadius: 40,
    borderBottomLeftRadius: 40,
  },
  profileBrand: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  profileInfo: {
    flex: 1,
  },
  profileRole: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingIconText: {
    fontSize: 16,
  },
  settingText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#B0BEC5',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  bottomSpacing: {
    height: 100,
  },
});