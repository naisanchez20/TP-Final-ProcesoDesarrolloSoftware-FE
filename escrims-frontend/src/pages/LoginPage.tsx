import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorMessage } from '../components/common/Feedback';
import { isMockMode } from '../config/axiosConfig';
import { ROUTES } from '../constants/appConstants';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ identifier: email, password });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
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
      sx={{
        background: 'radial-gradient(circle at top, #1a1033 0%, #0a0e17 60%)',
      }}
    >
      <Paper sx={{ p: 4, width: '100%', maxWidth: 400 }}>
        <Typography variant="h4" gutterBottom align="center">
          eScrims
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" mb={3}>
          Iniciá sesión para organizar scrims
        </Typography>

        {isMockMode() && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Modo mock activo. Usá cualquier email y password (3+ caracteres).
          </Alert>
        )}

        <ErrorMessage message={error} />

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              autoComplete="email"
            />
            <TextField
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              autoComplete="current-password"
            />
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" align="center" mt={3}>
          ¿No tenés cuenta?{' '}
          <Link component={RouterLink} to={ROUTES.REGISTER}>
            Registrate
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
