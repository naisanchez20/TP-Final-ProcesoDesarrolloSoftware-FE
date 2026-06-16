import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  Link,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/common/Feedback';
import { GAMES, RANKS, REGIONS, ROUTES } from '../constants/appConstants';
import { isMockMode } from '../config/axiosConfig';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    favoriteGame: GAMES[0],
    region: REGIONS[0],
    rank: RANKS[2],
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await register({
        playerName: form.username,
        email: form.email,
        password: form.password,
        preferredRole: form.favoriteGame,
        region: form.region,
        platform: form.rank,
        availability: 'Flexible',
      });
      setSuccess('¡Registro exitoso! Email verificado. Ya podés iniciar sesión.');
      setTimeout(() => navigate(ROUTES.LOGIN), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={2}
      py={4}
      sx={{
        background: 'radial-gradient(circle at top, #1a1033 0%, #0a0e17 60%)',
      }}
    >
      <Paper sx={{ p: 4, width: '100%', maxWidth: 440 }}>
        <Typography variant="h5" gutterBottom>
          Crear cuenta
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Unite a la comunidad de scrims amistosos
        </Typography>

        {isMockMode() && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Modo mock: el registro no persiste en backend.
          </Alert>
        )}

        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <ErrorMessage message={error} />

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Contraseña"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Juego favorito</InputLabel>
              <Select
                label="Juego favorito"
                value={form.favoriteGame}
                onChange={(e) => setForm({ ...form, favoriteGame: e.target.value })}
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
            <FormControl fullWidth>
              <InputLabel>Rango</InputLabel>
              <Select
                label="Rango"
                value={form.rank}
                onChange={(e) => setForm({ ...form, rank: e.target.value })}
              >
                {RANKS.map((r) => (
                  <MenuItem key={r} value={r}>{r}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
              {loading ? 'Registrando...' : 'Registrarse'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" align="center" mt={3}>
          ¿Ya tenés cuenta?{' '}
          <Link component={RouterLink} to={ROUTES.LOGIN}>
            Iniciar sesión
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
