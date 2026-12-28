export type DemoState = "online" | "offline" | "loading" | "error";
export type CommunityLink = {
  id: string;
  name: string;
  url: string | null;
  icon: "kick" | "patreon";
};
export const siteConfig = {
  name: "MARCE WATCH",
  slogan: "Un lugar para los Chiquillxs.",
  version: "Alpha 0.2",
  party: { title: "Una noche bajo los cerezos" },
  media: {
    kind: "file" as const,
    src: import.meta.env.BASE_URL + "media/sakura-demo.webm",
    poster: import.meta.env.BASE_URL + "art/sakura-night.svg",
    label: "Sakura nocturna — clip original de prueba, sin audio",
  },
  // Solo URLs públicas confirmadas. Sin claves de emisión, credenciales o tokens.
  links: [
    { id: "kick", name: "Suscribirme en Kick", url: null, icon: "kick" },
    { id: "patreon", name: "Patreon", url: null, icon: "patreon" },
  ] satisfies CommunityLink[],
  // Embed público opcional. null conserva la demo hasta confirmar canal/proveedor.
  chat: { channel: null as string | null },
};
// Punto de extensión: HLS con adaptador o reproductor externo autorizado.
export type MediaSource =
  | { kind: "file"; src: string }
  | { kind: "hls"; src: string }
  | { kind: "external"; embedUrl: string };
