import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// Replaces the localStorage session logic in the web App.tsx (lines 47-94).
const KEY_AUTH = 'swap_authenticated';
const KEY_ONBOARD = 'swap_onboarding_completed';

interface AuthState {
  ready: boolean;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  login: () => Promise<void>;
  signUp: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    (async () => {
      const [auth, onboard] = await Promise.all([
        AsyncStorage.getItem(KEY_AUTH),
        AsyncStorage.getItem(KEY_ONBOARD),
      ]);
      setIsAuthenticated(auth === 'true');
      setHasCompletedOnboarding(onboard === 'true');
      setReady(true);
    })();
  }, []);

  const login = async () => {
    await AsyncStorage.setItem(KEY_AUTH, 'true');
    setIsAuthenticated(true);
  };

  const signUp = async () => {
    await AsyncStorage.setItem(KEY_AUTH, 'true');
    setIsAuthenticated(true);
    setHasCompletedOnboarding(false);
  };

  const completeOnboarding = async () => {
    await AsyncStorage.setItem(KEY_ONBOARD, 'true');
    setHasCompletedOnboarding(true);
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([KEY_AUTH, KEY_ONBOARD]);
    setIsAuthenticated(false);
    setHasCompletedOnboarding(false);
  };

  return (
    <AuthContext.Provider
      value={{ ready, isAuthenticated, hasCompletedOnboarding, login, signUp, completeOnboarding, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
