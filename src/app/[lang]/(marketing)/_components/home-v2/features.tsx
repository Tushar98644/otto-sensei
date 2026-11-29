import { HOME_ANCHORS } from "./context";
import ui from "./ui.module.css";

// Placeholder for builder B: the Every step header and the resume check, line fixer and jobs cards (the jobs card keeps id HOME_ANCHORS.jobs).
export function Features() {
  return (
    <section id={HOME_ANCHORS.features} className={ui.row}>
      <div id={HOME_ANCHORS.jobs} />
    </section>
  );
}
