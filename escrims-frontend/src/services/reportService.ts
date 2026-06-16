import apiClient, { isMockMode } from '../config/axiosConfig';
import type { ReportPayload } from '../models';
import { addMockReport, getMockReportsStore } from '../mocks/mockReports';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const reportService = {
  async createReport(scrimId: string, payload: Omit<ReportPayload, 'scrimId'>): Promise<ReportPayload> {
    const fullPayload: ReportPayload = { ...payload, scrimId };

    if (isMockMode()) {
      await delay();
      return addMockReport(fullPayload);
    }

    const { data } = await apiClient.post(`/scrims/${scrimId}/reportes`, {
      reportingPlayerUsername: payload.reportingPlayerUsername,
      reportedPlayerUsername: payload.reportedPlayerUsername,
      reason: payload.reason,
      lobbyId: scrimId,
    });
    return { ...fullPayload, ...data };
  },

  async getReports(): Promise<ReportPayload[]> {
    if (isMockMode()) {
      await delay();
      return getMockReportsStore();
    }

    return [];
  },
};

export default reportService;
