import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import PeopleIcon from '@mui/icons-material/People';
import PlaceIcon from '@mui/icons-material/Place';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { Lobby } from '../../models';
import { StatusBadge } from './StatusBadge';

interface ScrimCardProps {
  scrim: Lobby;
}

export function ScrimCard({ scrim }: ScrimCardProps) {
  const navigate = useNavigate();
  const playerCount = scrim.players?.length ?? 0;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <SportsEsportsIcon color="primary" fontSize="small" />
            <Typography variant="h6" component="h2">
              {scrim.gameMode}
            </Typography>
          </Stack>
          <StatusBadge status={scrim.status} />
        </Stack>

        <Stack spacing={0.5} mt={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <PlaceIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {scrim.region} · {scrim.minRank} – {scrim.maxRank}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <PeopleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {playerCount}/{scrim.maxPlayers} jugadores
            </Typography>
          </Stack>
        </Stack>

        {scrim.host && (
          <Box mt={1}>
            <Typography variant="caption" color="text.secondary">
              Host: {scrim.host.username}
            </Typography>
          </Box>
        )}
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          variant="contained"
          size="small"
          fullWidth
          onClick={() => navigate(`/scrims/${scrim.id}`)}
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}
