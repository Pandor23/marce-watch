export function Sakura({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((r) => (
        <g key={r} transform={`rotate(${r} 50 50)`}>
          <path d="M50 50C24 34 26 12 42 9Q48 8 50 20Q52 8 58 9C74 12 76 34 50 50Z" />
          <path d="M50 50V35" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}
export function Logo() {
  return (
    <span className="logo">
      <Sakura className="logo-flower" />
      <span className="wordmark">MARCE WATCH</span>
    </span>
  );
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  if (name === "patreon")
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#fa6295" />
        <rect x="10" y="10" width="5" height="28" rx="1" fill="#fff3fa" />
        <circle cx="28" cy="22" r="10" fill="#fff3fa" />
      </svg>
    );
  const paths: Record<string, string> = {
    external: "M14 3h7v7M21 3l-10 10M10 5H4v16h16v-6",
    play: "m9 5 11 7-11 7Z",
    pause: "M8 5v14M16 5v14",
    volume: "m11 5-6 4H2v6h3l6 4ZM15 8c2 2 2 6 0 8M18 5c4 4 4 10 0 14",
    muted: "m11 5-6 4H2v6h3l6 4ZM16 9l6 6M22 9l-6 6",
    fullscreen: "M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5",
    cinema: "M3 5h18v14H3ZM3 9h18M3 15h18",
    chat: "M4 4h16v12H9l-5 4ZM8 8h8M8 12h5",
    close: "m6 6 12 12M18 6 6 18",
    spark: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z",
    send: "m3 3 19 9-19 9 3-9Zm3 9h16",
    heart: "M12 20S2 14 2 8c0-5 7-6 10-1 3-5 10-4 10 1 0 6-10 12-10 12Z",
    moon: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
    link: "M10 14l4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4m12 0 2-2a4 4 0 0 1 6 6l-4 4",
    kick: "M4 3h5v6h3V6h3V3h5v6h-3v3h-3v3h3v3h3v3h-5v-3h-3v-3H9v6H4Z",
    patreon: "M5 21V3h4v18ZM15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z",
    discord: "M6 5l4-1 1 2h2l1-2 4 1 3 12-5 3-2-3h-4l-2 3-5-3ZM8 11v2m8-2v2",
    social:
      "M16 5a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM2 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM16 19a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM8 11l8-5M8 13l8 5",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "kick" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.spark} />
    </svg>
  );
}
