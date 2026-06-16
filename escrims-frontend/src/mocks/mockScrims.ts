import type { Lobby } from '../models';
import { mockPlayers } from './mockPlayers';

export const mockScrims: Lobby[] = [
  {
    id: 's1',
    gameMode: 'Valorant',
    region: 'LATAM',
    minRank: 'Plata',
    maxRank: 'Diamante',
    maxPlayers: 10,
    minPlayers: 10,
    maxPing: 80,
    map: 'Ascent',
    status: 'SEARCHING',
    scheduledTime: new Date(Date.now() + 3600000).toISOString(),
    host: mockPlayers[0],
    players: [mockPlayers[0], mockPlayers[3]],
    confirmedPlayerUsernames: ['NovaStrike'],
  },
  {
    id: 's2',
    gameMode: 'League of Legends',
    region: 'LATAM',
    minRank: 'Oro',
    maxRank: 'Platino',
    maxPlayers: 10,
    minPlayers: 10,
    maxPing: 100,
    map: 'Summoners Rift',
    status: 'CONFIRMED',
    scheduledTime: new Date(Date.now() + 7200000).toISOString(),
    host: mockPlayers[1],
    players: mockPlayers.slice(0, 3),
    confirmedPlayerUsernames: ['NovaStrike', 'ShadowLane', 'HeadshotKing'],
  },
  {
    id: 's3',
    gameMode: 'CS2',
    region: 'NA',
    minRank: 'Bronce',
    maxRank: 'Oro',
    maxPlayers: 10,
    minPlayers: 10,
    maxPing: 60,
    map: 'Mirage',
    status: 'PLAYING',
    scheduledTime: new Date().toISOString(),
    host: mockPlayers[2],
    players: mockPlayers,
    confirmedPlayerUsernames: mockPlayers.map((p) => p.username),
  },
  {
    id: 's4',
    gameMode: 'Valorant',
    region: 'EU',
    minRank: 'Hierro',
    maxRank: 'Plata',
    maxPlayers: 6,
    minPlayers: 6,
    maxPing: 90,
    map: 'Bind',
    status: 'CREATED',
    scheduledTime: new Date(Date.now() + 86400000).toISOString(),
    host: mockPlayers[0],
    players: [mockPlayers[0]],
    confirmedPlayerUsernames: [],
  },
];

/** Copia mutable en memoria para simular CRUD en mock */
let mockScrimsStore = [...mockScrims];

export const getMockScrimsStore = (): Lobby[] => mockScrimsStore;

export const setMockScrimsStore = (scrims: Lobby[]): void => {
  mockScrimsStore = scrims;
};

export const resetMockScrimsStore = (): void => {
  mockScrimsStore = [...mockScrims];
};
