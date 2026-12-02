import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import runner from "../../../public/manifesto/runner.webp";
import "@/components/speed-field.css"; // the figure and caption layout
import "./manifesto.css";

export const metadata: Metadata = {
  title: "Manifesto · Move UI",
  description: "A designer who grew up loving sport, building a library full of movement for the design community.",
};

const BELIEFS = [
  {
    title: "Sport is an art",
    body: "A volley, a crossover, a perfect pass. Sport is full of movement that is beautiful because it is exact. Interfaces can have that too.",
  },
  {
    title: "Fail, then get better",
    body: "Nobody gets it right the first time. You miss, you train, you try again. Every piece here was wrong before it felt right, and it will keep improving.",
  },
  {
    title: "Movement is the action",
    body: "Not decoration. Not a fade on everything. A move has a reason, a weight and a moment. When something moves on screen, it should be doing something.",
  },
];

const PRINCIPLES = [
  {
    title: "Weight",
    body: "Things on screen should feel like they have mass. A button sinks when you press it. A card lands. Nothing floats unless it is meant to.",
  },
  {
    title: "Springs, not timelines",
    body: "Real things overshoot and settle. We start from physics, then bake it into plain CSS wherever we can.",
  },
  {
    title: "Fast out, faster back",
    body: "Opening can take its time. Closing never makes you wait.",
  },
  {
    title: "Stillness is a setting",
    body: "Every piece works with reduced motion. If someone asks the page to keep still, it keeps still and still works.",
  },
  {
    title: "Everyone gets the ball",
    body: "Mouse, touch, keyboard, screen reader. If it only works with a cursor, it is not finished.",
  },
  {
    title: "Move on top, never push",
    body: "Motion happens over the layout, not to it. No jumps, no shifts, nothing you were about to tap moves away.",
  },
  {
    title: "Copy it, own it",
    body: "No package to install and no runtime to carry. The code goes into your project and from then on it is yours.",
  },
  {
    title: "Made for agents too",
    body: "Every item ships with a spec an agent can read: trigger, duration, easing, fallback. The feel survives the hand-off.",
  },
  {
    title: "Free at the core",
    body: "The essentials are open source under MIT. The heavy pieces, 3D and shaders, pay for the rest.",
  },
];

export default function Manifesto() {
  return (
    <main className="w-full">
      <div className="ml-manifesto__intro">
      <header className="ml-manifesto__head">
        <p className="ml-hero__eyebrow">Manifesto</p>
        <h1 className="ml-manifesto__title ml-motto">
          <span className="sr-only">Miss. Train. Move.</span>
          {/* Each word does its own move, in order: a shot that rattles out, one rep, a sprint that lands. */}
          <span aria-hidden="true">
            <span className="ml-motto__miss">Miss.</span>{" "}
            <span className="ml-motto__train">
              {"Train.".split("").map((c, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {c}
                </span>
              ))}
            </span>{" "}
            <span className="ml-motto__move">
              Move<span className="ml-motto__dot">.</span>
            </span>
          </span>
        </h1>
        <div className="ml-manifesto__lede">
          <p>Ever since I was a kid, I have loved sport. Then I became a designer, and I kept asking myself how I could ever bring the two together.</p>
          <p>
            After months of thinking about it, I found my answer: give something back to the design community. A library
            full of movement, with the spirit of sport in every piece.
          </p>
          <p>
            In sport, the good ones are not the ones who never fail. They fail, learn and keep moving. That is how Move UI
            is built: in public, better after every miss.
          </p>
        </div>
        <p className="ml-manifesto__sign">
          <span className="ml-manifesto__name">José Trave Villalba</span>
          <span>
            Product designer ·{" "}
            <a href="https://josetrave.design" target="_blank" rel="noopener" data-cut="off">josetrave.design</a>
          </span>
        </p>
      </header>

      <figure className="ml-speed ml-photo">
        <Image
          src={runner}
          alt="Seen from above, a runner blurred by speed, with a long shadow stretched across the ground."
          sizes="(min-width: 48rem) 36rem, 100vw"
          placeholder="blur"
          priority
        />
        <figcaption>
          <span>Fig. 01 · Keep moving</span>
          <span>Miss. Train. Move.</span>
        </figcaption>
      </figure>
      </div>

      <section aria-labelledby="believe">
        <h2 id="believe" className="ml-manifesto__label">What I believe</h2>
        <ol className="ml-manifesto__list ml-manifesto__list--big">
          {BELIEFS.map((p, i) => (
            <li key={p.title}>
              <span className="ml-manifesto__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="build">
        <h2 id="build" className="ml-manifesto__label">How every piece is built</h2>
        <ol className="ml-manifesto__list">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <span className="ml-manifesto__num" aria-hidden="true">
                {String(i + 4).padStart(2, "0")}
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="ml-manifesto__end">
        <p className="ml-manifesto__title">Your move.</p>
        <Link href="/#library" className="ml-manifesto__cta">
          Browse the library
        </Link>
      </footer>
    </main>
  );
}
