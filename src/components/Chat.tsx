import { useState } from "react";
import type { FormEvent } from "react";
import { Icon, Sakura } from "./Brand";
import { siteConfig } from "../config/site";
import { getKickChatUrl } from "../config/chat";
const seed = [
  {
    name: "Luna",
    color: "pink",
    text: "Llegué con un té y toda la buena vibra 🌸",
    time: "20:31",
  },
  {
    name: "Nico",
    color: "purple",
    text: "Este lugar se siente como un abrazo.",
    time: "20:31",
  },
  {
    name: "Sofi",
    color: "blue",
    text: "El equipo de las mantitas ya está listo ✨",
    time: "20:32",
  },
  {
    name: "Marce · demo",
    color: "pink",
    text: "Acomódense, Chiquillxs. Este es su lugar 💜",
    time: "20:32",
    host: true,
  },
  {
    name: "Aki",
    color: "purple",
    text: "Qué lindo encontrarnos acá otra vez.",
    time: "20:33",
  },
];
function DemoChat({ onHide }: { onHide: () => void }) {
  const [messages, setMessages] = useState(seed),
    [draft, setDraft] = useState("");
  function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) =>
      [
        ...m,
        {
          name: "Vos · local",
          color: "blue",
          text,
          time: new Date().toLocaleTimeString("es", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ].slice(-30),
    );
    setDraft("");
  }
  return (
    <aside className="chat-card" aria-labelledby="chat-title">
      <div className="chat-heading">
        <h2 id="chat-title">
          <Icon name="chat" size={18} /> La charla
        </h2>
        <button
          className="icon-button"
          aria-label="Ocultar chat lateral"
          onClick={onHide}
        >
          <Icon name="close" size={17} />
        </button>
      </div>
      <div className="chat-demo">
        <span>CHAT DE DEMOSTRACIÓN</span>
        <small>Sin conexión con Kick</small>
      </div>
      <div
        className="chat-messages"
        role="log"
        tabIndex={0}
        aria-label="Mensajes de demostración"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((m, i) => (
          <div
            className={
              "chat-message " + ("host" in m && m.host ? "host-message" : "")
            }
            key={i}
          >
            <div className={"avatar " + m.color}>{m.name.charAt(0)}</div>
            <div>
              <div className="message-meta">
                <b className={m.color}>{m.name}</b>
                {"host" in m && m.host && <Sakura className="host-flower" />}
                <time>{m.time}</time>
              </div>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
        <div className="chat-welcome">
          <Sakura />
          <p>
            Un rincón para compartir.
            <br />
            <span>Una comunidad para quedarse.</span>
          </p>
        </div>
      </div>
      <form onSubmit={send} className="chat-form">
        <label className="sr-only" htmlFor="chat-draft">
          Mensaje de prueba local
        </label>
        <div className="chat-input-wrap">
          <input
            id="chat-draft"
            placeholder="Dejá un mensajito…"
            value={draft}
            maxLength={300}
            autoComplete="off"
            onChange={(e) => setDraft(e.target.value)}
          />
          <button
            className="icon-button send-button"
            type="submit"
            aria-label="Enviar mensaje local"
            disabled={!draft.trim()}
          >
            <Icon name="send" size={19} />
          </button>
        </div>
        <p>
          <span className="chat-input-icon">✧</span> Solo en este navegador. No
          se envía a Kick.
        </p>
      </form>
    </aside>
  );
}

export function Chat({ onHide }: { onHide: () => void }) {
  const url = getKickChatUrl(siteConfig.chat.channel);
  if (!url) return <DemoChat onHide={onHide} />;
  return (
    <aside
      className="chat-card external-chat"
      aria-label="Chat público externo"
    >
      <div className="chat-heading">
        <h2>La charla · Kick</h2>
        <button
          className="icon-button"
          aria-label="Ocultar chat lateral"
          onClick={onHide}
        >
          <Icon name="close" />
        </button>
      </div>
      <p className="external-chat-note">
        Embed público de Kick.CX · proveedor independiente
      </p>
      <iframe
        src={url}
        title="Chat público de Kick mediante Kick.CX"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer"
        loading="lazy"
      />
    </aside>
  );
}
