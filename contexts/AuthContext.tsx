import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (accessCode: string, mobileNumber: string) => Promise<void>;
    logout: () => Promise<void>;
    verifyOTP: (otp: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

const AUTH_STORAGE_KEY = '@trackscan_auth';
const USER_DATA_KEY = '@trackscan_user_data';

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check authentication status on app start
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const authData = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
            if (authData) {
                const { isLoggedIn, timestamp } = JSON.parse(authData);

                // Check if the session is still valid (optional: add expiration logic)
                const currentTime = Date.now();
                const sessionDuration = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds

                if (isLoggedIn && (currentTime - timestamp) < sessionDuration) {
                    setIsAuthenticated(true);
                } else {
                    // Session expired, clear storage
                    await AsyncStorage.multiRemove([AUTH_STORAGE_KEY, USER_DATA_KEY]);
                    setIsAuthenticated(false);
                }
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (accessCode: string, mobileNumber: string) => {
        try {
            // Store temporary login data for OTP verification
            const tempData = {
                accessCode,
                mobileNumber,
                timestamp: Date.now(),
            };
            await AsyncStorage.setItem('@trackscan_temp_login', JSON.stringify(tempData));

            // In a real app, you would make an API call here to send OTP
            console.log('Login initiated for:', mobileNumber);
        } catch (error) {
            console.error('Login error:', error);
            throw new Error('Login failed');
        }
    };

    const verifyOTP = async (otp: string) => {
        try {
            // Get temporary login data
            const tempData = await AsyncStorage.getItem('@trackscan_temp_login');
            if (!tempData) {
                throw new Error('No login session found');
            }

            const { accessCode, mobileNumber } = JSON.parse(tempData);

            // In a real app, you would verify OTP with backend
            // For demo purposes, we'll accept any 6-digit OTP
            if (otp.length === 6) {
                // Store authentication data
                const authData = {
                    isLoggedIn: true,
                    timestamp: Date.now(),
                };

                const userData = {
                    accessCode,
                    mobileNumber,
                    loginTime: new Date().toISOString(),
                };

                await AsyncStorage.multiSet([
                    [AUTH_STORAGE_KEY, JSON.stringify(authData)],
                    [USER_DATA_KEY, JSON.stringify(userData)],
                ]);

                // Clear temporary data
                await AsyncStorage.removeItem('@trackscan_temp_login');

                setIsAuthenticated(true);
            } else {
                throw new Error('Invalid OTP');
            }
        } catch (error) {
            console.error('OTP verification error:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            // Clear all stored data
            await AsyncStorage.multiRemove([
                AUTH_STORAGE_KEY,
                USER_DATA_KEY,
                '@trackscan_temp_login',
            ]);

            setIsAuthenticated(false);
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                isLoading,
                login,
                logout,
                verifyOTP,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};