/**
 * The playbook: every item is linked to a sport, the move it borrows, and what it is for in a product.
 * One place for this, so the library cards, the "Next on the pitch" table and the agent skill all agree.
 */
export type Play = { sport: string; move: string; use: string };

export const PLAYBOOK: Record<string, Play> = {
  press: { sport: "Football", move: "Sinks under your foot, springs back off it.", use: "Buttons, primary actions" },
  "liquid-tabs": { sport: "Swimming", move: "Stretches into the next lane, then pulls its tail in.", use: "Tabs, segmented controls" },
  "spring-trail": { sport: "Athletics", move: "The leader takes the line, the pack chases and closes up.", use: "Lists, menus, sidebars" },
  "whistle-toast": { sport: "Football", move: "Drops in and lands with a small squash.", use: "Toasts, notifications" },
  "half-time-accordion": { sport: "Football", move: "Opens with a small settle, closes at once.", use: "FAQs, settings, details" },
  dribble: { sport: "Basketball", move: "A ball kept bouncing on the beat.", use: "Loaders, AI thinking" },
  "play-by-play": { sport: "Football", move: "Each moment drops into the commentary, then folds away.", use: "AI reasoning, activity logs" },
  "line-up": { sport: "Football", move: "A miss lunges and recovers, a goal pops.", use: "Agent tasks, uploads, jobs" },
  "ascii-field": { sport: "Football", move: "Floodlight drifting over the pitch, drawn as balls, rackets and kit.", use: "Hero backgrounds" },
  "rolling-ball": { sport: "Football", move: "Rolls by the distance it travels.", use: "Cursor, pointer feedback" },
  "kick-off": { sport: "Football", move: "Curls into the top corner, the net bulges.", use: "Calls to action, submit" },
  "zero-g-card": { sport: "Gymnastics", move: "Weightless: thrown, it floats, spins and drifts home.", use: "Product cards, showcases" },
  "scoreboard-roll": { sport: "Football", move: "Digits roll in one after another, like a stadium board.", use: "Counters, prices, stats" },
  drop: { sport: "Football", move: "The drop ball: falls from the trigger and settles.", use: "Dropdowns, selects" },
  pop: { sport: "Baseball", move: "The pop-up: grows out of the trigger with a little weight.", use: "Popovers, context menus" },
  whistle: { sport: "Football", move: "The referee's whistle: a quick lift, no bounce.", use: "Tooltips" },
  header: { sport: "Football", move: "Rises to meet it and lands.", use: "Modals, confirms" },
  sideline: { sport: "Football", move: "Runs in from the touchline, a step past its mark.", use: "Drawers, side sheets" },
  huddle: { sport: "American football", move: "The team gathers, then takes positions one by one.", use: "Menus, command palettes" },
  serve: { sport: "Tennis", move: "Rises, hangs at the top for a beat, comes down hard.", use: "Banners, announcements" },
  "slam-dunk": { sport: "Basketball", move: "Comes down from above, hits, the rim shakes.", use: "Important notifications" },
  relay: { sport: "Athletics", move: "One step hands the baton to the next.", use: "Steps, page changes" },
  strike: { sport: "Bowling", move: "Comes in fast and the items scatter.", use: "Bulk delete, clear all" },
  dive: { sport: "Swimming", move: "Goes in head first and comes up.", use: "Content that expands" },
  swing: { sport: "Golf", move: "Pulls back a little, follows through.", use: "Send buttons" },
  spike: { sport: "Volleyball", move: "Jumps and hits it down on the diagonal.", use: "Move to another list" },
};

/** Sport transitions in the works. Shown in the sidebar as "Soon" and in "Next on the pitch". */
export const NEXT: ({ slug: string; name: string } & Play)[] = [];

/**
 * The groups of the library, in order. `short` sits under the name in the sidebar, `about` heads the
 * group in the grid. Plain words: what the group is for in a product, not how it moves.
 */
export type Group = { name: string; short: string; about: string };

export const GROUPS: Group[] = [
  {
    name: "Essential",
    short: "Buttons, tabs, lists, toasts.",
    about: "The everyday parts of an interface. Buttons, tabs, lists, toasts and accordions, each with a bit of weight.",
  },
  {
    name: "Agents",
    short: "AI thinking, steps and progress.",
    about: "For AI agents and long tasks. Show that work is happening, what the agent is thinking, and how each step went.",
  },
  {
    name: "Effects",
    short: "Backgrounds, cursor, showpieces.",
    about: "The showpieces. A hero background, a cursor, a call to action and a card that floats, to give a page its mood.",
  },
  {
    name: "Text",
    short: "Numbers and words in motion.",
    about: "Type in motion. Numbers and words that roll into place, like a stadium scoreboard.",
  },
  {
    name: "Surfaces",
    short: "Menus, modals, drawers, banners.",
    about: "Things that open, close and move over the page. Dropdowns, popovers, tooltips, modals, drawers, banners and steps.",
  },
  {
    name: "3D",
    short: "Depth and real physics.",
    about: "Pieces with depth and real physics.",
  },
];
