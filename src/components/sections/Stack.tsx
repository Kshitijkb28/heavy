import clsx from "clsx";
import { skills } from "@/data/resume";
import { SectionHeading } from "./SectionHeading";
import styles from "./sections.module.css";

/**
 * t = 4. Seven rows, one per skill group (39 chips, each skill once, as on the résumé). Each row is
 * `li[data-row-index="0…6"]` inside `[data-stack-rows]`; U4's ladder of seven tubes on the right wall has one tube per
 * row, top = Languages (the rows outgrow one viewport, so the ladder stands beside them rather than level with each).
 */
export function Stack() {
  return (
    <section id="stack" data-section="stack" aria-labelledby="stack-title" className={clsx("section", styles.stack, styles.split)}>
      <div className={clsx("ink-well", styles.colLeft, styles.stackCol)}>
        <SectionHeading id="stack" />
        <ol className={styles.rows} data-stack-rows="">
          {skills.map((group, i) => (
            <li key={group.id} className={styles.rowItem} data-row-index={i} data-skill={group.id}>
              <h3 className={styles.rowLabel}>
                <span className={clsx("mono", styles.rowIndex)}>{String(i + 1).padStart(2, "0")}</span>
                {group.label}
              </h3>
              <ul className={styles.tags} aria-label={`${group.label} tools`}>
                {group.items.map((item, j) => (
                  <li key={`${item}-${j}`} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
