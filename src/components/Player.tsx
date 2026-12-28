import { useEffect, useRef, useState } from "react";
import type { DemoState } from "../config/site";
import { siteConfig } from "../config/site";
import { Icon, Logo } from "./Brand";
export function Player({
  state,
  chatVisible,
  onChatToggle,
  cinema,
  onCinemaToggle,
}: {
  state: DemoState;
  chatVisible: boolean;
  onChatToggle: () => void;
  cinema: boolean;
  onCinemaToggle: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null),
    frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false),
    [started, setStarted] = useState(false),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(""),
    [muted, setMuted] = useState(false),
    [volume, setVolume] = useState(0.7),
    [time, setTime] = useState(0),
    [duration, setDuration] = useState(0),
    [fullscreen, setFullscreen] = useState(false),
    [notice, setNotice] = useState("");
  const offline = state === "offline",
    busy = state === "loading" || loading,
    failed = state === "error" || !!error;
  useEffect(() => {
    setPlaying(false);
    setStarted(false);
    setTime(0);
    setError("");
    setLoading(false);
    setNotice("");
    video.current?.pause();
  }, [state]);
  useEffect(() => {
    if (video.current) video.current.volume = volume;
  }, [volume, state]);
  useEffect(() => {
    const update = () =>
      setFullscreen(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  async function togglePlay() {
    const v = video.current;
    if (!v || offline || busy || failed) return;
    try {
      if (v.paused) {
        setLoading(true);
        await v.play();
        setStarted(true);
      } else v.pause();
    } catch {
      setError("El video no pudo comenzar. Probá de nuevo.");
    } finally {
      setLoading(false);
    }
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (frame.current?.requestFullscreen)
        await frame.current.requestFullscreen();
      else {
        const v = video.current as
          (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
        if (v?.webkitEnterFullscreen) v.webkitEnterFullscreen();
        else
          setNotice(
            "Pantalla completa no disponible en este navegador. Podés usar el modo cine.",
          );
      }
    } catch {
      setNotice("No se pudo abrir pantalla completa. Podés usar el modo cine.");
    }
  }
  function retry() {
    setError("");
    setLoading(false);
    setStarted(false);
    video.current?.load();
  }
  const clock = (n: number) =>
    `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
  return (
    <section className="player-card" aria-label="Reproductor de demostración">
      <div
        ref={frame}
        className={"player-frame " + (started && !offline ? "has-started" : "")}
      >
        <img
          className="player-art"
          src={siteConfig.media.poster}
          alt="Ilustración original: cerezos en flor y un torii junto al lago bajo una luna violeta"
          width="1600"
          height="900"
          fetchPriority="high"
        />
        {!offline && (
          <video
            ref={video}
            src={siteConfig.media.src}
            preload="metadata"
            playsInline
            loop
            muted={muted}
            aria-label={siteConfig.media.label}
            onPlay={() => {
              setPlaying(true);
              setStarted(true);
              setLoading(false);
            }}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              setError("No pudimos cargar el clip de prueba.");
            }}
          />
        )}
        <div className="screen-top">
          <span className={"screen-label " + (offline ? "offline" : "")}>
            <span className="status-dot" />
            {offline ? "FUERA DE DIRECTO" : "VISTA PREVIA · DEMO"}
          </span>
          <span className="screen-watermark">MW / SAKURA NIGHTS</span>
        </div>
        {offline ? (
          <div className="screen-center offline-center">
            <Logo large />
            <span className="screen-kicker">LA SALA DESCANSA UN RATITO</span>
            <h2>
              Nos vemos pronto,
              <br />
              <em>Chiquillxs.</em>
            </h2>
            <p>Guardamos tu lugar bajo los cerezos.</p>
          </div>
        ) : failed ? (
          <div className="screen-center screen-message" role="alert">
            <Icon name="moon" size={34} />
            <h2>Una pequeña pausa</h2>
            <p>
              {state === "error"
                ? "Error simulado para revisar la interfaz."
                : error}
            </p>
            {state === "error" ? (
              <span className="demo-note">
                Seleccioná «Online · demo» para volver.
              </span>
            ) : (
              <button className="primary" onClick={retry}>
                Volver a cargar
              </button>
            )}
          </div>
        ) : busy ? (
          <div className="screen-center screen-message" role="status">
            <span className="loader" />
            <h2>Preparando la sala</h2>
            <p>
              {state === "loading"
                ? "Estado de carga simulado."
                : "Cargando el clip de prueba…"}
            </p>
          </div>
        ) : !started ? (
          <div className="screen-center welcome-center">
            <span className="screen-kicker">
              ESTE ES NUESTRO PEQUEÑO UNIVERSO
            </span>
            <h2>
              Buenas historias.
              <br />
              <em>Mejor compañía.</em>
            </h2>
            <button className="hero-play" onClick={togglePlay}>
              <span className="play-disc">
                <Icon name="play" size={23} />
              </span>
              <span>
                Entrar a la sala<small>Reproducir demo original</small>
              </span>
            </button>
          </div>
        ) : null}
        {!offline && (
          <div className="player-controls">
            <label className="seek-control">
              <span className="sr-only">Posición del video</span>
              <input
                aria-label="Posición del video"
                type="range"
                min="0"
                max={duration || 1}
                step="0.1"
                value={time}
                disabled={failed || busy || !duration}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setTime(n);
                  if (video.current) video.current.currentTime = n;
                }}
              />
            </label>
            <div className="control-row">
              <button
                className="icon-button"
                aria-label={playing ? "Pausar" : "Reproducir"}
                disabled={failed || busy}
                onClick={togglePlay}
              >
                <Icon name={playing ? "pause" : "play"} />
              </button>
              <button
                className="icon-button"
                aria-label={muted ? "Activar sonido" : "Silenciar"}
                onClick={() => setMuted(!muted)}
              >
                <Icon name={muted || volume === 0 ? "muted" : "volume"} />
              </button>
              <label className="volume-control">
                <span className="sr-only">Volumen</span>
                <input
                  aria-label="Volumen"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setVolume(n);
                    if (video.current) video.current.volume = n;
                    setMuted(n === 0);
                  }}
                />
              </label>
              <span className="timecode">
                {clock(time)} <span>/ {clock(duration)}</span>
              </span>
              <span className="control-spacer" />
              <span className="quality-badge">DEMO · SIN AUDIO</span>
              <button
                className="icon-button"
                aria-label={chatVisible ? "Ocultar chat" : "Mostrar chat"}
                aria-pressed={chatVisible}
                onClick={onChatToggle}
              >
                <Icon name="chat" />
              </button>
              <button
                className="icon-button"
                aria-label={
                  cinema ? "Salir del modo cine" : "Activar modo cine"
                }
                aria-pressed={cinema}
                onClick={onCinemaToggle}
              >
                <Icon name="cinema" />
              </button>
              <button
                className="icon-button"
                aria-label={
                  fullscreen
                    ? "Salir de pantalla completa"
                    : "Pantalla completa"
                }
                onClick={toggleFullscreen}
              >
                <Icon name="fullscreen" />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="player-caption">
        <span>
          <span className="tiny-flower">✧</span>{" "}
          {offline
            ? "Hasta nuestro próximo encuentro"
            : "Sakura nocturna — material original de prueba"}
        </span>
        <span>{offline ? "Estado simulado" : "Sin transmisión real"}</span>
      </div>
      <p className="sr-only" role="status">
        {notice}
      </p>
    </section>
  );
}
