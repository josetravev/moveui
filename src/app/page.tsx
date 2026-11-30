import { Press } from "@/registry/press/press";
import { LiquidTabs } from "@/registry/liquid-tabs/liquid-tabs";
import { Sidebar, type NavItem } from "@/components/sidebar";
import { Hero } from "@/components/hero";
import { PLAYBOOK, NEXT, GROUPS } from "@/content/playbook";
import { HalfTimeAccordion } from "@/registry/half-time-accordion/half-time-accordion";
import { KickOff } from "@/registry/kick-off/kick-off";
import { DropDemo, PopDemo, WhistleDemo, HeaderDemo, SidelineDemo, HuddleDemo } from "@/components/previews/surface-demos";
import { ServeDemo, SlamDunkDemo, RelayDemo, StrikeDemo, DiveDemo, SwingDemo, SpikeDemo } from "@/components/previews/sport-demos";
import { DribbleDemo, PlayByPlayDemo, LineUpDemo } from "@/components/previews/agent-demos";
import { WhistleToastDemo, ScoreboardDemo, ZeroGDemo, SpringTrailDemo, AsciiDemo } from "@/components/previews/item-demos";

const items = [
  {
    slug: "press",
    name: "Press",
    category: "Essential",
    spec: ["down 120ms", "release 560ms spring", "reduced: colour only"],
    preview: <Press>Kick off</Press>,
  },
  {
    slug: "liquid-tabs",
    name: "Liquid tabs",
    category: "Essential",
    spec: ["two edge springs", "lead 520 / tail 150", "reduced: jumps"],
    preview: (
      <LiquidTabs
        aria-label="Match view"
        tabs={[
          { id: "live", label: "Live" },
          { id: "lineups", label: "Line-ups" },
          { id: "stats", label: "Stats" },
          { id: "table", label: "Table" },
        ]}
      />
    ),
  },
  {
    slug: "spring-trail",
    name: "Spring trail",
    category: "Essential",
    spec: ["lead spring 380 / 26", "3 ghosts chase it", "reduced: one highlight"],
    preview: <SpringTrailDemo />,
  },
  {
    slug: "whistle-toast",
    name: "Whistle toast",
    category: "Essential",
    spec: ["drops and lands 560ms", "out 192ms", "reduced: fade"],
    preview: <WhistleToastDemo />,
  },
  {
    slug: "half-time-accordion",
    name: "Half-time accordion",
    category: "Essential",
    spec: ["grid rows, settle 320ms", "close 192ms", "reduced: instant"],
    preview: (
      <div className="w-[min(20rem,85%)]">
        <HalfTimeAccordion
          defaultOpen={[0]}
          items={[
            { title: "First half", body: "Two goals, one card. Possession 58% to 42%." },
            { title: "Half-time talk", body: "Press higher, switch play faster, keep the shape." },
            { title: "Second half", body: "Not started yet. Kick-off at 46:00." },
          ]}
        />
      </div>
    ),
  },
  {
    slug: "dribble",
    name: "Dribble",
    category: "Agents",
    spec: ["one beat 500ms", "hidden for 400ms", "reduced: still ball"],
    preview: <DribbleDemo />,
  },
  {
    slug: "play-by-play",
    name: "Play-by-play",
    category: "Agents",
    spec: ["steps drop in, settle 320ms", "folds when done", "reduced: fades"],
    preview: <PlayByPlayDemo />,
  },
  {
    slug: "line-up",
    name: "Line-up",
    category: "Agents",
    spec: ["running, done, failed", "a miss lunges 8px", "reduced: no motion"],
    preview: <LineUpDemo />,
  },
  {
    slug: "ascii-field",
    name: "ASCII field",
    category: "Effects",
    spec: ["WebGL, one draw call", "pointer lifts the light", "reduced: still frame"],
    preview: <AsciiDemo />,
  },
  {
    slug: "rolling-ball",
    name: "Rolling ball",
    category: "Effects",
    spec: ["spring 900 / 52", "rolls by distance", "reduced: no roll"],
    preview: <p className="max-w-[16ch] text-center text-sm uppercase">You are using it. Move your mouse.</p>,
  },
  {
    slug: "kick-off",
    name: "Kick-off",
    category: "Effects",
    spec: ["flight 760ms on a curve", "net bulge 700ms", "reduced: label swap"],
    preview: <KickOff />,
  },
  {
    slug: "zero-g-card",
    name: "Zero-g card",
    category: "Effects",
    spec: ["drag, throw, arrows nudge", "stepped by time", "reduced: still"],
    preview: <ZeroGDemo />,
  },
  {
    slug: "scoreboard-roll",
    name: "Scoreboard roll",
    category: "Text",
    spec: ["560ms settle per digit", "40ms stagger from the right", "reduced: swap"],
    preview: <ScoreboardDemo />,
  },
  { slug: "drop", name: "Drop", category: "Surfaces", spec: ["in 320ms settle", "out 192ms", "dropdowns, selects"], preview: <DropDemo /> },
  { slug: "pop", name: "Pop", category: "Surfaces", spec: ["scale from trigger", "in 320ms / out 192ms", "popovers"], preview: <PopDemo /> },
  { slug: "whistle", name: "Whistle", category: "Surfaces", spec: ["waits 300ms, lifts 200ms", "hides at once", "tooltips"], preview: <WhistleDemo /> },
  { slug: "header", name: "Header", category: "Surfaces", spec: ["rises 560ms settle", "backdrop dims", "modals, confirms"], preview: <HeaderDemo /> },
  { slug: "sideline", name: "Sideline", category: "Surfaces", spec: ["slides 560ms, overshoots", "out 192ms", "drawers, sheets"], preview: <SidelineDemo /> },
  { slug: "serve", name: "Serve", category: "Surfaces", spec: ["toss, hang, hit 760ms", "out 192ms", "reduced: fade"], preview: <ServeDemo /> },
  { slug: "slam-dunk", name: "Slam dunk", category: "Surfaces", spec: ["falls, hits, wobbles 560ms", "rim shakes at impact", "reduced: fade"], preview: <SlamDunkDemo /> },
  { slug: "relay", name: "Relay", category: "Surfaces", spec: ["handover at 35%", "leans, settles 560ms", "reduced: cross-fade"], preview: <RelayDemo /> },
  { slug: "strike", name: "Strike", category: "Surfaces", spec: ["ball rolls 320ms", "pins scatter 560ms", "reduced: fade"], preview: <StrikeDemo /> },
  { slug: "dive", name: "Dive", category: "Surfaces", spec: ["sinks past, comes up 560ms", "60ms apart", "reduced: fade"], preview: <DiveDemo /> },
  { slug: "swing", name: "Swing", category: "Essential", spec: ["backswing 170ms", "follow-through 760ms", "reduced: press"], preview: <SwingDemo /> },
  { slug: "spike", name: "Spike", category: "Surfaces", spec: ["jump, hit 760ms", "squash on landing", "reduced: fade"], preview: <SpikeDemo /> },
  { slug: "huddle", name: "Huddle", category: "Surfaces", spec: ["items 30ms apart", "leave together", "menus, palettes"], preview: <HuddleDemo /> },
];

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
                {item.preview}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                <h4 className="font-medium">{item.name}</h4>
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
    </main>
  );
}
