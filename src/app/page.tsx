import Link from "next/link";
import { Sidebar, type NavItem } from "@/components/sidebar";
import { Hero } from "@/components/hero";
import { PLAYBOOK, NEXT, GROUPS } from "@/content/playbook";
import { PIECES } from "@/content/pieces";
import { PREVIEWS } from "@/content/previews";
import { HomeMore } from "@/components/home-more";

const items = PIECES;

// Planned items, shown in the sidebar as "Soon" (see src/content/playbook.ts).
const planned: NavItem[] = NEXT.map(({ slug, name }) => ({ slug, name, category: "Surfaces", soon: true }));

const nav: NavItem[] = [...items.map(({ slug, name, category }) => ({ slug, name, category })), ...planned];

export default function Home() {
  return (
    <main className="w-full">
      <Hero />

      <div className="ml-layout">
      <Sidebar items={nav} />
      <section id="library" className="min-w-0 scroll-mt-14 px-5 py-12">
        <div className="mb-6 flex items-baseline justify-between text-sm">
          <h2 className="font-bold uppercase">The library</h2>
          <span className="text-muted">{items.length} items</span>
        </div>
        {GROUPS.map((group) => {
          const list = items.filter((i) => i.category === group.name);
          if (!list.length) return null;
          const id = `group-${group.name.toLowerCase()}`;
          return (
        <section key={group.name} aria-labelledby={id} className="ml-group">
          <header className="ml-group__head">
            <h3 id={id}>{group.name} <span>{list.length}</span></h3>
            <p>{group.about}</p>
          </header>
        <div className="grid gap-x-3 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((item) => (
            <article key={item.slug} id={item.slug} className="scroll-mt-20">
              <div className="grid aspect-square place-items-center rounded-[var(--ml-radius)] bg-surface">
                {PREVIEWS[item.slug]}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                <h4 className="font-medium">
                  <Link href={`/pieces/${item.slug}`} data-cut="off" className="ml-card__name">{item.name}</Link>
                </h4>
                <Link href={`/pieces/${item.slug}`} data-cut="off" className="ml-card__get" aria-label={`Get the code for ${item.name}`}>
                  Get code <span aria-hidden="true">→</span>
                </Link>
              </div>
              {PLAYBOOK[item.slug] && (
                <dl className="ml-play">
                  <dt>Sport</dt>
                  <dd>{PLAYBOOK[item.slug].sport}</dd>
                  <dt>Move</dt>
                  <dd>{PLAYBOOK[item.slug].move}</dd>
                  <dt>For</dt>
                  <dd>{PLAYBOOK[item.slug].use}</dd>
                </dl>
              )}
              <p className="ml-spec">{item.spec.join(" · ")}</p>
            </article>
          ))}
        </div>
        </section>
          );
        })}

        {NEXT.length > 0 && (
        <section aria-labelledby="next" className="ml-next">
          <div className="mb-4 flex items-baseline justify-between text-sm">
            <h2 id="next" className="font-bold uppercase">Next on the pitch</h2>
            <span className="text-muted">Sport transitions · in training</span>
          </div>
          <table className="ml-next__table">
            <thead>
              <tr><th scope="col">Transition</th><th scope="col">Sport</th><th scope="col">Move</th><th scope="col">For</th></tr>
            </thead>
            <tbody>
              {NEXT.map((n) => (
                <tr key={n.slug} id={n.slug} className="scroll-mt-20">
                  <th scope="row">{n.name}</th>
                  <td>{n.sport}</td>
                  <td>{n.move}</td>
                  <td>{n.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        )}
      </section>
      </div>

      <HomeMore />
    </main>
  );
}
