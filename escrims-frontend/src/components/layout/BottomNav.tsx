import DashboardIcon from '@mui/icons-material/Dashboard';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ListAltIcon from '@mui/icons-material/ListAlt';
import BarChartIcon from '@mui/icons-material/BarChart';
import ReportIcon from '@mui/icons-material/Report';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/appConstants';

const NAV_ITEMS = [
  { label: 'Inicio', icon: <DashboardIcon />, path: ROUTES.DASHBOARD },
  { label: 'Crear', icon: <AddCircleOutlineIcon />, path: ROUTES.CREATE_SCRIM },
  { label: 'Mis', icon: <ListAltIcon />, path: ROUTES.MY_SCRIMS },
  { label: 'Stats', icon: <BarChartIcon />, path: ROUTES.STATISTICS },
  { label: 'Reportes', icon: <ReportIcon />, path: ROUTES.REPORTS },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentIndex = NAV_ITEMS.findIndex((item) =>
    location.pathname.startsWith(item.path),
  );

  return (
    <Paper
      sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1100 }}
      elevation={8}
    >
      <BottomNavigation
        showLabels
        value={currentIndex >= 0 ? currentIndex : 0}
        onChange={(_, newValue) => navigate(NAV_ITEMS[newValue].path)}
      >
        {NAV_ITEMS.map((item) => (
          <BottomNavigationAction
            key={item.path}
            label={item.label}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
