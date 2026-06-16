import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { LoginPayload, Player, RegisterPayload } from '../models';
import { authService } from '../services/authService';
import { AUTH_USER_KEY } from '../constants/appConstants';
import { getStoredSessionUser } from '../utils/authUtils';

interface AuthContextValue {
  user: Player | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<Player>;
  logout: () => void;
  setUser: (player: Player | null) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<Player | null>(() => getStoredSessionUser());

  const setUser = useCallback((player: Player | null) => {
    setUserState(player);
    if (player) {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(player));
    }
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    await authService.login(payload);
    const stored = getStoredSessionUser();
    setUserState(
      stored ?? {
        id: 'session',
        username: payload.identifier.split('@')[0],
        email: payload.identifier,
        role: 'USER',
      },
    );
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const player = await authService.register(payload);
    return player;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUserState(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user) || authService.isAuthenticated(),
      login,
      register,
      logout,
      setUser,
    }),
    [user, login, register, logout, setUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
