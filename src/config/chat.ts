// Kick.CX es un tercero independiente, no un servicio oficial de Kick.
// Solo se genera URL cuando hay un canal público confirmado en site.ts.
export function getKickChatUrl(channel: string | null): string | null {
  if (!channel || !/^[a-zA-Z0-9_-]{1,50}$/.test(channel)) return null;
  return `https://chat.kick.cx/embed/${encodeURIComponent(channel)}?readonly=true`;
}
