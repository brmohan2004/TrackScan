import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DarkModeProvider } from '../contexts/DarkModeContext';
import { AuthProvider } from '../contexts/AuthContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <DarkModeProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="splash" />
            <Stack.Screen name="login" />
            <Stack.Screen name="otp" />
            <Stack.Screen name="home" />
            <Stack.Screen name="tutorial" />
            <Stack.Screen name="start-scan" />
            <Stack.Screen name="scanning-progress" />
            <Stack.Screen name="scan-completed" />
            <Stack.Screen name="defect-detail" />
            <Stack.Screen name="defect-navigation" />
            <Stack.Screen name="defect-location" />
            <Stack.Screen name="proof-of-defect" />
            <Stack.Screen name="geo-tag-camera" />
            <Stack.Screen name="scan-history" />
            <Stack.Screen name="profile-settings" />
            <Stack.Screen name="view-scan-result" />
          </Stack>
          <StatusBar style="auto" />
        </DarkModeProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
