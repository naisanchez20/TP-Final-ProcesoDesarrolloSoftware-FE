import apiClient, { isMockMode } from '../config/axiosConfig';
import {
  AUTH_TOKEN_KEY,
  AUTH_USER_KEY,
} from '../constants/appConstants';
import type {
  LoginPayload,
  LoginResponse,
  Player,
  RegisterPayload,
} from '../models';
import { mockCurrentUser } from '../mocks/mockPlayers';
import { persistSessionFromToken, persistSessionUser } from '../utils/authUtils';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    if (isMockMode()) {
      await delay();
      if (!payload.identifier.includes('@') || payload.password.length < 3) {
        throw new Error('Credenciales inválidas (mock: email válido + password 3+ chars)');
      }
      const token = 'Bearer mock-jwt-token-demo';
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(mockCurrentUser));
      return { message: 'Authentication succeeded', token };
    }

    try {
      const { data } = await apiClient.post<LoginResponse>('/auth/login', payload);
      if (data.token) {
        persistSessionFromToken(data.token);
      }
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('unverified') || msg.includes('Invalid credentials')) {
        throw new Error(
          'Credenciales incorrectas o email no verificado. ' +
            'Si te registraste recién, esperá unos segundos e intentá de nuevo. ' +
            'Si el problema persiste, registrate con otro email.',
        );
      }
      throw err;
    }
  },

  async register(payload: RegisterPayload): Promise<Player> {
    if (isMockMode()) {
      await delay();
      const player: Player = {
        id: crypto.randomUUID(),
        username: payload.playerName,
        email: payload.email,
        preferredRole: payload.preferredRole,
        region: payload.region,
        platform: payload.platform,
        availability: payload.availability,
        visibleRank: payload.platform,
      };
      return player;
    }

    const { data } = await apiClient.post<Player>('/auth/register', payload, {
      headers: {
        'X-User-Role': 'USER',
      },
    });

    if (data.verificationToken) {
      await this.verifyEmail(payload.playerName, data.verificationToken);
    }

    persistSessionUser({
      id: data.id,
      username: data.username,
      email: data.email,
      role: 'USER',
      preferredRole: data.preferredRole,
      region: data.region,
      platform: data.platform,
      availability: data.availability,
    });

    return data;
  },

  async verifyEmail(username: string, token: string): Promise<string> {
    if (isMockMode()) {
      await delay();
      return `Email verificado para ${username} (mock)`;
    }

    const { data } = await apiClient.post<{ mensaje: string }>(
      '/auth/verify-email',
      null,
      {
        params: { username, token },
        headers: {
          'X-User-Role': 'USER',
          'X-User-Name': username,
        },
      },
    );
    return data.mensaje;
  },

  logout(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  },

  getStoredToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  getStoredUser(): Player | null {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Player;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return Boolean(this.getStoredToken());
  },
};

export default authService;
