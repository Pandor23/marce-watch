export type DemoState = "online" | "offline" | "loading" | "error";
export type CommunityLink = {
  id: string;
  name: string;
  url: string | null;
  icon: "kick" | "social";
};
export const siteConfig = {
  name: "MARCE WATCH",
  slogan: "Un lugar para los Chiquillxs.",
  version: "Alpha 0.4",
  media: {
    kind: "file" as const,
    src: import.meta.env.BASE_URL + "media/sakura-demo.webm",
    poster: import.meta.env.BASE_URL + "art/sakura-night.svg",
    label: "Sakura nocturna — clip original de prueba, sin audio",
  },
  // Solo URLs públicas confirmadas. Sin claves de emisión, credenciales o tokens.
  links: [
    {
      id: "kick",
      name: "SUSCRÍBETE EN KICK",
      url: "https://kick.com/marceocamppo",
      icon: "kick",
    },
    {
      id: "social",
      name: "MIS REDES",
      url: "https://linktr.ee/marceocamppo",
      icon: "social",
    },
  ] satisfies CommunityLink[],
  // Iframe público de Kick.CX; la autenticación pertenece al proveedor.
  chat: { channel: "marceocamppo" as string | null },
};
// Punto de extensión: HLS con adaptador o reproductor externo autorizado.
export type MediaSource =
  | { kind: "file"; src: string }
  | { kind: "hls"; src: string }
  | { kind: "external"; embedUrl: string };
