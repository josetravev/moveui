import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PIECES, SITE, TOKENS_IMPORT, agentPrompt, installCommand } from "@/content/pieces";
import { PLAYBOOK } from "@/content/playbook";
import { PREVIEWS } from "@/content/previews";
import { CodeBlock } from "@/components/code-block";
import "@/components/previews/previews.css";
import "./piece.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PIECES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = PIECES.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} · Move UI`, description: `${PLAYBOOK[slug].use}. ${PLAYBOOK[slug].move}` };
}

/** The files exactly as `npx shadcn add` installs them: read from the built registry item. */
const installedFiles = (slug: string): { target: string; content: string }[] =>
  JSON.parse(readFileSync(join(process.cwd(), "public", "r", `${slug}.json`), "utf8")).files;

export default async function PiecePage({ params }: Params) {
  const { slug } = await params;
  const i = PIECES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PIECES[i];
  const play = PLAYBOOK[slug];
  const prev = PIECES[(i - 1 + PIECES.length) % PIECES.length];
  const next = PIECES[(i + 1) % PIECES.length];
  const files = installedFiles(slug);

  return (
    <main className="ml-piece">
      <nav className="ml-piece__crumbs" aria-label="Breadcrumb">
        <Link href={`/#${slug}`} data-cut="off">Library</Link>
        <span aria-hidden="true">/</span>
        <span>{p.category}</span>
      </nav>

      <header className="ml-piece__head">
        <h1 className="ml-piece__title">{p.name}</h1>
        <p className="ml-piece__lede">{play.use}. {play.move}</p>
      </header>

      <div className="ml-piece__stage">{PREVIEWS[slug]}</div>

      <div className="ml-piece__facts">
        <dl className="ml-play">
          <dt>Sport</dt>
          <dd>{play.sport}</dd>
          <dt>Move</dt>
          <dd>{play.move}</dd>
          <dt>For</dt>
          <dd>{play.use}</dd>
        </dl>
        <p className="ml-spec">{p.spec.join(" · ")}</p>
      </div>

      <section className="ml-piece__step" aria-labelledby="install">
        <h2 id="install"><span>01</span> Install</h2>
        <CodeBlock title="Terminal" code={installCommand(slug)} />
        <p>
          It brings the tokens with it{p.needs?.length ? `, and ${p.needs.map((n) => PIECES.find((x) => x.slug === n)?.name).join(", ")}, which it uses` : ""}.
          The first time, import the tokens once in your root layout:
        </p>
        <CodeBlock title="app/layout.tsx" code={TOKENS_IMPORT} />
        <p className="ml-piece__note">
          Not using shadcn? Copy the files below into <code>components/moveui/</code>, and{" "}
          <a href={`${SITE}/r/tokens.json`}>tokens.css</a> next to them.
        </p>
      </section>

      <section className="ml-piece__step" aria-labelledby="use">
        <h2 id="use"><span>02</span> Use it</h2>
        <CodeBlock title="Example" code={p.usage} />
      </section>

      <section className="ml-piece__step" aria-labelledby="agent">
        <h2 id="agent"><span>03</span> Or ask your agent</h2>
        <p>Paste this into Claude Code, Cursor or any coding agent. It installs the piece and wires it in.</p>
        <CodeBlock title="Prompt" code={agentPrompt(p, play.use)} copyLabel="Copy prompt" tall wrap />
        <p className="ml-piece__note">
          Want your agent to know the whole library and its motion rules? Add the{" "}
          <a href="/SKILL.md" data-cut="off">Move UI skill</a> to your project:
        </p>
        <CodeBlock title="Terminal" code={`npx shadcn@latest add ${SITE}/r/skill.json`} />
      </section>

      <section className="ml-piece__step" aria-labelledby="code">
        <h2 id="code"><span>04</span> Code</h2>
        <div className="ml-piece__files">
          {files.map((f) => (
            <CodeBlock key={f.target} title={f.target} code={f.content} tall />
          ))}
        </div>
      </section>

      <nav className="ml-piece__pager" aria-label="More pieces">
        <Link href={`/pieces/${prev.slug}`} data-cut="off" rel="prev"><span>Previous</span>{prev.name}</Link>
        <Link href={`/pieces/${next.slug}`} data-cut="off" rel="next"><span>Next</span>{next.name}</Link>
      </nav>
    </main>
  );
}
