import type { CommunityLink, DemoState } from "./config/site";
import { siteConfig } from "./config/site";
import { Chat } from "./components/Chat";
import { Icon, Logo } from "./components/Brand";
import { Player } from "./components/Player";
import { usePreference } from "./hooks/preferences";
function SupportLink({ link }: { link: CommunityLink }) {
  const content = (
    <>
      <Icon name={link.icon} size={46} />
      <span>{link.name}</span>
      <Icon name="external" size={29} />
    </>
  );
  return link.url ? (
    <a
      className="support-button"
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <button
      className="support-button"
      disabled
      title="URL oficial pendiente de confirmar"
    >
      {content}
    </button>
  );
}
export default function App() {
  const requested = new URLSearchParams(window.location.search).get("demo");
  const state: DemoState =
    requested === "offline" || requested === "loading" || requested === "error"
      ? requested
      : "online";
  const [chat, setChat] = usePreference("chat", true);
  return (
    <div className="app" data-demo-state={state}>
      <a className="skip-link" href="#sala">
        Saltar al reproductor
      </a>
      <header className="site-header">
        <div className="header-art" aria-hidden="true" />
        <a
          className="brand-link"
          href={import.meta.env.BASE_URL}
          title="Inicio"
        >
          <Logo />
        </a>
        {!chat && (
          <button className="chat-toggle" onClick={() => setChat(true)}>
            <Icon name="chat" size={18} />
            Mostrar chat
          </button>
        )}
      </header>
      <div className="bottom-art" aria-hidden="true" />
      <img
        className="corner-art corner-left"
        src={import.meta.env.BASE_URL + "art/sakura-corner.webp"}
        alt=""
        aria-hidden="true"
      />
      <img
        className="corner-art corner-right"
        src={import.meta.env.BASE_URL + "art/sakura-corner.webp"}
        alt=""
        aria-hidden="true"
      />
      <main id="sala" aria-label="Watch Party">
        <div className={"watch-layout " + (!chat ? "chat-hidden" : "")}>
          <div className="watch-main">
            <Player
              state={state}
              chatVisible={chat}
              onChatToggle={() => setChat(!chat)}
            />
          </div>
          {chat && <Chat onHide={() => setChat(false)} />}
        </div>
        <div className="support-row" aria-label="Apoyar a Marce">
          {siteConfig.links.map((link) => (
            <SupportLink key={link.id} link={link} />
          ))}
        </div>
      </main>
    </div>
  );
}
