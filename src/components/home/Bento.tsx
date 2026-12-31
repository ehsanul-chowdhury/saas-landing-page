import { site } from "@/config/site";
import { clientIcons } from "@/components/ui/clientIcons";
import { Mark } from "@/components/ui/Logo";
import { Orbit } from "./Orbit";

const clients = ["Claude", "ChatGPT", "Codex", "Cursor", "Gemini"];
const fan = [73.6, 220.8, 368, 515.2, 662.4].map((x) => `M368 0C368 34 ${x} 14 ${x} 56`);

const Copy = ({ title, children }: { title: string; children: string }) => (
  <div className="cell-copy">
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

export function Bento() {
  return (
    <section className="bento" id="features">
      <header className="split-head">
        <h2>
          <span>Everything lives</span> <span>on one link.</span>
        </h2>
        <p>One page to write, price, share and sign. Your client only ever needs the link.</p>
      </header>
      <div className="bento-grid">
        <article className="cell cell-wide">
          <div className="viz rise viz-connect">
            <Mark className="connect-mark" />
            <svg width="2" height="40" viewBox="0 0 2 40" aria-hidden="true">
              <path className="wire" d="M1 0v40" />
            </svg>
            <span className="connect-node">MCP</span>
            <svg className="connect-fan" viewBox="0 0 736 56" aria-hidden="true">
              {fan.map((d) => (
                <path key={d} className="wire" d={d} />
              ))}
              {fan.map((d) => (
                <path key={d} className="pulse" pathLength="100" d={d} />
              ))}
            </svg>
            <ul>
              {clients.map((c) => (
                <li key={c}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d={clientIcons[c]} />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
            <p>or any other MCP client</p>
          </div>
          <Copy title="Your AI drafts it with you">{`${site.name} speaks MCP. Connect once, point your AI at your project folder, and it fills the pages, uploads the work and publishes. You keep the taste calls.`}</Copy>
        </article>
        <article className="cell">
          <div className="viz rise viz-orbit">
            <Orbit />
          </div>
          <Copy title="Work that moves, in the page">
            Drop in a prototype or a reel and it plays right where you talk about it, so nobody has
            to go and find an attachment.
          </Copy>
        </article>
        <article className="cell">
          <div className="viz rise viz-solid" aria-hidden="true">
            <div className="edit">
              <div className="frag edit-field">
                <small>Total</small>
                <span>
                  <i />
                  €23,500
                </span>
              </div>
              <svg viewBox="0 0 72 40" preserveAspectRatio="none">
                <path className="wire" d="M0 20h72" />
              </svg>
              <div className="ghost-page">
                <span className="link-chip">
                  <i className="dot" />
                  proffer.example/halden
                </span>
                <b />
                <i className="skel" style={{ width: "68%" }} />
                <i className="skel" style={{ width: "49%" }} />
              </div>
            </div>
          </div>
          <Copy title="Edit once, every link updates">
            There&apos;s no v5 to re-send. You change the page and the link your client already has
            changes with it.
          </Copy>
        </article>
        <article className="cell">
          <div className="viz rise" aria-hidden="true">
            <div className="frag rows">
              <div>
                <i className="chip" style={{ background: "var(--ink)" }} />
                Identity
              </div>
              <div>
                <i className="chip" />
                Website
              </div>
              <div>
                <i className="chip" style={{ background: "var(--coral)" }} />
                <span className="added">
                  Added
                  <svg viewBox="0 0 24 24">
                    <path className="burst" d="M12 2v3M5 5l2 2M2 12h3M19 5l-2 2M5 19l2-2" />
                    <path className="cursor" d="m10 10 9 3.600-4 1.600-1.600 4z" />
                  </svg>
                </span>
              </div>
              {[62, 53, 45, 36].map((w) => (
                <div key={w} className="is-ghost">
                  <i className="chip" />
                  <i className="skel" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
          <Copy title="Every option is one click away">
            Nobody emails to ask what it costs without the extras. On the live page a click takes it
            out.
          </Copy>
        </article>
        <article className="cell">
          <div className="viz rise viz-solid" aria-hidden="true">
            <div className="gate">
              <div className="gate-behind">
                <b />
                <i className="skel" style={{ width: "50%" }} />
                <i className="skel" style={{ width: "44%" }} />
                <i className="skel" style={{ width: "50%" }} />
                <i className="skel" style={{ width: "40%" }} />
              </div>
              <div className="frag gate-card">
                <b className="wordmark">HALDEN</b>
                <p>This proposal is private.</p>
                <small>Password</small>
                <span className="gate-dots">••••••••</span>
                <span className="gate-open">Open</span>
              </div>
            </div>
          </div>
          <Copy title="Not every proposal should be public">
            Prices are between you and your client. Add a password and the page asks for it before
            it shows anything, and search engines are told to stay out.
          </Copy>
        </article>
      </div>
    </section>
  );
}
