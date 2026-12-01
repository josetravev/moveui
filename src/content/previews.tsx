import type { ReactNode } from "react";
import { Press } from "@/registry/press/press";
import { LiquidTabs } from "@/registry/liquid-tabs/liquid-tabs";
import { HalfTimeAccordion } from "@/registry/half-time-accordion/half-time-accordion";
import { KickOff } from "@/registry/kick-off/kick-off";
import { DropDemo, PopDemo, WhistleDemo, HeaderDemo, SidelineDemo, HuddleDemo } from "@/components/previews/surface-demos";
import { ServeDemo, SlamDunkDemo, RelayDemo, StrikeDemo, DiveDemo, SwingDemo, SpikeDemo } from "@/components/previews/sport-demos";
import { DribbleDemo, PlayByPlayDemo, LineUpDemo } from "@/components/previews/agent-demos";
import { WhistleToastDemo, ScoreboardDemo, ZeroGDemo, SpringTrailDemo, AsciiDemo } from "@/components/previews/item-demos";

/** The live preview of each piece, by slug. Shown on its library card and on its own page. */
export const PREVIEWS: Record<string, ReactNode> = {
  press: <Press>Kick off</Press>,
  "liquid-tabs": (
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
  "spring-trail": <SpringTrailDemo />,
  "whistle-toast": <WhistleToastDemo />,
  "half-time-accordion": (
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
  swing: <SwingDemo />,
  dribble: <DribbleDemo />,
  "play-by-play": <PlayByPlayDemo />,
  "line-up": <LineUpDemo />,
  "ascii-field": <AsciiDemo />,
  "rolling-ball": <p className="max-w-[16ch] text-center text-sm uppercase">You are using it. Move your mouse.</p>,
  "kick-off": <KickOff />,
  "zero-g-card": <ZeroGDemo />,
  "scoreboard-roll": <ScoreboardDemo />,
  drop: <DropDemo />,
  pop: <PopDemo />,
  whistle: <WhistleDemo />,
  header: <HeaderDemo />,
  sideline: <SidelineDemo />,
  huddle: <HuddleDemo />,
  serve: <ServeDemo />,
  "slam-dunk": <SlamDunkDemo />,
  relay: <RelayDemo />,
  strike: <StrikeDemo />,
  dive: <DiveDemo />,
  spike: <SpikeDemo />,
};
