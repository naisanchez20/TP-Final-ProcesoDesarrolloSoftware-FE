import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage, LoadingState } from '../components/common/Feedback';
import { StatusBadge } from '../components/common/StatusBadge';
import type { Lobby } from '../models';
import { scrimService } from '../services/scrimService';

export default function ScrimDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [scrim, setScrim] = useState<Lobby | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const username = user?.username ?? user?.email ?? 'demo_user';

  const loadScrim = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const data = await scrimService.getScrimById(id);
      setScrim(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar scrim');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadScrim();
  }, [loadScrim]);

  const runAction = async (action: () => Promise<{ message: string }>) => {
    setActionLoading(true);
    setFeedback('');
    setError('');
    try {
      const result = await action();
      setFeedback(result.message);
      await loadScrim();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en la acción');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <LoadingState message="Cargando detalle..." />;
  if (!scrim) return <ErrorMessage message={error || 'Scrim no encontrado'} />;

  const confirmed = scrim.confirmedPlayerUsernames ?? [];

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">{scrim.gameMode}</Typography>
        <StatusBadge status={scrim.status} />
      </Stack>

      <Typography variant="body2" color="text.secondary" mb={2}>
        Región: {scrim.region} · Rango: {scrim.minRank} – {scrim.maxRank}
      </Typography>

      {scrim.map && (
        <Typography variant="body2" color="text.secondary" mb={1}>
          Mapa: {scrim.map}
        </Typography>
      )}

      <Stack direction="row" spacing={1} mb={2}>
        <Chip label={`${scrim.players?.length ?? 0}/${scrim.maxPlayers} jugadores`} size="small" />
        <Chip label={`${confirmed.length} confirmados`} size="small" color="primary" variant="outlined" />
      </Stack>

      {feedback && <Alert severity="success" sx={{ mb: 2 }}>{feedback}</Alert>}
      <ErrorMessage message={error} />

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" gutterBottom>
        Jugadores
      </Typography>
      <List dense>
        {(scrim.players ?? []).map((p) => (
          <ListItem key={p.id ?? p.username}>
            <ListItemText
              primary={p.username}
              secondary={
                confirmed.includes(p.username)
                  ? '✓ Confirmado'
                  : p.visibleRank ?? 'Sin confirmar'
              }
            />
          </ListItem>
        ))}
        {(scrim.players ?? []).length === 0 && (
          <Typography variant="body2" color="text.secondary">
            Sin jugadores aún
          </Typography>
        )}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Acciones según ciclo de vida (State pattern) */}
      <Typography variant="subtitle2" color="text.secondary" mb={1}>
        Acciones del scrim
      </Typography>
      <Stack spacing={1}>
        <Button
          variant="outlined"
          disabled={actionLoading}
          onClick={() =>
            runAction(() =>
              scrimService.applyToScrim(id!, { username, desiredRole: 'Flex' }),
            )
          }
        >
          Postularme
        </Button>
        <Button
          variant="outlined"
          disabled={actionLoading}
          onClick={() =>
            runAction(() =>
              scrimService.confirmParticipation(id!, { username }),
            )
          }
        >
          Confirmar participación
        </Button>
        <Button
          variant="contained"
          color="success"
          disabled={actionLoading}
          onClick={() => runAction(() => scrimService.startScrim(id!))}
        >
          Iniciar
        </Button>
        <Button
          variant="contained"
          disabled={actionLoading}
          onClick={() => runAction(() => scrimService.finishScrim(id!))}
        >
          Finalizar
        </Button>
        <Button
          variant="outlined"
          color="error"
          disabled={actionLoading}
          onClick={() => runAction(() => scrimService.cancelScrim(id!))}
        >
          Cancelar
        </Button>
      </Stack>
    </Box>
  );
}
