import Image from "next/image";
import Link from "next/link";

export function AiConnections({ ownerFirst = false }: { ownerFirst?: boolean } = {}) {
  return (
    <section id="ai-connections" className="ai-connections" aria-labelledby="ai-connections-heading">
      <div className="wrap">
        <div className="ai-connections__intro">
          <span className="kicker">Movena + ChatGPT + Claude</span>
          <h2 id="ai-connections-heading">Your gym.<br />A conversation away.</h2>
          <p>{ownerFirst ? "Ask ChatGPT or Claude about bookings, leads and member follow-ups across the locations you approve." : "Connect ChatGPT or Claude to ask about your gym. Members can separately choose to share their own training summaries."}</p>
        </div>
        <div className="ai-connections__cards">
          <article className="ai-connection">
            <div className="ai-connection__brand ai-connection__brand--openai">
              <Image src="/integration-logos/openai-blossom.svg" width={716} height={716} alt="OpenAI" unoptimized />
            </div>
            <div className="ai-connection__copy">
              <span className="ai-connection__provider">OpenAI</span>
              <h3>ChatGPT</h3>
              <p>{ownerFirst ? "“Which sessions still have places this week?”" : "Explore your gym’s performance and your own approved training information."}</p>
              <Link href="/help/ai-assistants/#chatgpt">How to connect ChatGPT <span aria-hidden="true">→</span></Link>
            </div>
          </article>
          <article className="ai-connection">
            <div className="ai-connection__brand ai-connection__brand--anthropic">
              <Image src="/integration-logos/anthropic-symbol.svg" width={92.2} height={65} alt="Anthropic" unoptimized />
            </div>
            <div className="ai-connection__copy">
              <span className="ai-connection__provider">Anthropic</span>
              <h3>Claude</h3>
              <p>{ownerFirst ? "“How many member check-ins are overdue at each location?”" : "“How many leads are at each stage at my gym?”"}</p>
              <span className="ai-connection__status">Listed in Claude’s connector directory</span>
              <Link href="/help/ai-assistants/#claude">How to connect Claude <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
        <p className="ai-connections__privacy">Access respects your role, permissions and member consent. Both assistants give read-only answers. Lead and check-in reports leave out names.</p>
        <p className="ai-connections__credit">Third-party names and marks identify compatibility, not endorsement.</p>
      </div>
    </section>
  );
}
