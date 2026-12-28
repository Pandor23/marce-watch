import { useState } from "react";
import type { CommunityLink, DemoState } from "./config/site";
import { siteConfig } from "./config/site";
import { Chat } from "./components/Chat";
import { Icon, Logo } from "./components/Brand";
import { Player } from "./components/Player";
import { usePreference, useReducedMotion } from "./hooks/preferences";
function SupportLink({ link }: { link: CommunityLink }) {
  const label = (
    <>
      <Icon name={link.icon} size={18} />
      <span>{link.name}</span>
      {!link.url && <small>Próximamente</small>}
    </>
  );
  return link.url ? (
    <a
      className="support-button"
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  ) : (
    <button
      className="support-button"
      disabled
      title="URL oficial pendiente de confirmar"
    >
      {label}
    </button>
  );
}
export default function App() {
  const [state, setState] = useState<DemoState>("online"),
    [chat, setChat] = usePreference("chat", true),
    [cinema, setCinema] = usePreference("cinema", false),
    [effects, setEffects] = usePreference("effects", true);
  const reduced = useReducedMotion(),
    animated = effects && !reduced;
  return (
    <div
      className={
        "app simple " +
        (cinema ? "cinema " : "") +
        (animated ? "effects-on" : "effects-off")
      }
      data-demo-state={state}
    >
      <a className="skip-link" href="#sala">
        Saltar a la sala
      </a>
      <div className="ambient" aria-hidden="true" />
      {animated && (
        <div className="petals" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${7 + i * 15}%`,
                animationDelay: `${-i * 2.7}s`,
                animationDuration: `${22 + (i % 3) * 4}s`,
              }}
            />
          ))}
        </div>
      )}
      <header className="site-header">
        <a href="#sala" className="brand-link" title="Inicio">
          <Logo />
        </a>
        <div className="header-actions">
          <span
            className={
              "live-indicator " + (state === "offline" ? "is-offline" : "")
            }
          >
            <span className="status-dot" />
            {state === "offline" ? "Offline · demo" : "Online · demo"}
          </span>
          <button
            className="icon-button effects-button"
            aria-label={effects ? "Desactivar efectos" : "Activar efectos"}
            aria-pressed={effects}
            onClick={() => setEffects(!effects)}
            title={
              reduced
                ? "Movimiento reducido del dispositivo activo"
                : "Efectos visuales"
            }
          >
            <Icon name="spark" />
          </button>
          <button
            className="cine-button"
            aria-label={cinema ? "Salir de cine" : "Modo cine"}
            aria-pressed={cinema}
            onClick={() => setCinema(!cinema)}
          >
            <Icon name="cinema" size={17} />
            <span>{cinema ? "Salir de cine" : "Modo cine"}</span>
          </button>
        </div>
      </header>
      <main id="sala">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <span className="eyebrow">
              <span /> UN LUGAR PARA LOS CHIQUILLXS
            </span>
            <h1 id="page-title">
              La noche es mejor <em>en comunidad.</em>
            </h1>
            <p>Acomodate. Tu lugar bajo los cerezos ya está guardado.</p>
          </div>
          <span className="alpha-pill">
            ALPHA 0.2 <span>·</span> SALA DE PRUEBA
          </span>
        </section>
        <div className={"watch-layout " + (!chat ? "chat-hidden" : "")}>
          <div className="watch-main">
            <Player
              state={state}
              chatVisible={chat}
              onChatToggle={() => setChat(!chat)}
              cinema={cinema}
              onCinemaToggle={() => setCinema(!cinema)}
            />
            <section className="party-info">
              <div className="channel-avatar">
                <Icon name="moon" size={25} />
              </div>
              <div className="party-copy">
                <div className="party-kicker">
                  MARCE WATCH <span>✧</span> SAKURA NIGHTS
                </div>
                <h2>{siteConfig.party.title}</h2>
                <p>
                  Material original de prueba. Sin transmisión real de Marce.
                </p>
              </div>
            </section>
            <div className="support-row">
              {siteConfig.links.map((link) => (
                <SupportLink key={link.id} link={link} />
              ))}
              <span className="support-note">
                Enlaces oficiales pendientes de confirmar.
              </span>
            </div>
          </div>
          {chat ? (
            <Chat onHide={() => setChat(false)} />
          ) : (
            <button className="restore-chat" onClick={() => setChat(true)}>
              <Icon name="chat" size={17} /> Mostrar chat
            </button>
          )}
        </div>
        <details className="review-tools">
          <summary>Herramientas de revisión · estados simulados</summary>
          <div className="review-content">
            <label htmlFor="demo-state">Estado de demostración</label>
            <select
              id="demo-state"
              value={state}
              onChange={(e) => setState(e.target.value as DemoState)}
            >
              <option value="online">Online · demo</option>
              <option value="offline">Offline · demo</option>
              <option value="loading">Carga · demo</option>
              <option value="error">Error · demo</option>
            </select>
            <p>No consulta el estado real de Kick.</p>
          </div>
        </details>
      </main>
      <footer>
        <p>MARCE WATCH — Un lugar para los Chiquillxs.</p>
        <small>Sakura Neon · Alpha 0.2 · Hecho para encontrarnos</small>
      </footer>
      {reduced && (
        <span className="motion-note">Movimiento reducido respetado</span>
      )}
    </div>
  );
}
