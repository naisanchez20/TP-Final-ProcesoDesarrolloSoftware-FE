import { useCallback, useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { ScrimCard } from '../components/common/ScrimCard';
import { ErrorMessage, LoadingState } from '../components/common/Feedback';
import type { Lobby } from '../models';
import { scrimService } from '../services/scrimService';

export default function MyScrimsPage() {
  const { user } = useAuth();
  const [scrims, setScrims] = useState<Lobby[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const username = user?.username ?? user?.email ?? 'demo_user';
      const data = await scrimService.getMyScrims(username);
      setScrims(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Mis scrims
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Partidas donde sos host o participante
      </Typography>

      <ErrorMessage message={error} />

      {loading ? (
        <LoadingState />
      ) : scrims.length === 0 ? (
        <Typography color="text.secondary" align="center" py={4}>
          Todavía no participás en ningún scrim.
        </Typography>
      ) : (
        scrims.map((s) => <ScrimCard key={s.id} scrim={s} />)
      )}
    </Box>
  );
}
