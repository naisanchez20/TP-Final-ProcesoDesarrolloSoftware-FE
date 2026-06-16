import type { Player } from '../models';

export const mockPlayers: Player[] = [
  {
    id: 'p1',
    username: 'NovaStrike',
    email: 'nova@escrims.test',
    preferredRole: 'Duelist',
    region: 'LATAM',
    platform: 'Valorant',
    visibleRank: 'Diamante',
    averagePingMs: 35,
  },
  {
    id: 'p2',
    username: 'ShadowLane',
    email: 'shadow@escrims.test',
    preferredRole: 'Mid',
    region: 'LATAM',
    platform: 'League of Legends',
    visibleRank: 'Platino',
    averagePingMs: 42,
  },
  {
    id: 'p3',
    username: 'HeadshotKing',
    email: 'headshot@escrims.test',
    preferredRole: 'AWPer',
    region: 'NA',
    platform: 'CS2',
    visibleRank: 'Oro',
    averagePingMs: 28,
  },
  {
    id: 'p4',
    username: 'demo_user',
    email: 'demo@escrims.test',
    preferredRole: 'Flex',
    region: 'LATAM',
    platform: 'Valorant',
    visibleRank: 'Platino',
    averagePingMs: 40,
  },
];

export const mockCurrentUser: Player = mockPlayers[3];
