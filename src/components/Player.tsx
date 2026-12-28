import { useEffect, useRef, useState } from "react";
import type { DemoState } from "../config/site";
import { siteConfig } from "../config/site";
import { Icon } from "./Brand";
export function Player({
  state,
  chatVisible,
  onChatToggle,
}: {
  state: DemoState;
  chatVisible: boolean;
  onChatToggle: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null),
    frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false),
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
      } else v.pause();
    } catch {
      setError("No se pudo reproducir el video.");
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
        else setNotice("Pantalla completa no disponible en este navegador.");
      }
    } catch {
      setNotice("No se pudo abrir pantalla completa.");
    }
  }
  function retry() {
    setError("");
    setLoading(false);
    video.current?.load();
  }
  const clock = (n: number) =>
    Number.isFinite(n)
      ? `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`
      : "0:00";
  return (
    <section className="player-card" aria-label="Reproductor de video">
      <div ref={frame} className="player-frame">
        {!offline && (
          <video
            ref={video}
            src={siteConfig.media.src}
            poster={siteConfig.media.poster}
            preload="metadata"
            playsInline
            loop
            muted={muted}
            aria-label={siteConfig.media.label}
            onPlay={() => {
              setPlaying(true);
              setLoading(false);
            }}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              setError("No se pudo cargar el video.");
            }}
          />
        )}
        {!offline && <span className="demo-label">Video de prueba</span>}
        {offline ? (
          <div className="player-message offline-message">
            <Icon name="moon" size={28} />
            <h1>Fuera de directo</h1>
          </div>
        ) : failed ? (
          <div className="player-message" role="alert">
            <p>{state === "error" ? "Error de prueba." : error}</p>
            {state !== "error" && (
              <button className="retry-button" onClick={retry}>
                Volver a cargar
              </button>
            )}
          </div>
        ) : busy ? (
          <div className="player-message" role="status">
            <span className="loader" />
            <p>Cargando video…</p>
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
                {clock(time)} / {clock(duration)}
              </span>
              <span className="control-spacer" />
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
      <p className="sr-only" role="status">
        {notice}
      </p>
    </section>
  );
}
