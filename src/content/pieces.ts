/**
 * The catalogue: one entry per piece. The library, the piece pages, the shadcn registry (public/r)
 * and the agent skill are all built from this list, so they never disagree.
 * No imports here on purpose: scripts/build-registry.mts reads this file with plain Node.
 *
 * files: paths inside src/registry. They install to components/moveui/<same path>.
 * needs: other pieces this one imports. They install with it.
 * usage: the smallest real example, written as it reads in the user's project after install.
 */
export const SITE = "https://moveui-red.vercel.app";

export type Piece = {
  slug: string;
  name: string;
  category: string;
  spec: string[];
  files: string[];
  needs?: string[];
  usage: string;
};

export const PIECES: Piece[] = [
  {
    slug: "press",
    name: "Press",
    category: "Essential",
    spec: ["down 120ms", "release 560ms spring", "reduced: colour only"],
    files: ["press/press.tsx", "press/press.css"],
    usage: `import { Press } from "@/components/moveui/press/press";

export function Save() {
  return <Press onClick={() => save()}>Save</Press>;
}`,
  },
  {
    slug: "liquid-tabs",
    name: "Liquid tabs",
    category: "Essential",
    spec: ["two edge springs", "lead 520 / tail 150", "reduced: jumps"],
    files: ["liquid-tabs/liquid-tabs.tsx", "liquid-tabs/liquid-tabs.css"],
    usage: `import { LiquidTabs } from "@/components/moveui/liquid-tabs/liquid-tabs";

<LiquidTabs
  aria-label="Match view"
  tabs={[
    { id: "live", label: "Live" },
    { id: "stats", label: "Stats" },
    { id: "table", label: "Table" },
  ]}
  defaultValue="live"
  onValueChange={(id) => setView(id)}
/>`,
  },
  {
    slug: "spring-trail",
    name: "Spring trail",
    category: "Essential",
    spec: ["lead spring 380 / 26", "3 ghosts chase it", "reduced: one highlight"],
    files: ["spring-trail/spring-trail.tsx", "spring-trail/spring-trail.css"],
    usage: `import { SpringTrail } from "@/components/moveui/spring-trail/spring-trail";

<SpringTrail rows="a">
  <a href="/inbox">Inbox</a>
  <a href="/drafts">Drafts</a>
  <a href="/sent">Sent</a>
</SpringTrail>`,
  },
  {
    slug: "whistle-toast",
    name: "Whistle toast",
    category: "Essential",
    spec: ["drops and lands 560ms", "out 192ms", "reduced: fade"],
    files: ["whistle-toast/whistle-toast.tsx", "whistle-toast/whistle-toast.css"],
    usage: `import { useWhistle, WhistleToasts } from "@/components/moveui/whistle-toast/whistle-toast";

export function Page() {
  const whistle = useWhistle();
  return (
    <>
      <WhistleToasts {...whistle} />
      <button onClick={() => whistle.push("Saved", "Your changes are live.")}>Save</button>
    </>
  );
}`,
  },
  {
    slug: "half-time-accordion",
    name: "Half-time accordion",
    category: "Essential",
    spec: ["grid rows, settle 320ms", "close 192ms", "reduced: instant"],
    files: ["half-time-accordion/half-time-accordion.tsx", "half-time-accordion/half-time-accordion.css"],
    usage: `import { HalfTimeAccordion } from "@/components/moveui/half-time-accordion/half-time-accordion";

<HalfTimeAccordion
  defaultOpen={[0]}
  items={[
    { title: "Shipping", body: "Free on orders over 50 €." },
    { title: "Returns", body: "30 days, no questions asked." },
  ]}
/>`,
  },
  {
    slug: "swing",
    name: "Swing",
    category: "Essential",
    spec: ["backswing 170ms", "follow-through 760ms", "reduced: press"],
    files: ["swing/swing.css"],
    usage: `import "@/components/moveui/swing/swing.css";

<button
  className="ml-swing"
  onClick={(e) => { e.currentTarget.setAttribute("data-swing", ""); send(); }}
  onAnimationEnd={(e) => { if (e.target === e.currentTarget) e.currentTarget.removeAttribute("data-swing"); }}
>
  Send <span className="ml-swing__icon" aria-hidden="true">➤</span>
</button>`,
  },
  {
    slug: "dribble",
    name: "Dribble",
    category: "Agents",
    spec: ["one beat 500ms", "hidden for 400ms", "reduced: still ball"],
    files: ["dribble/dribble.tsx", "dribble/dribble.css"],
    usage: `import { Dribble } from "@/components/moveui/dribble/dribble";

{loading && <Dribble label="Warming up" variant="dribble" />}`,
  },
  {
    slug: "play-by-play",
    name: "Play-by-play",
    category: "Agents",
    spec: ["steps drop in, settle 320ms", "folds when done", "reduced: fades"],
    files: ["play-by-play/play-by-play.tsx", "play-by-play/play-by-play.css"],
    needs: ["dribble"],
    usage: `import { PlayByPlay } from "@/components/moveui/play-by-play/play-by-play";

<PlayByPlay
  running={busy}
  seconds={4}
  plays={[
    { at: 0, kind: "Read", text: "Opened the match report" },
    { at: 2, kind: "Search", text: "Looked up last season's table" },
  ]}
/>`,
  },
  {
    slug: "line-up",
    name: "Line-up",
    category: "Agents",
    spec: ["running, done, failed", "a miss lunges 8px", "reduced: no motion"],
    files: ["line-up/line-up.tsx", "line-up/line-up.css"],
    usage: `import { LineUp } from "@/components/moveui/line-up/line-up";

<LineUp
  variant="cards"
  onRetry={(id) => retry(id)}
  tasks={[
    { id: "1", title: "Pull match stats", status: "done" },
    { id: "2", title: "Build the training plan", status: "running" },
    { id: "3", title: "Email the squad", status: "queued" },
  ]}
/>`,
  },
  {
    slug: "ascii-field",
    name: "ASCII field",
    category: "Effects",
    spec: ["WebGL, one draw call", "pointer lifts the light", "reduced: still frame"],
    files: ["ascii-field/ascii-field.tsx", "ascii-field/ascii-field.css"],
    usage: `import { AsciiField } from "@/components/moveui/ascii-field/ascii-field";

// The field fills its parent. Content after it needs position: relative to sit on top.
<section style={{ position: "relative", background: "var(--ml-night)" }}>
  <AsciiField glyphs="sport" />
  <h1 style={{ position: "relative" }}>Floodlights on.</h1>
</section>`,
  },
  {
    slug: "rolling-ball",
    name: "Rolling ball",
    category: "Effects",
    spec: ["spring 900 / 52", "rolls by distance", "reduced: no roll"],
    files: ["rolling-ball/rolling-ball.tsx", "rolling-ball/rolling-ball.css"],
    usage: `import { RollingBall } from "@/components/moveui/rolling-ball/rolling-ball";

// Mount once, in your root layout. It does nothing on touch screens.
<body>
  {children}
  <RollingBall />
</body>`,
  },
  {
    slug: "kick-off",
    name: "Kick-off",
    category: "Effects",
    spec: ["flight 760ms on a curve", "net bulge 700ms", "reduced: label swap"],
    files: ["kick-off/kick-off.tsx", "kick-off/kick-off.css"],
    needs: ["rolling-ball"],
    usage: `import { KickOff } from "@/components/moveui/kick-off/kick-off";

<KickOff label="Sign up" goalLabel="You're in!" onScore={() => submit()} />`,
  },
  {
    slug: "zero-g-card",
    name: "Zero-g card",
    category: "Effects",
    spec: ["drag, throw, arrows nudge", "stepped by time", "reduced: still"],
    files: ["zero-g-card/zero-g-card.tsx", "zero-g-card/zero-g-card.css"],
    usage: `import { ZeroGCard } from "@/components/moveui/zero-g-card/zero-g-card";

<ZeroGCard label="Match ball">
  <img src="/ball.png" alt="" width={160} height={160} />
</ZeroGCard>`,
  },
  {
    slug: "scoreboard-roll",
    name: "Scoreboard roll",
    category: "Text",
    spec: ["560ms settle per digit", "40ms stagger from the right", "reduced: swap"],
    files: ["scoreboard-roll/scoreboard-roll.tsx", "scoreboard-roll/scoreboard-roll.css"],
    usage: `import { ScoreboardRoll } from "@/components/moveui/scoreboard-roll/scoreboard-roll";

<ScoreboardRoll value={attendance} />`,
  },
  {
    slug: "drop",
    name: "Drop",
    category: "Surfaces",
    spec: ["in 320ms settle", "out 192ms", "dropdowns, selects"],
    files: ["surfaces/drop.css"],
    usage: `import "@/components/moveui/surfaces/drop.css";

// A native popover. Place it under its trigger with your own positioning.
<button popoverTarget="formation">Formation</button>
<div id="formation" popover="auto" className="ml-drop">
  <button>4-4-2</button>
  <button>4-3-3</button>
</div>`,
  },
  {
    slug: "pop",
    name: "Pop",
    category: "Surfaces",
    spec: ["scale from trigger", "in 320ms / out 192ms", "popovers"],
    files: ["surfaces/pop.css"],
    usage: `import "@/components/moveui/surfaces/pop.css";

// --ml-origin: the corner nearest the trigger.
<button popoverTarget="share">Share</button>
<div id="share" popover="auto" className="ml-pop" style={{ "--ml-origin": "top left" } as React.CSSProperties}>
  Copy link
</div>`,
  },
  {
    slug: "whistle",
    name: "Whistle",
    category: "Surfaces",
    spec: ["waits 300ms, lifts 200ms", "hides at once", "tooltips"],
    files: ["surfaces/whistle.css"],
    usage: `import "@/components/moveui/surfaces/whistle.css";

// Shows on hover and keyboard focus. Position the tooltip with your own CSS.
<span className="ml-whistle-host">
  <button aria-describedby="tip-save">Save</button>
  <span id="tip-save" role="tooltip" className="ml-whistle">Saves a draft</span>
</span>`,
  },
  {
    slug: "header",
    name: "Header",
    category: "Surfaces",
    spec: ["rises 560ms settle", "backdrop dims", "modals, confirms"],
    files: ["surfaces/header.css"],
    usage: `import "@/components/moveui/surfaces/header.css";

const ref = useRef<HTMLDialogElement>(null);

<button onClick={() => ref.current?.showModal()}>Delete team</button>
<dialog ref={ref} className="ml-header">
  <p>Delete North FC?</p>
  <button onClick={() => ref.current?.close()}>Cancel</button>
</dialog>`,
  },
  {
    slug: "sideline",
    name: "Sideline",
    category: "Surfaces",
    spec: ["slides 560ms, overshoots", "out 192ms", "drawers, sheets"],
    files: ["surfaces/sideline.css"],
    usage: `import "@/components/moveui/surfaces/sideline.css";

const ref = useRef<HTMLDialogElement>(null);

<button onClick={() => ref.current?.showModal()}>Filters</button>
<dialog ref={ref} className="ml-sideline">
  <button onClick={() => ref.current?.close()}>Close</button>
</dialog>`,
  },
  {
    slug: "huddle",
    name: "Huddle",
    category: "Surfaces",
    spec: ["items 30ms apart", "leave together", "menus, palettes"],
    files: ["surfaces/huddle.css"],
    usage: `import "@/components/moveui/surfaces/huddle.css";

// Each item gets its index as --i, so they come in one after another.
<button popoverTarget="menu">Menu</button>
<div id="menu" popover="auto" className="ml-huddle">
  {["Profile", "Squad", "Sign out"].map((item, i) => (
    <button key={item} style={{ "--i": i } as React.CSSProperties}>{item}</button>
  ))}
</div>`,
  },
  {
    slug: "serve",
    name: "Serve",
    category: "Surfaces",
    spec: ["toss, hang, hit 760ms", "out 192ms", "reduced: fade"],
    files: ["serve/serve.css"],
    usage: `import "@/components/moveui/serve/serve.css";

{news && (
  <div key={news.id} className="ml-serve" data-open="" role="status">
    {news.text}
  </div>
)}`,
  },
  {
    slug: "slam-dunk",
    name: "Slam dunk",
    category: "Surfaces",
    spec: ["falls, hits, wobbles 560ms", "rim shakes at impact", "reduced: fade"],
    files: ["slam-dunk/slam-dunk.css"],
    usage: `import "@/components/moveui/slam-dunk/slam-dunk.css";

// The alert falls in. Set data-hit on the rim (a bell, an inbox) about 38% into the fall.
<span key={hits} className="ml-dunk-rim" data-hit={hits ? "" : undefined}>🔔</span>
<ol aria-live="assertive">
  {alerts.map((a) => (
    <li key={a.id} className="ml-dunk" data-open="">{a.text}</li>
  ))}
</ol>`,
  },
  {
    slug: "relay",
    name: "Relay",
    category: "Surfaces",
    spec: ["handover at 35%", "leans, settles 560ms", "reduced: cross-fade"],
    files: ["relay/relay.tsx", "relay/relay.css"],
    usage: `import { Relay, RelayBaton } from "@/components/moveui/relay/relay";

<RelayBaton step={step} count={3} />
<Relay step={step}>
  <TeamStep />
  <KitStep />
  <ConfirmStep />
</Relay>
<button onClick={() => setStep(step + 1)}>Next</button>`,
  },
  {
    slug: "strike",
    name: "Strike",
    category: "Surfaces",
    spec: ["ball rolls 320ms", "pins scatter 560ms", "reduced: fade"],
    files: ["strike/strike.css"],
    usage: `import "@/components/moveui/strike/strike.css";

// Set data-struck to bowl. Remove the rows when the last pin's animation ends.
<div className="ml-strike" data-struck={cleared ? "" : undefined} style={{ "--n": items.length } as React.CSSProperties}>
  <span className="ml-strike-ball" aria-hidden="true" />
  {items.map((item, i) => (
    <div key={item.id} className="ml-strike-pin" style={{ "--i": i } as React.CSSProperties}>{item.text}</div>
  ))}
</div>`,
  },
  {
    slug: "dive",
    name: "Dive",
    category: "Surfaces",
    spec: ["sinks past, comes up 560ms", "60ms apart", "reduced: fade"],
    files: ["dive/dive.css"],
    usage: `import "@/components/moveui/dive/dive.css";

<div className="ml-dive" data-open={open ? "" : undefined}>
  <div className="ml-dive__pool">
    {rows.map((row, i) => (
      <p key={row} style={{ "--i": i } as React.CSSProperties}>{row}</p>
    ))}
  </div>
</div>`,
  },
  {
    slug: "spike",
    name: "Spike",
    category: "Surfaces",
    spec: ["jump, hit 760ms", "squash on landing", "reduced: fade"],
    files: ["spike/spike.ts", "spike/spike.css"],
    usage: `import { spike } from "@/components/moveui/spike/spike";

// 1. Before the move, keep where the item was.
const from = el.getBoundingClientRect();
// 2. Move it to the other list (re-render).
// 3. In a layout effect, on the item in its new place:
spike(newEl, from);`,
  },
];

/** The shadcn install command for a piece. */
export const installCommand = (slug: string) => `npx shadcn@latest add ${SITE}/r/${slug}.json`;

/** The one line every project needs once, so the pieces find their tokens. */
export const TOKENS_IMPORT = `import "@/components/moveui/tokens.css";`;

/** A prompt to paste into Claude Code, Cursor or any coding agent. `use` comes from the playbook. */
export const agentPrompt = (p: Piece, use: string) => `Add the Move UI "${p.name}" piece to this project. It's for: ${use}.

1. Install it: ${installCommand(p.slug)}
2. If the project doesn't import the Move UI tokens yet, add this once to the root layout: ${TOKENS_IMPORT}
3. Use it like this, adapted to where it belongs in my code:

${p.usage}

Keep its reduced-motion behaviour and keyboard support. Don't hardcode durations, easing or colours: they come from the --ml-* tokens.
Docs: ${SITE}/pieces/${p.slug}`;
