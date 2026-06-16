import apiClient, { isMockMode } from '../config/axiosConfig';
import type {
  ApplyToScrimPayload,
  ConfirmParticipationPayload,
  CreateScrimFormValues,
  CreateScrimPayload,
  Lobby,
  ScrimFilters,
} from '../models';
import { toActionMessage } from '../utils/apiResponseUtils';
import {
  getMockScrimsStore,
  setMockScrimsStore,
} from '../mocks/mockScrims';
import { mockCurrentUser } from '../mocks/mockPlayers';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

const normalizeLobby = (lobby: Lobby): Lobby => ({
  ...lobby,
  id: String(lobby.id),
});

export const mapFormToCreatePayload = (
  form: CreateScrimFormValues,
  hostUserName: string,
): CreateScrimPayload => ({
  juego: form.juego,
  region: form.region,
  rangoMin: form.rangoMin,
  rangoMax: form.rangoMax,
  cantidadTotalJugadores: form.maxPlayers,
  cantidadJugadoresPorLado: Math.floor(form.maxPlayers / 2),
  latenciaMax: form.matchmakingStrategy === 'LATENCIA' ? 80 : 100,
  hostUserName,
  matchmakingStrategy: form.matchmakingStrategy,
  modalidad: 'Competitivo',
  mapa: 'Por definir',
  duracion: '45min',
});

export const scrimService = {

  async getScrims(filters?: ScrimFilters): Promise<Lobby[]> {
    if (isMockMode()) {
      await delay();
      let result = getMockScrimsStore();
      if (filters?.juego) {
        result = result.filter((s) => s.gameMode === filters.juego);
      }
      if (filters?.region) {
        result = result.filter((s) => s.region === filters.region);
      }
      return result;
    }

    const { data } = await apiClient.get<Lobby[]>('/scrims', { params: filters });
    return data.map(normalizeLobby);
  },


  async getScrimById(id: string): Promise<Lobby> {
    if (isMockMode()) {
      await delay();
      const scrim = getMockScrimsStore().find((s) => s.id === id);
      if (!scrim) throw new Error('Scrim no encontrado');
      return scrim;
    }


    const scrims = await this.getScrims();
    const scrim = scrims.find((s) => s.id === id);
    if (!scrim) throw new Error('Scrim no encontrado');
    return scrim;
  },

  async createScrim(form: CreateScrimFormValues, hostUserName: string): Promise<Lobby> {
    const payload = mapFormToCreatePayload(form, hostUserName);

    if (isMockMode()) {
      await delay();
      const newScrim: Lobby = {
        id: crypto.randomUUID(),
        gameMode: form.juego,
        region: form.region,
        minRank: form.rangoMin,
        maxRank: form.rangoMax,
        maxPlayers: form.maxPlayers,
        minPlayers: form.maxPlayers,
        status: 'CREATED',
        scheduledTime: new Date().toISOString(),
        host: mockCurrentUser,
        players: [mockCurrentUser],
        confirmedPlayerUsernames: [],
        map: 'Por definir',
      };
      setMockScrimsStore([newScrim, ...getMockScrimsStore()]);
      return newScrim;
    }

    const { data } = await apiClient.post<Lobby>('/scrims', payload);
    return normalizeLobby(data);
  },


  async applyToScrim(id: string, payload: ApplyToScrimPayload): Promise<{ message: string }> {
    if (isMockMode()) {
      await delay();
      const store = getMockScrimsStore();
      const idx = store.findIndex((s) => s.id === id);
      if (idx === -1) throw new Error('Scrim no encontrado');

      const scrim = { ...store[idx] };
      const players = [...(scrim.players ?? [])];
      if (!players.some((p) => p.username === payload.username)) {
        players.push({ ...mockCurrentUser, username: payload.username });
      }
      scrim.players = players;
      scrim.status = 'SEARCHING';
      store[idx] = scrim;
      setMockScrimsStore([...store]);
      return { message: 'Postulación enviada correctamente' };
    }

    const { data } = await apiClient.post(`/scrims/${id}/postular`, payload);
    return toActionMessage(data, 'Postulación enviada correctamente');
  },


  async confirmParticipation(
    id: string,
    payload: ConfirmParticipationPayload,
  ): Promise<{ message: string }> {
    if (isMockMode()) {
      await delay();
      const store = getMockScrimsStore();
      const idx = store.findIndex((s) => s.id === id);
      if (idx === -1) throw new Error('Scrim no encontrado');

      const scrim = { ...store[idx] };
      const confirmed = new Set(scrim.confirmedPlayerUsernames ?? []);
      confirmed.add(payload.username);
      scrim.confirmedPlayerUsernames = [...confirmed];
      if (confirmed.size >= scrim.maxPlayers) {
        scrim.status = 'CONFIRMED';
      }
      store[idx] = scrim;
      setMockScrimsStore([...store]);
      return { message: 'Participación confirmada' };
    }

    const { data } = await apiClient.post(`/scrims/${id}/confirmar`, payload);
    return toActionMessage(data, 'Participación confirmada');
  },


  async startScrim(id: string): Promise<{ message: string }> {
    if (isMockMode()) {
      await delay();
      this.updateMockStatus(id, 'PLAYING');
      return { message: 'Scrim iniciado' };
    }

    await apiClient.post(`/scrims/${id}/iniciar`);
    return { message: 'Scrim iniciado' };
  },


  async finishScrim(id: string): Promise<{ message: string }> {
    if (isMockMode()) {
      await delay();
      this.updateMockStatus(id, 'FINISHED');
      return { message: 'Scrim finalizado' };
    }

    const { data } = await apiClient.post(`/scrims/${id}/finalizar`);
    return toActionMessage(data, 'Scrim finalizado');
  },


  async cancelScrim(id: string): Promise<{ message: string }> {
    if (isMockMode()) {
      await delay();
      this.updateMockStatus(id, 'CANCELED');
      return { message: 'Scrim cancelado' };
    }

    const { data } = await apiClient.post(`/scrims/${id}/cancelar`);
    return toActionMessage(data, 'Scrim cancelado');
  },

  async getMyScrims(username: string): Promise<Lobby[]> {
    const all = await this.getScrims();
    return all.filter(
      (s) =>
        s.host?.username === username ||
        s.players?.some((p) => p.username === username),
    );
  },

  updateMockStatus(id: string, status: string): void {
    const store = getMockScrimsStore();
    const idx = store.findIndex((s) => s.id === id);
    if (idx !== -1) {
      store[idx] = { ...store[idx], status };
      setMockScrimsStore([...store]);
    }
  },
};

export default scrimService;
