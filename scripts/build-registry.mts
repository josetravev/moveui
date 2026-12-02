/**
 * Builds the shadcn registry and the agent skill from the catalogue (src/content/pieces.ts).
 * Runs before every build (npm "prebuild") and with `npm run registry`. Plain Node, no dependencies.
 *
 * Writes:
 *   public/r/<slug>.json   one registry item per piece: `npx shadcn add <site>/r/<slug>.json`
 *   public/r/tokens.json   the tokens every piece reads, a dependency of every item
 *   public/r/skill.json    the agent skill as an installable item (.claude/skills/moveui/SKILL.md)
 *   public/r/registry.json the index
 *   public/SKILL.md        the skill, readable at <site>/SKILL.md
 *
 * Pieces live in src/registry/<folder> and import each other as "@/registry/<folder>/...". In the
 * user's project they all sit side by side in components/moveui/<folder>, so those imports become
 * relative ("../<folder>/...") and work whatever the project's aliases are.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PIECES, SITE, TOKENS_IMPORT, installCommand, type Piece } from "../src/content/pieces.ts";
import { GROUPS, PLAYBOOK } from "../src/content/playbook.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (p: string) => readFileSync(join(root, "src", p), "utf8");
const out = (p: string, body: string) => {
  mkdirSync(dirname(join(root, "public", p)), { recursive: true });
  writeFileSync(join(root, "public", p), body);
};
const json = (v: unknown) => JSON.stringify(v, null, 2) + "\n";
const url = (name: string) => `${SITE}/r/${name}.json`;

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const relative = (code: string) => code.replace(/(["'])@\/registry\//g, "$1../");

// Checks: every piece has a playbook entry, files exist, needs point at real pieces.
const slugs = new Set(PIECES.map((p) => p.slug));
for (const p of PIECES) {
  if (!PLAYBOOK[p.slug]) throw new Error(`${p.slug}: no playbook entry`);
  for (const n of p.needs ?? []) if (!slugs.has(n)) throw new Error(`${p.slug}: needs unknown piece "${n}"`);
}

const describe = (p: Piece) => `${PLAYBOOK[p.slug].use}. ${PLAYBOOK[p.slug].move}`;

for (const p of PIECES) {
  out(`r/${p.slug}.json`, json({
    $schema: ITEM_SCHEMA,
    name: p.slug,
    type: "registry:component",
    title: p.name,
    description: describe(p),
    categories: [p.category.toLowerCase()],
    registryDependencies: [url("tokens"), ...(p.needs ?? []).map(url)],
    files: p.files.map((f) => ({
      path: `registry/${f}`,
      type: /\.tsx?$/.test(f) ? "registry:component" : "registry:file",
      target: `components/moveui/${f}`,
      content: relative(src(`registry/${f}`)),
    })),
  }));
}

out("r/tokens.json", json({
  $schema: ITEM_SCHEMA,
  name: "tokens",
  type: "registry:file",
  title: "Move UI tokens",
  description: `Colour, duration and easing for every Move UI piece. Import once in your root layout: ${TOKENS_IMPORT}`,
  files: [{ path: "styles/tokens.css", type: "registry:file", target: "components/moveui/tokens.css", content: src("styles/tokens.css") }],
}));

// --- The skill ---------------------------------------------------------------------------------
// The default tokens only: the :root block before the reduced-motion overrides, without comments.
const tokens = src("styles/tokens.css").split("@media (prefers-reduced-motion")[0].replace(/\/\*[\s\S]*?\*\//g, "");
const tokenLines = (re: RegExp) =>
  [...tokens.matchAll(re)].map(([, name, value]) => `- \`--ml-${name}\`: ${value.trim()}`).join("\n");

const byGroup = GROUPS.map((g) => ({ g, list: PIECES.filter((p) => p.category === g.name) })).filter((x) => x.list.length);

const skill = `---
name: moveui
description: Motion components and transitions with a sport feel, for React. Use when building or polishing UI that should move well (buttons, tabs, lists, toasts, accordions, loaders and thinking traces for AI agents, dropdowns, popovers, tooltips, modals, drawers, banners, steps, counters, hero backgrounds), or when the user mentions Move UI. Installs pieces with the shadcn CLI and follows the Move UI motion rules.
---

# Move UI

Open-source motion components and transitions for React, built on the movement of sport.
Every piece is plain React and CSS. No animation library. Site: ${SITE}

## Setup, once per project

1. Install any piece with the shadcn CLI. It brings the tokens with it:
   \`${installCommand("press")}\`
2. Import the tokens once in the root layout:
   \`${TOKENS_IMPORT}\`

Files land in \`components/moveui/<piece>/\`. They are the user's code now: edit them freely.

## Pick a piece

${byGroup.map(({ g, list }) => `### ${g.name}

${g.about}

| Piece | Use it for | Install |
| --- | --- | --- |
${list.map((p) => `| ${p.name} | ${PLAYBOOK[p.slug].use} | \`${installCommand(p.slug)}\` |`).join("\n")}`).join("\n\n")}

## Motion rules

Follow these when you use a piece, and when you write new motion next to one.

- **Never hardcode a duration, easing or colour.** Use the \`--ml-*\` tokens. To change the feel, change the token.
- **Closing is faster than opening.** Exits use \`--ml-dur-exit\` and no bounce.
- **Reduced motion keeps the meaning.** Under \`prefers-reduced-motion\` the tokens shorten and every piece falls back to a fade, a swap or a still state. Don't remove those fallbacks.
- **No layout shift.** Animate transform and opacity (or grid rows for height). Never animate width, height, top or left.
- **Keyboard first.** Keep the real buttons, \`aria-expanded\`, focus handling and live regions the pieces ship with.
- **Loaders wait.** Loaders stay hidden for \`--ml-wait\`, so quick work never flashes one.
- **Tooltips wait before showing** (\`--ml-delay-hint\`), never before hiding.

Durations:
${tokenLines(/^\s*--ml-((?:dur|delay)[\w-]*|stagger|beat|wait):\s*([^;]+);/gm)}

Easing:
${tokenLines(/^\s*--ml-(ease[\w-]*):\s*([^;]+);/gm)}

## Check motion

When the user asks you to check, review or audit their animations, go through every transition and animation you can find (CSS, inline styles, animation libraries) and test each one against the motion rules above:

1. Hardcoded durations, easings or colours: replace them with the closest \`--ml-*\` token.
2. Exits as slow as entrances, or exits that bounce: move them to \`--ml-dur-exit\` with \`--ml-ease-out\`.
3. Width, height, top, left or margin animated: switch to transform and opacity, or grid rows for height.
4. No \`prefers-reduced-motion\` fallback: add one that keeps the meaning (a fade, a swap or a still state).
5. Hover-only or pointer-only motion: make sure the same thing works with keyboard and touch.
6. A custom component that a Move UI piece already covers: suggest the piece.

Report each finding as one line (what, where, the fix), fix the ones the user agrees to, and never remove a reduced-motion fallback.

## How to use each piece

${PIECES.map((p) => `### ${p.name}

${PLAYBOOK[p.slug].use}. ${PLAYBOOK[p.slug].move} Spec: ${p.spec.join(", ")}.
Install: \`${installCommand(p.slug)}\`${p.needs?.length ? ` (brings ${p.needs.join(", ")} with it)` : ""}

\`\`\`tsx
${p.usage}
\`\`\`

Docs and live preview: ${SITE}/pieces/${p.slug}`).join("\n\n")}
`;

out("SKILL.md", skill);
out("r/skill.json", json({
  $schema: ITEM_SCHEMA,
  name: "skill",
  type: "registry:file",
  title: "Move UI agent skill",
  description: "Teaches Claude Code (and other agents that read skills) which Move UI piece to use and the motion rules to follow.",
  files: [{ path: "SKILL.md", type: "registry:file", target: "~/.claude/skills/moveui/SKILL.md", content: skill }],
}));

out("r/registry.json", json({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "moveui",
  homepage: SITE,
  items: [
    { name: "tokens", type: "registry:file", title: "Move UI tokens", files: [{ path: "styles/tokens.css", type: "registry:file", target: "components/moveui/tokens.css" }] },
    ...PIECES.map((p) => ({
      name: p.slug,
      type: "registry:component",
      title: p.name,
      description: describe(p),
      categories: [p.category.toLowerCase()],
      registryDependencies: [url("tokens"), ...(p.needs ?? []).map(url)],
      files: p.files.map((f) => ({ path: `registry/${f}`, type: /\.tsx?$/.test(f) ? "registry:component" : "registry:file", target: `components/moveui/${f}` })),
    })),
  ],
}));

console.log(`registry: ${PIECES.length} pieces, tokens, skill → public/r, public/SKILL.md`);
