import { Chip } from '@mui/material';

const STATUS_CONFIG: Record<string, { label: string; color: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' }> = {
  CREATED: { label: 'Creado', color: 'default' },
  SEARCHING: { label: 'Buscando', color: 'info' },
  CONFIRMED: { label: 'Confirmado', color: 'primary' },
  PLAYING: { label: 'En juego', color: 'success' },
  FINISHED: { label: 'Finalizado', color: 'secondary' },
  CANCELED: { label: 'Cancelado', color: 'error' },
  BUSCANDO: { label: 'Buscando', color: 'info' },
  LOBBYARMADO: { label: 'Lobby armado', color: 'default' },
  CONFIRMADO: { label: 'Confirmado', color: 'primary' },
  ENJUEGO: { label: 'En juego', color: 'success' },
  FINALIZADO: { label: 'Finalizado', color: 'secondary' },
  CANCELADO: { label: 'Cancelado', color: 'error' },
};

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, '');

  const config = STATUS_CONFIG[normalized] ?? {
    label: status,
    color: 'default' as const,
  };

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      variant="outlined"
      sx={{ fontWeight: 600 }}
    />
  );
}
