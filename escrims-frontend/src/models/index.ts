export interface Player {
  id: string;
  username: string;
  email: string;
  preferredRole?: string;
  region?: string;
  platform?: string;
  availability?: string;
  visibleRank?: string;
  averagePingMs?: number;
  rank?: number;
  gamesPlayed?: number;
  wins?: number;
  losses?: number;
  kda?: number;
  emailVerificationStatus?: string;
  role?: string;
  verificationToken?: string;
}

export interface RegisterPayload {
  playerName: string;
  email: string;
  password: string;
  preferredRole: string;
  region: string;
  platform: string;
  availability: string;
}


export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface LoginResponse {
  message?: string;
  mensaje?: string;
  token?: string;
  error?: string;
}

export interface Lobby {
  id: string;
  scheduledTime?: string;
  maxPlayers: number;
  minPlayers?: number;
  region: string;
  minRank: string;
  maxRank: string;
  maxPing?: number;
  gameMode: string;
  map?: string;
  status: string;
  host?: Player;
  players?: Player[];
  confirmedPlayerUsernames?: string[];
}

export type MatchmakingStrategy = 'MMR' | 'LATENCIA' | 'HISTORIAL';

export interface CreateScrimPayload {
  juego: string;
  region: string;
  rangoMin: string;
  rangoMax: string;
  cantidadTotalJugadores: number;
  cantidadJugadoresPorLado: number;
  latenciaMax?: number;
  fecha?: string;
  duracion?: string;
  modalidad?: string;
  mapa?: string;
  formato?: string;
  hostUserName: string;
  matchmakingStrategy?: MatchmakingStrategy;
}

export interface CreateScrimFormValues {
  juego: string;
  region: string;
  rangoMin: string;
  rangoMax: string;
  maxPlayers: number;
  matchmakingStrategy: MatchmakingStrategy;
}

export interface ApplyToScrimPayload {
  username: string;
  desiredRole: string;
}
export interface ConfirmParticipationPayload {
  username: string;
}

export interface ReportPayload {
  reportingPlayerUsername: string;
  scrimId: string;
  reportedPlayerUsername: string;
  reason: string;
  description?: string;
}

export interface ScrimStatistics {
  id: string;
  scrimId?: string;
  redTeam: Player[];
  blueTeam: Player[];
  winningTeam: string;
  status: string;
  startTime?: string;
  endTime?: string;
  durationMinutes?: number;
  mvp?: string;
}

export interface ScrimFilters {
  juego?: string;
  region?: string;
  rangoMin?: string;
  rangoMax?: string;
  fecha?: string;
  latenciaMax?: number;
}

export type ScrimStatus =
  | 'CREATED'
  | 'SEARCHING'
  | 'CONFIRMED'
  | 'PLAYING'
  | 'FINISHED'
  | 'CANCELED'
  | string;
