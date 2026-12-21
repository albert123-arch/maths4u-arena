"use client";

import { useState } from "react";
import { Button } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import styles from "./lesson-formats.module.css";

// Keep reveal state in the lesson so switching layouts never restarts a proof.
export function useWorkedSteps() {
  const [visible, setVisible] = useState<Record<string,number>>({});
  return function working(key: string, lines: readonly (readonly [string, string])[]) {
    const count = visible[key] ?? 1;
    const select = (n: number) => setVisible(old=>({...old,[key]:n}));
    return <>
      <ol className={styles.working} aria-live="polite">
        {lines.slice(0,count).map(([text,tex])=><li key={tex}><p>{text}</p><M tex={tex}/></li>)}
      </ol>
      <div className={styles.actions}>
        <Button disabled={count===lines.length} onClick={()=>select(count+1)}>Next step</Button>
        <Button disabled={count===lines.length} onClick={()=>select(lines.length)}>Show all steps</Button>
        <Button variant="text" onClick={()=>select(1)}>Replay example</Button>
      </div>
    </>;
  };
}
