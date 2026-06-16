import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7c4dff',
      light: '#b47cff',
      dark: '#3f1dcb',
    },
    secondary: {
      main: '#00e5ff',
    },
    success: {
      main: '#00e676',
    },
    background: {
      default: '#0a0e17',
      paper: '#141b2d',
    },
    text: {
      primary: '#e8eaf6',
      secondary: '#9aa5b8',
    },
    divider: 'rgba(124, 77, 255, 0.15)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(90deg, #141b2d 0%, #1a1033 100%)',
          borderBottom: '1px solid rgba(124, 77, 255, 0.2)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(145deg, #141b2d 0%, #10182a 100%)',
          border: '1px solid rgba(124, 77, 255, 0.12)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: 'linear-gradient(135deg, #7c4dff 0%, #536dfe 100%)',
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: '#141b2d',
          borderTop: '1px solid rgba(124, 77, 255, 0.2)',
        },
      },
    },
  },
});

export default theme;
