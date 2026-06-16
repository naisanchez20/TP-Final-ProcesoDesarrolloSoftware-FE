import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/common/Feedback';
import {
  GAMES,
  MATCHMAKING_STRATEGIES,
  RANKS,
  REGIONS,
  ROUTES,
} from '../constants/appConstants';
import type { CreateScrimFormValues, MatchmakingStrategy } from '../models';
import { scrimService } from '../services/scrimService';

const DEFAULT_FORM: CreateScrimFormValues = {
  juego: GAMES[0],
  region: REGIONS[0],
  rangoMin: RANKS[1],
  rangoMax: RANKS[4],
  maxPlayers: 10,
  matchmakingStrategy: 'MMR',
};

export default function CreateScrimPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState<CreateScrimFormValues>(DEFAULT_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const hostName = user?.username ?? user?.email ?? 'demo_user';

    try {
      await scrimService.createScrim(form, hostName);
      setSuccess('¡Scrim creado con éxito!');
      setTimeout(() => navigate(ROUTES.DASHBOARD), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear scrim');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Crear scrim
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        El backend usa ScrimBuilder para armar el lobby y Strategy para el matchmaking.
      </Typography>

      <Alert severity="info" sx={{ mb: 2 }}>
        Estrategia seleccionada:{' '}
        {MATCHMAKING_STRATEGIES.find((s) => s.value === form.matchmakingStrategy)?.label}
      </Alert>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <ErrorMessage message={error} />

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <FormControl fullWidth>
            <InputLabel>Juego</InputLabel>
            <Select
              label="Juego"
              value={form.juego}
              onChange={(e) => setForm({ ...form, juego: e.target.value })}
            >
              {GAMES.map((g) => (
                <MenuItem key={g} value={g}>{g}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Región</InputLabel>
            <Select
              label="Región"
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })}
            >
              {REGIONS.map((r) => (
                <MenuItem key={r} value={r}>{r}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <Stack direction="row" spacing={2}>
            <FormControl fullWidth>
              <InputLabel>Rango mínimo</InputLabel>
              <Select
                label="Rango mínimo"
                value={form.rangoMin}
                onChange={(e) => setForm({ ...form, rangoMin: e.target.value })}
              >
                {RANKS.map((r) => (
                  <MenuItem key={r} value={r}>{r}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Rango máximo</InputLabel>
              <Select
                label="Rango máximo"
                value={form.rangoMax}
                onChange={(e) => setForm({ ...form, rangoMax: e.target.value })}
              >
                {RANKS.map((r) => (
                  <MenuItem key={r} value={r}>{r}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <TextField
            label="Cantidad máxima de jugadores"
            type="number"
            value={form.maxPlayers}
            onChange={(e) =>
              setForm({ ...form, maxPlayers: Number(e.target.value) })
            }
            inputProps={{ min: 2, max: 10, step: 2 }}
            fullWidth
            helperText="Debe ser par (5v5 = 10 jugadores)"
          />

          <FormControl fullWidth>
            <InputLabel>Estrategia de matchmaking</InputLabel>
            <Select
              label="Estrategia de matchmaking"
              value={form.matchmakingStrategy}
              onChange={(e) =>
                setForm({
                  ...form,
                  matchmakingStrategy: e.target.value as MatchmakingStrategy,
                })
              }
            >
              {MATCHMAKING_STRATEGIES.map((s) => (
                <MenuItem key={s.value} value={s.value}>
                  {s.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
            {loading ? 'Creando...' : 'Crear scrim'}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
