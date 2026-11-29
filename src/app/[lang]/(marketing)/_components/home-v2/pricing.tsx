import { HOME_ANCHORS } from "./context";
import ui from "./ui.module.css";

// Placeholder for builder C: the pricing head, the three plans and the price notes.
export function HomePricing() {
  return <section id={HOME_ANCHORS.pricing} className={ui.row} />;
}
