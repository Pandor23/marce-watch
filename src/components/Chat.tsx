import { Icon } from "./Brand";
import { siteConfig } from "../config/site";
import { getKickChatUrl } from "../config/chat";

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
      <p className="chat-demo">
        Chat externo de Kick.CX · funciones en verificación.{" "}
        <a
          href="https://kick.com/popout/marceocamppo/chat"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir en Kick
        </a>
      </p>
      {url && (
        <iframe
          src={url}
          title="Chat de marceocamppo mediante Kick.CX (servicio independiente)"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="eager"
        />
      )}
    </aside>
  );
}
