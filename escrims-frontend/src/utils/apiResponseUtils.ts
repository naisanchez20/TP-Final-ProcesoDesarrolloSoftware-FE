export interface ActionMessage {
  message: string;
}

export function toActionMessage(data: unknown, fallback: string): ActionMessage {
  if (!data || typeof data !== 'object') {
    return { message: fallback };
  }

  const record = data as Record<string, unknown>;
  const message =
    (typeof record.message === 'string' && record.message) ||
    (typeof record.mensaje === 'string' && record.mensaje) ||
    (typeof record.detail === 'string' && record.detail) ||
    fallback;

  return { message };
}
