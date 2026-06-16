import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from '../constants/appConstants';
import type { Player } from '../models';

interface JwtClaims {
  sub?: string;
  role?: string;
  email?: string;
  userId?: string;
}

export function parseJwtPayload(token: string): JwtClaims | null {
  const raw = token.replace(/^Bearer\s+/i, '');
  const parts = raw.split('.');
  if (parts.length < 2) return null;

  try {
    const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as JwtClaims;
  } catch {
    return null;
  }
}

export function persistSessionFromToken(token: string): Player | null {
  const claims = parseJwtPayload(token);
  if (!claims?.sub) return null;

  const user: Player = {
    id: claims.userId ?? 'session',
    username: claims.sub,
    email: typeof claims.email === 'string' ? claims.email : '',
    role: typeof claims.role === 'string' ? claims.role : 'USER',
  };

  localStorage.setItem(AUTH_TOKEN_KEY, token.startsWith('Bearer') ? token : `Bearer ${token}`);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  return user;
}

export function getStoredSessionUser(): Player | null {
  const raw = localStorage.getItem(AUTH_USER_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as Player;
    } catch {
      /* fall through */
    }
  }

  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (!token) return null;
  return persistSessionFromToken(token);
}

export function persistSessionUser(user: Player): void {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}
