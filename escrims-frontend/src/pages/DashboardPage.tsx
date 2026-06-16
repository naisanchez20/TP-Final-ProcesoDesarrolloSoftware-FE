import { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { ScrimCard } from '../components/common/ScrimCard';
import { ErrorMessage, LoadingState } from '../components/common/Feedback';
import { GAMES, REGIONS, ROUTES } from '../constants/appConstants';
import type { Lobby } from '../models';
import { scrimService } from '../services/scrimService';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [scrims, setScrims] = useState<Lobby[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [gameFilter, setGameFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');

  const loadScrims = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await scrimService.getScrims({
        juego: gameFilter || undefined,
        region: regionFilter || undefined,
      });
      setScrims(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar scrims');
    } finally {
      setLoading(false);
    }
  }, [gameFilter, regionFilter]);

  useEffect(() => {
    loadScrims();
  }, [loadScrims]);

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h5">Scrims disponibles</Typography>
          <Typography variant="body2" color="text.secondary">
            Encontrá tu próxima partida amistosa
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate(ROUTES.CREATE_SCRIM)}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          Crear
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={3}>
        <FormControl fullWidth size="small">
          <InputLabel>Juego</InputLabel>
          <Select
            label="Juego"
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value)}
          >
            <MenuItem value="">Todos</MenuItem>
            {GAMES.map((g) => (
              <MenuItem key={g} value={g}>{g}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Región</InputLabel>
          <Select
            label="Región"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
          >
            <MenuItem value="">Todas</MenuItem>
            {REGIONS.map((r) => (
              <MenuItem key={r} value={r}>{r}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <ErrorMessage message={error} />

      {loading ? (
        <LoadingState message="Buscando scrims..." />
      ) : scrims.length === 0 ? (
        <Typography color="text.secondary" align="center" py={4}>
          No hay scrims disponibles con esos filtros.
        </Typography>
      ) : (
        scrims.map((scrim) => <ScrimCard key={scrim.id} scrim={scrim} />)
      )}
    </Box>
  );
}
