import "./spike.css";

/**
 * Spike (volleyball): call after an item has moved to another list, with the rect it had before the move.
 * Sets the jump distance (--dx, --dy, and --_tilt for the side it is hit to) and plays the spike.
 *
 *   const from = el.getBoundingClientRect();   // before the move
 *   ...move it (re-render)...
 *   spike(newEl, from);                         // in a layout effect
 */
export function spike(el: HTMLElement, from: DOMRect) {
  const to = el.getBoundingClientRect();
  const dx = from.left - to.left, dy = from.top - to.top;
  el.style.setProperty("--dx", `${dx}px`);
  el.style.setProperty("--dy", `${dy}px`);
  el.style.setProperty("--_tilt", dx > 0 ? "1" : "-1");
  el.classList.add("ml-spike");
  el.removeAttribute("data-spike");
  void el.offsetWidth; // restart if it was mid-flight
  el.setAttribute("data-spike", "");
  el.addEventListener("animationend", () => el.removeAttribute("data-spike"), { once: true });
}
