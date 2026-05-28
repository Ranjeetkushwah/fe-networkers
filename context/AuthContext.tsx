'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import { useRouter } from 'next/navigation';
import { api } from '@/services/api';
import { safeStorage } from '@/utils/storage';

interface AuthContextType {
  user: any | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (payload: any) => Promise<void>;
  register: (payload: any) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    initAuth();
  }, []);

  const initAuth = async () => {
    try {
      if (typeof window === 'undefined') return;

      const storedToken = safeStorage.getItem('token');
      const storedUser = safeStorage.getItem('user');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      setToken(storedToken);

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      try {
        const profile = await api.getUserProfile();

        setUser(profile);

        safeStorage.setItem(
          'user',
          JSON.stringify(profile)
        );
      } catch (error: any) {
        console.error(
          'Session validation failed:',
          error?.message || error
        );

        safeStorage.removeItem('token');
        safeStorage.removeItem('user');

        setToken(null);
        setUser(null);
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload: any) => {
    try {
      setLoading(true);

      const response: any = await api.login(payload);

      if (!response?.accessToken) {
        throw new Error('Invalid login response');
      }

      const jwtToken = response.accessToken;
      const userData = response.user || null;

      safeStorage.setItem('token', jwtToken);

      if (userData) {
        safeStorage.setItem(
          'user',
          JSON.stringify(userData)
        );
      }

      setToken(jwtToken);
      setUser(userData);

      try {
        const profile = await api.getUserProfile();

        setUser(profile);

        safeStorage.setItem(
          'user',
          JSON.stringify(profile)
        );
      } catch (error) {
        console.warn(
          'Could not fetch latest profile'
        );
      }

      router.push('/');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: any) => {
    try {
      setLoading(true);

      await api.register(payload);

      await login({
        email: payload.email,
        password: payload.password,
      });
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    safeStorage.removeItem('token');
    safeStorage.removeItem('user');

    setToken(null);
    setUser(null);

    router.push('/login');
  };

  const refreshUser = async () => {
    try {
      const profile = await api.getUserProfile();

      setUser(profile);

      safeStorage.setItem(
        'user',
        JSON.stringify(profile)
      );
    } catch (error) {
      console.error(
        'Failed to refresh profile:',
        error
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {loading ? (
        <div className="min-h-screen bg-[#0d0f12] text-white flex items-center justify-center">
          <div className="text-center">
            <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-[#c51d24] text-white font-bold text-2xl animate-pulse">
              N
            </div>

            <p className="mt-4 text-sm text-gray-400">
              Loading session...
            </p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
};

