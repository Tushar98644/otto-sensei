import { HOME_ANCHORS } from "./context";
import ui from "./ui.module.css";

// Placeholder for builder C: A day with Otto: header, timeline card and caption.
export function DaySection() {
  return <section id={HOME_ANCHORS.today} className={ui.row} />;
}
