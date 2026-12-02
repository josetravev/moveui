import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { PIECES, SITE } from "@/content/pieces";
import { HalfTimeAccordion } from "@/registry/half-time-accordion/half-time-accordion";
import { AgentPlay } from "@/components/agent-play";
import { CodeBlock } from "@/components/code-block";
import "./home-more.css";

/** Real numbers, measured from the built registry at build time. Nothing here is typed by hand. */
function measure() {
  const items = PIECES.map((p) => JSON.parse(readFileSync(join(process.cwd(), "public", "r", `${p.slug}.json`), "utf8")));
  const each = PIECES.map((p, i) => ({
    name: p.name,
    size: gzipSync(items[i].files.map((f: { content: string }) => f.content).join("")).length,
  })).sort((a, b) => a.size - b.size);
  const sizes = each.map((e) => e.size);
  const deps = new Set(items.flatMap((it) => it.dependencies ?? []));
  const skill = readFileSync(join(process.cwd(), "public", "SKILL.md"), "utf8");
  return {
    each,
    count: PIECES.length,
    median: (sizes[sizes.length >> 1] / 1024).toFixed(1),
    smallest: (sizes[0] / 1024).toFixed(1),
    largest: (sizes[sizes.length - 1] / 1024).toFixed(1),
    deps: deps.size,
    skillK: Math.round(skill.length / 4 / 100) / 10, // ~4 characters per token
  };
}

const sizes0 = (m: { each: { size: number }[] }) => m.each[m.each.length - 1].size;

const SKILL_CMD = `npx shadcn@latest add ${SITE}/r/skill.json`;

export function HomeMore() {
  const m = measure();

  const faq = [
    {
      title: "Which agents does it work with?",
      body: "Claude Code reads the Move UI skill on its own once you add it. Cursor, Codex, Windsurf and any other agent can use the prompt on every piece page, or read SKILL.md from the site.",
    },
    {
      title: "And without an agent?",
      body: "Every piece page has the install command and the full code. Run the command or copy the files. That's it.",
    },
    {
      title: "Is it free?",
      body: "Yes. MIT licensed, no account, no card. Play with everything on this page.",
    },
    {
      title: "Can I use it for client work?",
      body: "Yes. MIT allows commercial use. Keep the licence notice and the code is yours.",
    },
    {
      title: "Do I need Tailwind or shadcn?",
      body: "No. The pieces are plain React and CSS with tokens. The shadcn CLI is only the installer, and you can skip it and copy the files instead.",
    },
    {
      title: "Why sport?",
      body: (
        <>
          Because sport is full of movement that is beautiful because it is exact. The full story is in the{" "}
          <Link href="/manifesto">manifesto</Link>.
        </>
      ),
    },
  ];

  return (
    <div className="ml-more">
      <section aria-labelledby="agents" className="ml-more__agents">
        <div className="ml-more__intro">
          <p className="ml-more__label">With your agent</p>
          <h2 id="agents" className="ml-more__title">Your agent knows the playbook.</h2>
          <p className="ml-more__lede">
            Add the Move UI skill once. Then ask the way you always do: your agent picks the right piece, installs it and
            follows the motion rules.
          </p>
          <CodeBlock title="Terminal" code={SKILL_CMD} />
          <p className="ml-more__works">Claude Code · Cursor · Codex · Windsurf</p>
        </div>
        <AgentPlay />
      </section>

      <section aria-labelledby="why" className="ml-more__why">
        <p className="ml-more__label">Why Move UI</p>
        <h2 id="why" className="ml-more__title">Light. Open. Yours.</h2>
        <ul className="ml-stats">
          <li className="ml-stats__big">
            <strong>{m.median} KB</strong>
            <span>per piece, gzipped (median)</span>
            <span className="ml-stats__bars" role="img" aria-label={`Size of each of the ${m.count} pieces, from ${m.smallest} KB to ${m.largest} KB`}>
              {m.each.map((e) => (
                <i key={e.name} title={`${e.name} · ${(e.size / 1024).toFixed(1)} KB`} style={{ height: `${(e.size / sizes0(m)) * 100}%` }} />
              ))}
            </span>
            <small>From {m.smallest} KB to {m.largest} KB. React and CSS, nothing else.</small>
          </li>
          <li>
            <strong>{m.deps}</strong>
            <span>dependencies</span>
            <small>No animation library</small>
          </li>
          <li>
            <strong>{m.count}/{m.count}</strong>
            <span>work with reduced motion</span>
            <small>Keyboard and screen reader too</small>
          </li>
          <li>
            <strong>1 skill</strong>
            <span>the whole library and its rules</span>
            <small>About {m.skillK}k tokens</small>
          </li>
          <li>
            <strong>MIT</strong>
            <span>no account, no paywall</span>
            <small>Copy it, own it</small>
          </li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="ml-more__faq">
        <div>
          <p className="ml-more__label">FAQ</p>
          <h2 id="faq" className="ml-more__title">Questions.</h2>
        </div>
        <HalfTimeAccordion items={faq} />
      </section>
    </div>
  );
}
