import apiClient, { isMockMode } from '../config/axiosConfig';
import type { ScrimStatistics } from '../models';
import {
  getMockStatistics,
  getMockStatisticsByScrimId,
} from '../mocks/mockStatistics';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const statisticsService = {
  async getStatistics(): Promise<ScrimStatistics[]> {
    if (isMockMode()) {
      await delay();
      return getMockStatistics();
    }

    return [];
  },

  async getStatisticsByScrimId(scrimId: string): Promise<ScrimStatistics | null> {
    if (isMockMode()) {
      await delay();
      return getMockStatisticsByScrimId(scrimId) ?? null;
    }

    return null;
  },

  async saveStatistics(
    scrimId: string,
    winningTeam: string,
  ): Promise<ScrimStatistics> {
    if (isMockMode()) {
      await delay();
      const existing = getMockStatisticsByScrimId(scrimId);
      if (existing) return existing;
      throw new Error('Estadísticas no disponibles en mock');
    }

    const { data } = await apiClient.post<ScrimStatistics>(
      `/scrims/${scrimId}/estadisticas`,
      { winningTeam, status: 'FINISHED' },
    );
    return data;
  },
};

export default statisticsService;
