// Kick.CX es un tercero independiente, no un servicio oficial de Kick.
// El proveedor gestiona su OAuth y sus mensajes dentro del iframe.
// No usar readonly=true: impediría el inicio de sesión para participar.
export function getKickChatUrl(channel: string | null): string | null {
  if (!channel || !/^[a-zA-Z0-9_-]{1,50}$/.test(channel)) return null;
  return `https://chat.kick.cx/embed/${encodeURIComponent(channel)}`;
}
