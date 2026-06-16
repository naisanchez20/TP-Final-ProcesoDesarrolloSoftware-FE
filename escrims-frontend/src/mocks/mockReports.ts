import type { ReportPayload } from '../models';

export const mockReports: ReportPayload[] = [
  {
    reportingPlayerUsername: 'demo_user',
    scrimId: 's3',
    reportedPlayerUsername: 'HeadshotKing',
    reason: 'Toxicidad',
    description: 'Insultos repetidos en chat de voz.',
  },
];

let mockReportsStore = [...mockReports];

export const getMockReportsStore = (): ReportPayload[] => mockReportsStore;

export const addMockReport = (report: ReportPayload): ReportPayload => {
  mockReportsStore = [...mockReportsStore, report];
  return report;
};
