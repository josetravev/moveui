<p align="center">
  <img src=".github/cover.png" alt="Move UI: motion with weight" width="420" />
</p>

# Move UI

UI components and transitions that move like athletes. A ball curls into the top corner and the net bulges. A notification comes down like a slam dunk and the rim shakes. Tabs stretch into the next lane like a swimmer.

Copy it, paste it, ship it. Free and open source.

**Live demo:** [moveui-red.vercel.app](https://moveui-red.vercel.app)

## Why

I've loved sport since I was a kid. As a designer, I kept wondering how to bring the two together. Move UI is my answer: every piece borrows its timing from a real move, so it has weight, follow through and a landing. Read the [manifesto](https://moveui-red.vercel.app/manifesto).

## What's inside

26 pieces. Each one is a folder in [`src/registry`](src/registry): a React component and its CSS, or plain CSS for the transitions.

| Piece | Sport | The move | Use it for |
| --- | --- | --- | --- |
| [Press](src/registry/press) | Football | Sinks under your foot, springs back off it | Buttons |
| [Liquid tabs](src/registry/liquid-tabs) | Swimming | Stretches into the next lane, pulls its tail in | Tabs, segmented controls |
| [Spring trail](src/registry/spring-trail) | Athletics | The leader takes the line, the pack closes up | Lists, menus, sidebars |
| [Whistle toast](src/registry/whistle-toast) | Football | Drops in and lands with a small squash | Toasts |
| [Half-time accordion](src/registry/half-time-accordion) | Football | Opens with a small settle, closes at once | FAQs, settings |
| [Dribble](src/registry/dribble) | Basketball | A ball kept bouncing on the beat | Loaders, AI thinking |
| [Play-by-play](src/registry/play-by-play) | Football | Each moment drops into the commentary | AI reasoning, activity logs |
| [Line-up](src/registry/line-up) | Football | A miss lunges and recovers, a goal pops | Agent tasks, uploads |
| [ASCII field](src/registry/ascii-field) | Football | Floodlight over the pitch, drawn as balls and rackets | Hero backgrounds |
| [Rolling ball](src/registry/rolling-ball) | Football | Rolls by the distance it travels | Cursor feedback |
| [Kick-off](src/registry/kick-off) | Football | Curls into the top corner, the net bulges | Calls to action |
| [Zero-G card](src/registry/zero-g-card) | Gymnastics | Thrown, it floats, spins and drifts home | Product cards |
| [Scoreboard roll](src/registry/scoreboard-roll) | Football | Digits roll in like a stadium board | Counters, prices |
| [Drop](src/registry/surfaces/drop.css) | Football | Falls from the trigger and settles | Dropdowns |
| [Pop](src/registry/surfaces/pop.css) | Baseball | Grows out of the trigger with a little weight | Popovers |
| [Whistle](src/registry/surfaces/whistle.css) | Football | A quick lift, no bounce | Tooltips |
| [Header](src/registry/surfaces/header.css) | Football | Rises to meet it and lands | Modals |
| [Sideline](src/registry/surfaces/sideline.css) | Football | Runs in from the touchline, a step past its mark | Drawers |
| [Huddle](src/registry/surfaces/huddle.css) | American football | Gathers, then takes positions one by one | Command palettes |
| [Serve](src/registry/serve) | Tennis | Rises, hangs for a beat, comes down hard | Banners |
| [Slam dunk](src/registry/slam-dunk) | Basketball | Comes down from above, the rim shakes | Important notifications |
| [Relay](src/registry/relay) | Athletics | One step hands the baton to the next | Steps, page changes |
| [Strike](src/registry/strike) | Bowling | Comes in fast and the items scatter | Clear all |
| [Dive](src/registry/dive) | Swimming | Goes in head first and comes up | Expanding content |
| [Swing](src/registry/swing) | Golf | Pulls back a little, follows through | Send buttons |
| [Spike](src/registry/spike) | Volleyball | Jumps and hits it down on the diagonal | Move to another list |

## Use a piece

Every piece has its own page on the site with a live preview, the code and a copy button. Pick one at [moveui-red.vercel.app](https://moveui-red.vercel.app), then choose how you want it.

### With the shadcn CLI

```bash
npx shadcn@latest add https://moveui-red.vercel.app/r/kick-off.json
```

The files land in `components/moveui/`. The tokens come with the first piece. Import them once in your root layout:

```tsx
import "@/components/moveui/tokens.css";
```

Then use the piece:

```tsx
import { KickOff } from "@/components/moveui/kick-off/kick-off";

export function Cta() {
  return <KickOff label="Sign up" onScore={() => submit()} />;
}
```

### By hand

Copy [`src/styles/tokens.css`](src/styles/tokens.css) and the folder of the piece you want from [`src/registry`](src/registry). Every piece reads its colour, duration and easing from the tokens. Nothing is hardcoded.

### With your agent

Each piece page has a "Copy prompt" button: paste it into Claude Code, Cursor or any coding agent and it installs the piece and wires it in.

To teach your agent the whole library and its motion rules, add the Move UI skill to your project:

```bash
npx shadcn@latest add https://moveui-red.vercel.app/r/skill.json
```

It lands in `.claude/skills/moveui/SKILL.md`. You can also read it at [moveui-red.vercel.app/SKILL.md](https://moveui-red.vercel.app/SKILL.md).

No animation library needed. It's React 19 and CSS, with the Web Animations API where CSS can't do it.

## Rules every piece follows

- **Reduced motion.** With `prefers-reduced-motion`, each piece keeps its meaning without the movement.
- **Keyboard first.** Everything you can click, you can reach and use with the keyboard.
- **No layout shift.** Motion uses transform and opacity, so the page never jumps.
- **Themeable.** Change the tokens and every piece follows. Light and dark included.

## Run the site locally

```bash
npm install
npm run dev
```

The registry (`public/r`) and the skill (`public/SKILL.md`) are built from [`src/content/pieces.ts`](src/content/pieces.ts) before every build. Run `npm run registry` to rebuild them by hand.

Built with Next.js, Tailwind CSS v4 and TypeScript.

## Built in public

Designed by José Trave Villalba, built with [Claude Code](https://claude.com/claude-code). That's why Claude shows up as a co-author on the commits.

Follow along on [X](https://x.com/jtravev). Ideas, bugs and new moves are welcome as issues.

## License

[MIT](LICENSE). Use it in anything, personal or commercial.
