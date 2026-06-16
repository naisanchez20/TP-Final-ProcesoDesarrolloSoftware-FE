import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { isMockMode } from '../../config/axiosConfig';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  const { user, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', pb: isMobile ? 8 : 0 }}>
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <SportsLogo />
          <Box sx={{ flexGrow: 1, ml: 1 }}>
            <Typography variant="h6" noWrap>
              eScrims
            </Typography>
            {user && (
              <Typography variant="caption" color="text.secondary" display="block">
                {user.username ?? user.email}
              </Typography>
            )}
          </Box>
          {isMockMode() && (
            <Typography variant="caption" sx={{ mr: 1, color: 'secondary.main' }}>
              MOCK
            </Typography>
          )}
          <IconButton color="inherit" onClick={logout} aria-label="cerrar sesión" size="small">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ flex: 1, py: 2, px: { xs: 2, sm: 3 } }}>
        <Outlet />
      </Container>

      {isMobile && <BottomNav />}
    </Box>
  );
}

function SportsLogo() {
  return (
    <Box
      sx={{
        width: 36,
        height: 36,
        borderRadius: 2,
        background: 'linear-gradient(135deg, #7c4dff, #00e5ff)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 14,
      }}
    >
      eS
    </Box>
  );
}
