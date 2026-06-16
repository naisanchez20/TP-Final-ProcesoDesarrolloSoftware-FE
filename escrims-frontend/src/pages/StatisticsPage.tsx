import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { ErrorMessage, LoadingState } from '../components/common/Feedback';
import type { ScrimStatistics } from '../models';
import { statisticsService } from '../services/statisticsService';

export default function StatisticsPage() {
  const [stats, setStats] = useState<ScrimStatistics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    statisticsService
      .getStatistics()
      .then(setStats)
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Error al cargar estadísticas'),
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState message="Cargando estadísticas..." />;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Estadísticas post-partida
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Resultados de scrims finalizados
      </Typography>

      <ErrorMessage message={error} />

      {stats.map((stat) => (
        <Card key={stat.id} sx={{ mb: 2 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Scrim #{stat.scrimId}</Typography>
              <Chip
                icon={<EmojiEventsIcon />}
                label={`Ganador: Equipo ${stat.winningTeam}`}
                color="success"
                variant="outlined"
              />
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TeamList title="Equipo Rojo" players={stat.redTeam} color="#ff5252" />
              </Grid>
              <Grid item xs={6}>
                <TeamList title="Equipo Azul" players={stat.blueTeam} color="#448aff" />
              </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" spacing={2} flexWrap="wrap">
              {stat.durationMinutes && (
                <Chip label={`Duración: ${stat.durationMinutes} min`} size="small" />
              )}
              {stat.mvp && (
                <Chip label={`MVP: ${stat.mvp}`} size="small" color="primary" />
              )}
              <Chip label={stat.status} size="small" variant="outlined" />
            </Stack>
          </CardContent>
        </Card>
      ))}

      {stats.length === 0 && !error && (
        <Typography color="text.secondary" align="center" py={4}>
          No hay estadísticas disponibles. El backend aún no expone un listado de estadísticas.
        </Typography>
      )}
    </Box>
  );
}

function TeamList({
  title,
  players,
  color,
}: {
  title: string;
  players: { username: string; visibleRank?: string }[];
  color: string;
}) {
  return (
    <Box>
      <Typography variant="subtitle2" sx={{ color, mb: 1 }}>
        {title}
      </Typography>
      <List dense disablePadding>
        {players.map((p) => (
          <ListItem key={p.username} disablePadding>
            <ListItemText
              primary={p.username}
              secondary={p.visibleRank}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
