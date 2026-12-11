"use client";

import { useContext, useEffect, useId, useState, type PointerEvent } from "react";
import { circleRelations, circleStudios, distance, gradeConstruction, type CircleStudio, type Given, type Point, type Shape, type Tool } from "@/lib/circle-construction";
import { Button, Input, Select } from "./controls";
import { ActorContext, MathContent } from "./ui";
import styles from "./circle-construction.module.css";

type Anchor = [string, string];
type Mark = { type: Tool; anchors: Anchor[] };
const tools: Record<Tool, string> = { point: "Point", line: "Line", circle: "Circle", segment: "Segment" };
const initial = { done: [] as Mark[], undone: [] as Mark[], first: null as Anchor | null, relation: "", tool: "point" as Tool };
type Draft = typeof initial;
const coordinateLimit = 30;
const maxMarks = 12;

function coordinate(raw: string) {
  const value = raw.trim().replaceAll("−", "-");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?\d+(?:\.\d*)?)?$/.test(value)) return NaN;
  const [n, d = "1"] = value.split("/");
  const parsed = Number(n) / Number(d);
  return Math.abs(parsed) <= coordinateLimit ? parsed : NaN;
}

const point = (anchor: Anchor): Point => [coordinate(anchor[0]), coordinate(anchor[1])];
const asShape = ({ type, anchors }: Mark): Shape => type === "point" ?
  { type, a: point(anchors[0]) } : { type, a: point(anchors[0]), b: point(anchors[1]) };
const isAnchor = (v: unknown): v is Anchor => Array.isArray(v) && v.length === 2 &&
  v.every(raw => typeof raw === "string" && raw.length <= 24 && Number.isFinite(coordinate(raw)));
const isMarks = (arr: unknown): arr is Mark[] => Array.isArray(arr) && arr.length <= maxMarks &&
  arr.every(v => v && typeof v.type === "string" && Object.hasOwn(tools, v.type) && Array.isArray(v.anchors) &&
    v.anchors.length === (v.type === "point" ? 1 : 2) && v.anchors.every(isAnchor));

function readDraft(storage: string): Draft {
  try {
    const draft = JSON.parse(localStorage.getItem(storage) ?? "null") as Draft | null;
    if (draft && isMarks(draft.done) && isMarks(draft.undone)) return {
      done: draft.done,
      undone: draft.undone,
      first: isAnchor(draft.first) ? draft.first : null,
      relation: typeof draft.relation === "string" && Object.hasOwn(circleRelations, draft.relation) ? draft.relation : "",
      tool: typeof draft.tool === "string" && Object.hasOwn(tools, draft.tool) ? draft.tool : "point",
    };
  } catch { /* An invalid or unavailable local draft leaves the new drawing empty. */ }
  return initial;
}

const showAnchor = (anchor: Anchor) => "(" + anchor.join(", ") + ")";

function ShapePlot({ shape, given = false }: { shape: Given; given?: boolean }) {
  const { a, type, label } = shape;
  if (type === "point") return <g className={given ? styles.given : styles.mark}>
    <circle cx={a[0]} cy={-a[1]} r={0.12} fill="currentColor" />
    {label && <text x={a[0] + 0.18} y={-a[1] - 0.2}>{label}</text>}
  </g>;
  const b = shape.b;
  const length = distance(a, b);
  const dx = type === "line" ? (b[0] - a[0]) / length * 60 : 0;
  const dy = type === "line" ? (b[1] - a[1]) / length * 60 : 0;
  return <g className={given ? styles.given : styles.mark} fill="none" stroke="currentColor">
    {type === "circle" ? <circle cx={a[0]} cy={-a[1]} r={length} vectorEffect="non-scaling-stroke" /> :
      <line x1={a[0] - dx} y1={-a[1] + dy} x2={b[0] + dx} y2={-b[1] - dy} vectorEffect="non-scaling-stroke" />}
  </g>;
}

function ConstructionCase({ definition, storage }: {
  definition: (typeof circleStudios)[CircleStudio]["cases"][number]; storage: string;
}) {
  const [draft, setDraft] = useState(initial);
  const [ready, setReady] = useState(false);
  const { tool } = draft;
  const [x, setX] = useState(""), [y, setY] = useState("");
  const [feedback, setFeedback] = useState(""), [correct, setCorrect] = useState(false);
  const [view, setView] = useState({ x: 0, y: 0, radius: 10 });
  useEffect(() => {
    // The drawing depends on browser storage, which is unavailable during server rendering.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(readDraft(storage));
    setReady(true);
  }, [storage]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storage, JSON.stringify(draft)); }
    catch { /* The drawing is usable for the current page when storage is unavailable. */ }
  }, [draft, ready, storage]);

  function update(next: Draft) {
    setDraft(next);
    setFeedback("");
    setCorrect(false);
  }

  function addAnchor(anchor: Anchor) {
    if (!isAnchor(anchor)) {
      setFeedback("Enter each coordinate as a number or fraction between −30 and 30.");
      return;
    }
    if (draft.done.length >= maxMarks) {
      setFeedback("Remove an object before adding another one.");
      return;
    }
    if (tool !== "point" && !draft.first) {
      update({ ...draft, first: anchor });
      return;
    }
    if (draft.first && tool !== "point" && distance(point(draft.first), point(anchor)) < 0.05) {
      setFeedback("Choose a second anchor at a different position.");
      return;
    }
    const anchors = tool === "point" || !draft.first ? [anchor] : [draft.first, anchor];
    update({ ...draft, first: null, undone: [], done: [...draft.done, { type: tool, anchors }] });
  }

  function placeOnGrid(event: PointerEvent<SVGSVGElement>) {
    if (!ready || !event.isPrimary || event.button !== 0) return;
    const svg = event.currentTarget, matrix = svg.getScreenCTM();
    if (!matrix) return;
    const cursor = svg.createSVGPoint();
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    const local = cursor.matrixTransform(matrix.inverse());
    addAnchor([String(Math.round(2 * local.x) / 2), String(Math.round(-2 * local.y) / 2)]);
  }

  function check() {
    const drawing = gradeConstruction(draft.done.map(asShape), definition.goal);
    const message = draft.first ? "Complete the object that is in progress, or cancel its first anchor." :
      definition.classification && !draft.relation ? "Choose a relationship before checking." :
      definition.classification && draft.relation !== definition.classification ? "Recheck the distance between the centres and compare it with both radius bounds." : drawing;
    setCorrect(!message);
    setFeedback(message ?? "Your construction matches the conditions.");
  }

  function undo() {
    const last = draft.done.at(-1);
    if (draft.first) update({ ...draft, first: null });
    else if (last) update({ ...draft, done: draft.done.slice(0, -1), undone: [...draft.undone, last] });
  }

  function redo() {
    const last = draft.undone.at(-1);
    if (last) update({ ...draft, done: [...draft.done, last], undone: draft.undone.slice(0, -1), first: null });
  }

  const ranks = Array.from({ length: 41 }, (_, i) => i - 20);
  const clip = useId();
  const prompt = definition.prompt.replace(/\$\s*(.+?)\s*\$/g, (_match, tex: string) => "\\(" + tex + "\\)");
  const activeHint = tool === "point" ? "Choose its position." :
    tool === "circle" ? draft.first ? "Choose a point on the circumference." : "Choose the centre first." :
    draft.first ? "Choose the second point." : "Choose the first of two points.";
  return <div>
    <MathContent html={"<p>" + prompt + "</p>"} />
    {definition.classification && <label>
      Relationship
      <Select value={draft.relation} onChange={event => update({ ...draft, relation: event.target.value })} disabled={!ready}>
        <option value="">Choose the relationship</option>
        {Object.entries(circleRelations).map(([value, title]) => <option key={value} value={value}>{title}</option>)}
      </Select>
    </label>}
    <div className={styles.layout}>
      <div>
        <div className={styles.toolbar} aria-label="Construction tools" role="group">
          {Object.entries(tools).map(([key, title]) => <Button key={key} type="button" variant={tool === key ? "primary" : "outline"}
            aria-pressed={tool === key} disabled={!ready} onClick={() => {
              if (tool !== key) update({ ...draft, tool: key as Tool, first: null });
            }}>{title}</Button>)}
        </div>
        <p>{activeHint} Select the grid or enter coordinates.</p>
        <svg className={styles.grid} role="img" aria-label="Construction grid with equal coordinate scales"
          viewBox={`${view.x - view.radius} ${-view.y - view.radius} ${2 * view.radius} ${2 * view.radius}`} onPointerDown={placeOnGrid}>
          <defs><clipPath id={clip}><rect x={view.x - view.radius} y={-view.y - view.radius} width={2 * view.radius} height={2 * view.radius} /></clipPath></defs>
          <g clipPath={`url(#${clip})`}>
            {ranks.map(i => <path key={i} d={`M-30 ${i}H30 M${i} -30V30`} className={i === 0 ? styles.axes : styles.gridLine} vectorEffect="non-scaling-stroke" />)}
            {ranks.filter(i => i !== 0 && i % 2 === 0).map(i => <g key={i} className={styles.axisLabels}>
              <text x={i + 0.06} y={0.55}>{i}</text><text x={0.17} y={-i - 0.12}>{i}</text>
            </g>)}
            <g className={styles.axisLabels}><text x={view.x + view.radius - .5} y={-.25}>x</text><text x={.22} y={-view.y - view.radius + .5}>y</text></g>
            {definition.given.map((shape, i) => <ShapePlot key={i} shape={shape} given />)}
            {draft.done.map((mark, i) => <ShapePlot key={i} shape={asShape(mark)} />)}
            {draft.first && <ShapePlot shape={{ type: "point", a: point(draft.first), label: "1" }} />}
          </g>
        </svg>
      </div>
      <div>
        <form onSubmit={event => {
          event.preventDefault();
          addAnchor([x, y]);
          if (isAnchor([x, y])) { setX(""); setY(""); }
        }}>
          <div className={styles.toolbar}>
            <label>x-coordinate<Input value={x} maxLength={24} required onChange={event => setX(event.target.value)} /></label>
            <label>y-coordinate<Input value={y} maxLength={24} required onChange={event => setY(event.target.value)} /></label>
          </div>
          <Button type="submit" variant="outline" disabled={!ready}>Use coordinates</Button>
        </form>
        {draft.first && <p>First anchor {showAnchor(draft.first)} <Button type="button" variant="text" onClick={undo}>Cancel</Button></p>}
        {draft.done.length > 0 && <ol className={styles.objects} aria-label="Your construction objects">
          {draft.done.map(({ type, anchors }, i) => <li key={i}>
            {tools[type]} {anchors.map(showAnchor).join(" → ")}
            <Button type="button" variant="text" aria-label={`Remove ${tools[type].toLowerCase()} ${i + 1}`}
              onClick={() => update({ ...draft, done: draft.done.filter((_, j) => j !== i), undone: [] })}>Remove</Button>
          </li>)}
        </ol>}
        <div className={styles.toolbar}>
          <Button type="button" variant="outline" disabled={!draft.done.length && !draft.first} onClick={undo}>Undo</Button>
          <Button type="button" variant="outline" disabled={!draft.undone.length || !!draft.first} onClick={redo}>Redo</Button>
          <Button type="button" variant="outline" disabled={!ready} onClick={() => update(initial)}>Reset drawing</Button>
        </div>
        <details>
          <summary>Adjust the grid view</summary>
          <div className={styles.toolbar}>
            <Button type="button" variant="outline" disabled={view.radius <= 4} onClick={() => setView({ ...view, radius: view.radius - 2 })}>Zoom in</Button>
            <Button type="button" variant="outline" disabled={view.radius >= 14} onClick={() => setView({ ...view, radius: view.radius + 2 })}>Zoom out</Button>
            <Button type="button" variant="outline" disabled={view.x <= -10} onClick={() => setView({ ...view, x: view.x - 2 })}>Pan left</Button>
            <Button type="button" variant="outline" disabled={view.x >= 10} onClick={() => setView({ ...view, x: view.x + 2 })}>Pan right</Button>
            <Button type="button" variant="outline" disabled={view.y <= -10} onClick={() => setView({ ...view, y: view.y - 2 })}>Pan down</Button>
            <Button type="button" variant="outline" disabled={view.y >= 10} onClick={() => setView({ ...view, y: view.y + 2 })}>Pan up</Button>
          </div>
        </details>
      </div>
    </div>
    <div className={styles.toolbar}><Button type="button" disabled={!ready} onClick={check}>Check construction</Button></div>
    <div role="status">{feedback}{correct && <p>{definition.reasoning}</p>}</div>
  </div>;
}

export default function CircleConstruction({ studio }: { studio: CircleStudio }) {
  const { title, cases } = circleStudios[studio], actor = useContext(ActorContext);
  const [index, setIndex] = useState(0), id = useId();
  const selectId = id + "-case";
  const storage = `arena.circle-construction.v1.${actor?.id ?? "guest"}.${studio}.${index}`;
  return <section className="card" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    <label htmlFor={selectId}>Case</label>{" "}
    <Select id={selectId} value={index} onChange={event => setIndex(Number(event.target.value))}>
      {cases.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
    </Select>
    <ConstructionCase key={storage} definition={cases[index]} storage={storage} />
  </section>;
}
