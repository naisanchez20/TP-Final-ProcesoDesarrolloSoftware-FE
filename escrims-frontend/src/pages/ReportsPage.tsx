import { useEffect, useState } from 'react';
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
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/common/Feedback';
import { REPORT_REASONS } from '../constants/appConstants';
import { reportService } from '../services/reportService';
import { scrimService } from '../services/scrimService';
import type { Lobby } from '../models';

export default function ReportsPage() {
  const { user } = useAuth();
  const [scrims, setScrims] = useState<Lobby[]>([]);
  const [form, setForm] = useState({
    scrimId: '',
    reportedPlayer: '',
    reason: REPORT_REASONS[0],
    description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    scrimService
      .getScrims()
      .then((data) => {
        setScrims(data);
        if (data.length > 0) {
          setForm((current) => ({ ...current, scrimId: current.scrimId || data[0].id }));
        }
      })
      .catch(() => {
        /* el formulario sigue permitiendo ingresar el ID manualmente */
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await reportService.createReport(form.scrimId, {
        reportingPlayerUsername: user?.username ?? 'demo_user',
        reportedPlayerUsername: form.reportedPlayer,
        reason: form.reason,
        description: form.description,
      });
      setSuccess('Reporte enviado. Será procesado por la cadena de moderación.');
      setForm({ ...form, reportedPlayer: '', description: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al enviar reporte');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Reportar jugador
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        El backend procesa reportes con Chain of Responsibility (AutoResolver → Bot → Moderador).
      </Typography>

      <Alert severity="info" sx={{ mb: 2 }}>
        Los reportes pasan por nodos automáticos antes de llegar a un moderador humano.
      </Alert>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <ErrorMessage message={error} />

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {scrims.length > 0 ? (
            <FormControl fullWidth>
              <InputLabel>Scrim</InputLabel>
              <Select
                label="Scrim"
                value={form.scrimId}
                onChange={(e) => setForm({ ...form, scrimId: e.target.value })}
              >
                {scrims.map((scrim) => (
                  <MenuItem key={scrim.id} value={scrim.id}>
                    {scrim.gameMode} · {scrim.region} · {scrim.status}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <TextField
              label="ID del scrim"
              value={form.scrimId}
              onChange={(e) => setForm({ ...form, scrimId: e.target.value })}
              required
              fullWidth
              helperText="UUID del lobby donde ocurrió el incidente"
            />
          )}
          <TextField
            label="Jugador reportado (username)"
            value={form.reportedPlayer}
            onChange={(e) => setForm({ ...form, reportedPlayer: e.target.value })}
            required
            fullWidth
          />
          <FormControl fullWidth>
            <InputLabel>Motivo</InputLabel>
            <Select
              label="Motivo"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
            >
              {REPORT_REASONS.map((r) => (
                <MenuItem key={r} value={r}>{r}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            multiline
            rows={4}
            fullWidth
            placeholder="Detallá qué ocurrió durante la partida..."
          />
          <Button type="submit" variant="contained" disabled={loading} fullWidth>
            {loading ? 'Enviando...' : 'Enviar reporte'}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
