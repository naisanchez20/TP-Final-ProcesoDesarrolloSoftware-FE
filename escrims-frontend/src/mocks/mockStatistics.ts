import type { ScrimStatistics } from '../models';
import { mockPlayers } from './mockPlayers';

export const mockStatistics: ScrimStatistics[] = [
  {
    id: 'stat1',
    scrimId: 's3',
    redTeam: [mockPlayers[0], mockPlayers[2]],
    blueTeam: [mockPlayers[1], mockPlayers[3]],
    winningTeam: 'ROJO',
    status: 'FINISHED',
    startTime: new Date(Date.now() - 5400000).toISOString(),
    endTime: new Date(Date.now() - 3600000).toISOString(),
    durationMinutes: 32,
    mvp: 'NovaStrike',
  },
  {
    id: 'stat2',
    scrimId: 's2',
    redTeam: [mockPlayers[0], mockPlayers[3]],
    blueTeam: [mockPlayers[1], mockPlayers[2]],
    winningTeam: 'AZUL',
    status: 'FINISHED',
    startTime: new Date(Date.now() - 86400000).toISOString(),
    endTime: new Date(Date.now() - 84600000).toISOString(),
    durationMinutes: 28,
    mvp: 'ShadowLane',
  },
];

export const getMockStatistics = (): ScrimStatistics[] => mockStatistics;

export const getMockStatisticsByScrimId = (
  scrimId: string,
): ScrimStatistics | undefined =>
  mockStatistics.find((s) => s.scrimId === scrimId);
