import { useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "./Brand";
import { siteConfig } from "../config/site";
import { getKickChatUrl } from "../config/chat";
const seed = [
  { name: "Luna", text: "¡Hola, Chiquillxs!", color: "#d991ff" },
  { name: "Nico", text: "Video de prueba listo.", color: "#bf91f9" },
  { name: "Sofi", text: "Se ve muy bien ✨", color: "#ed84d0" },
  { name: "Aki", text: "Ya estoy por acá.", color: "#da88f8" },
  { name: "Mateo", text: "¡Buenas noches!", color: "#a5a2ff" },
  { name: "Yaka", text: "Todo listo para empezar.", color: "#76d9b0" },
  { name: "Aoi", text: "Qué linda la sala 💜", color: "#da88f8" },
  { name: "Ren", text: "Un saludo para todos.", color: "#ffb57d" },
  { name: "Luna", text: "Acá nos quedamos 🌸", color: "#d991ff" },
];
function DemoChat() {
  const [messages, setMessages] = useState(seed),
    [draft, setDraft] = useState("");
  function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) =>
      [...m, { name: "Vos · local", color: "#c3a6ff", text }].slice(-30),
    );
    setDraft("");
  }
  return (
    <>
      <p className="chat-demo">Demostración · sin conexión a Kick</p>
      <div
        className="chat-messages"
        role="log"
        tabIndex={0}
        aria-label="Mensajes de demostración"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((m, i) => (
          <p className="chat-message" key={i}>
            <Icon name="kick" size={18} />
            <span>
              <b style={{ color: m.color }}>{m.name}:</b> {m.text}
            </span>
          </p>
        ))}
      </div>
      <form onSubmit={send} className="chat-form">
        <label className="sr-only" htmlFor="chat-draft">
          Mensaje de prueba local
        </label>
        <input
          id="chat-draft"
          placeholder="Mensaje de prueba"
          value={draft}
          maxLength={300}
          autoComplete="off"
          onChange={(e) => setDraft(e.target.value)}
        />
        <button
          className="icon-button"
          type="submit"
          aria-label="Enviar mensaje local"
          disabled={!draft.trim()}
        >
          <Icon name="send" size={18} />
        </button>
      </form>
    </>
  );
}
export function Chat({ onHide }: { onHide: () => void }) {
  const url = getKickChatUrl(siteConfig.chat.channel);
  return (
    <aside className="chat-card" aria-labelledby="chat-title">
      <div className="chat-heading">
        <h2 id="chat-title">
          <Icon name="kick" size={42} />
          <span>
            CHAT DE <em>KICK</em>
          </span>
        </h2>
        <button
          className="icon-button"
          aria-label="Ocultar chat lateral"
          onClick={onHide}
        >
          <Icon name="close" size={18} />
        </button>
      </div>
      {url ? (
        <iframe
          src={url}
          title="Chat público de Kick mediante Kick.CX"
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      ) : (
        <DemoChat />
      )}
    </aside>
  );
}
