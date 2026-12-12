import type { StudyCheck } from "@/lib/study-lesson-model";
import styles from "./stage-seven-symmetry.module.css";

type Figure = Extract<StudyCheck["workspace"], { kind: "symmetry" }>["figure"];
const descriptions = {
  fold: "Rectangle ABCD, 6 cm across and 4 cm high. A is top left, B top right, C bottom right and D bottom left. Diagonal AC is drawn.",
  badges: "Two wide diamonds. On the left badge the dot is above and left of centre and the bar is on the right. On the other badge the dot is below and right of centre and the bar is on the left.",
  flag: "A sloping flag on a grid. Its top edge extends two squares left of the vertical fold and four right. Its bottom edge extends four left and two right.",
  kite: "A diamond wider in its upper half. Its left and right corners are level and equally far from O. One spot lies directly above O.",
};

const pattern = [2, 5, 6, 7];
const squareName = (cell: number) => "Row " + (1 + Math.floor((cell - 1) / 3)) + ", column " + (1 + (cell - 1) % 3);
const mirror = (cell: number) => cell + 2 - 2 * ((cell - 1) % 3);

export function SymmetryFigure({ figure, reveal, value, disabled, change }: {
  figure: Figure; reveal: boolean; value: string; disabled: boolean; change: (value: string) => void;
}) {
  if (figure === "tiles") {
    const marked = value ? value.split(",").map(Number) : [];
    return <div className={styles.mosaic}>
      <div role="img" aria-label="Left pattern, counting from the left. Top row middle. Middle row middle and right. Bottom row left.">
        {Array.from({ length: 9 }, (_, i) => <span key={i}>{pattern.includes(i + 1) && "●"}</span>)}
      </div>
      <div role="group" aria-label="Right half. Count columns from the mirror.">
        {Array.from({ length: 9 }, (_, i) => {
          const cell = i + 1, selected = marked.includes(cell);
          const correction = reveal && selected !== pattern.includes(mirror(cell));
          const note = correction ? selected ? "Remove" : "Add" : "";
          return <button key={cell} type="button" disabled={disabled} aria-pressed={selected}
            aria-label={[squareName(cell), note].filter(Boolean).join(". ")}
            onClick={() => change((selected ? marked.filter(n => n !== cell) : [...marked, cell]).join(","))}>
            {correction ? <strong>{selected ? "×" : "+"}</strong> : selected && "●"}
          </button>;
        })}
      </div>
    </div>;
  }

  const explanation = {
    fold: "The folded corner B′ misses D. The midpoint of BD is the centre of a half turn.",
    badges: "The dotted outline of the original marks on the second badge shows their starting positions.",
    flag: "The reflected corner falls two squares short of the right corner.",
    kite: "The vertical fold passes through the spot. After a half turn the spot is below O.",
  };
  return <svg className={styles.figure} viewBox={figure === "fold" ? "0 0 320 226" : "0 0 320 166"}
    role="img" aria-label={descriptions[figure] + (reveal ? " " + explanation[figure] : "")}
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {figure === "fold" && <>
      <path d="M70 34H250V154H70Z" className={styles.shape} />
      <path d="M70 34 250 154" strokeDasharray="7 4" />
      <g className={styles.labels}>
        <text x="55" y="32">A</text><text x="264" y="32">B</text>
        <text x="264" y="169">C</text><text x="54" y="169">D</text>
        <text x="160" y="23">6 cm</text><text x="35" y="100">4 cm</text>
      </g>
      {reveal && <>
        {/* Reflect (6,0) in the line through (0,0) and (6,4), at 30 pixels per cm. */}
        <path d={`M70 34 L${70 + 900/13} ${34 + 2160/13} L250 154`} className={styles.trace} />
        <path d={`M70 154 L${70 + 900/13} ${34 + 2160/13}`} strokeWidth="4" strokeDasharray="3 4" />
        <path d="M250 34 70 154" strokeDasharray="2 5" />
        <circle cx="160" cy="94" r="4" fill="currentColor" />
        <g className={styles.labels}><text x="141" y="220">B′</text><text x="85" y="199">gap</text></g>
      </>}
    </>}
    {figure === "badges" && <>
      {[80, 240].map(x => <path key={x} d={`M${x} 36l74 47 -74 47 -74 -47Z`} className={styles.shape} />)}
      <g fill="currentColor" stroke="none">
        <circle cx="60" cy="69" r="7" /><rect x="109" y="70" width="8" height="26" />
        <circle cx="260" cy="97" r="7" /><rect x="203" y="70" width="8" height="26" />
      </g>
      {reveal && <g strokeDasharray="3 2">
        <circle cx="220" cy="69" r="7" /><rect x="269" y="70" width="8" height="26" />
        <path d="M220 69 260 97M207 83H273" />
      </g>}
    </>}
    {figure === "flag" && <>
      <path d="M100 23H280L220 143H40Z" className={styles.shape} />
      <g opacity=".45" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${40 + i*30} 23v120`} />)}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M40 ${23 + i*30}h240`} />)}
      </g>
      <path d="M160 6V160" strokeDasharray="6 4" strokeWidth="3" />
      {reveal && <>
        <path d="M160 23H220L280 143H160" className={styles.trace} />
        <circle cx="220" cy="23" r="5" fill="currentColor" />
        <path d="M220 17V9H280V17" />
      </>}
    </>}
    {figure === "kite" && <>
      <path d="M160 6 259 65 160 160 61 65Z" className={styles.shape} />
      <circle cx="160" cy="39" r="9" fill="currentColor" />
      <path d="M155 65H165M160 60V70" />
      <text className={styles.labels} x="179" y="72">O</text>
      {reveal && <g strokeDasharray="4 3"><path d="M160 5V161" /><circle cx="160" cy="91" r="9" /></g>}
    </>}
  </svg>;
}
