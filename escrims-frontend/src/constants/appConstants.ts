export const GAMES = ['Valorant', 'League of Legends', 'CS2'] as const;

export const REGIONS = ['LATAM', 'NA', 'EU', 'BR'] as const;

export const RANKS = [
  'Hierro',
  'Bronce',
  'Plata',
  'Oro',
  'Platino',
  'Diamante',
  'Inmortal',
  'Radiante',
] as const;

export const MATCHMAKING_STRATEGIES = [
  { value: 'MMR', label: 'MMR (ByMMRStrategy)' },
  { value: 'LATENCIA', label: 'Latencia (ByLatencyStrategy)' },
  { value: 'HISTORIAL', label: 'Historial (ByHistoryStrategy)' },
] as const;

export const REPORT_REASONS = [
  'Toxicidad',
  'AFK',
  'Cheating',
  'Griefing',
  'Otro',
] as const;

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  CREATE_SCRIM: '/scrims/create',
  SCRIM_DETAIL: '/scrims/:id',
  MY_SCRIMS: '/my-scrims',
  REPORTS: '/reports',
  STATISTICS: '/statistics',
} as const;

export const AUTH_TOKEN_KEY = 'escrims_token';
export const AUTH_USER_KEY = 'escrims_user';
