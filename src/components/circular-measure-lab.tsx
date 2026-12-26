"use client";

import { useContext, useEffect, useId, useState } from "react";
import { circularMeasureCases, circularSectorDrawing, gradeCircularMeasure, type CircularMeasureMode } from "@/lib/circular-measure-lab";
import { Button, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { ActorContext } from "./ui";
import styles from "./circular-measure-lab.module.css";

type Definition = (typeof circularMeasureCases)[CircularMeasureMode]["cases"][number];
type Draft = { selected: string[]; terms: Record<string, number> };
const initial: Draft = { selected: [], terms: {} };

function readDraft(storage: string, model: Definition): Draft {
  try {
    const value = JSON.parse(localStorage.getItem(storage) ?? "null") as Partial<Draft> | null;
    if (!value) return initial;
    const selected = model.edges.filter(edge => Array.isArray(value.selected) && value.selected.includes(edge.id)).map(edge => edge.id);
    const terms = Object.fromEntries(model.regions.map(r => [r.id, Number(value.terms?.[r.id] ?? 0)])
      .filter(([, v]) => v === -1 || v === 1));
    return { selected, terms };
  } catch { return initial; }
}

function CircularMeasureCase({ definition, storage }: { definition: Definition; storage: string }) {
  const [draft, setDraft] = useState(initial);
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [correct, setCorrect] = useState(false);
  useEffect(() => {
    // Restore the browser-only drawing after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(readDraft(storage, definition));
    setReady(true);
  }, [storage, definition]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storage, JSON.stringify(draft)); } catch { /* Current work remains visible on the page. */ }
  }, [draft, ready, storage]);

  function update(next: Draft) {
    setDraft(next);
    setFeedback("");
    setCorrect(false);
  }
  function toggle(id: string) {
    if (!ready) return;
    const selected = draft.selected.includes(id) ? draft.selected.filter(edge => edge !== id) : [...draft.selected, id];
    update({ ...draft, selected });
  }
  function check() {
    const message = gradeCircularMeasure(definition, draft.selected, draft.terms);
    setCorrect(!message);
    setFeedback(message ?? (definition.regions.length
      ? "Your boundary and area choices match the shaded region."
      : "Your boundary matches the shaded region."));
  }

  const area = definition.regions.filter(r => draft.terms[r.id]).map(({ id, label }, index) =>
    (draft.terms[id] === -1 ? " − " : index ? " + " : "") + label).join("").trim();
  return <>
    <p>{definition.prompt}</p>
    <div className={styles.layout}>
      <svg viewBox="-9 -7 18 14" className={styles.figure} role="img" aria-label={definition.name + " diagram"}>
        <g transform="scale(1 -1)">
          <path d={definition.drawing} className={styles.region} fillRule="evenodd" />
          {definition.edges.map((edge, index) => <path key={edge.id} d={edge.path} data-selected={draft.selected.includes(edge.id)}
            className={styles.edge} aria-hidden="true" onClick={() => toggle(edge.id)}>
            <title>{(index + 1) + ". " + edge.label}</title>
          </path>)}
        </g>
      </svg>
      <fieldset className={styles.edges} disabled={!ready}>
        <legend>Boundary edges</legend>
        {definition.edges.map(edge => <label key={edge.id}>
          <input type="checkbox" checked={draft.selected.includes(edge.id)} onChange={() => toggle(edge.id)} /> {edge.label}
        </label>)}
      </fieldset>
    </div>
    {definition.regions.length > 0 && <fieldset className={styles.regions} disabled={!ready}>
      <legend>Area decomposition</legend>
      {definition.regions.map(r => <label key={r.id}>
        {r.label}
        <Select aria-label={r.label} value={draft.terms[r.id] ?? 0} onChange={event =>
          update({ ...draft, terms: { ...draft.terms, [r.id]: Number(event.target.value) } })}>
          <option value={0}>Leave out</option><option value={1}>Add</option><option value={-1}>Subtract</option>
        </Select>
      </label>)}
      <p aria-live="polite">{area || "Choose regions to build the area."}</p>
    </fieldset>}
    <div className={styles.actions}>
      <Button type="button" disabled={!ready} onClick={check}>Check region</Button>
      <Button type="button" variant="outline" disabled={!ready} onClick={() => update(initial)}>Reset choices</Button>
    </div>
    <div role="status">{feedback}{correct && <p>{definition.explanation}</p>}</div>
  </>;
}

function BoundaryLab({ mode }: { mode: CircularMeasureMode }) {
  const choice = circularMeasureCases[mode], [index, setIndex] = useState(0);
  const { title, cases } = choice, definition = cases[index];
  const id = useId(), selectId = id + "-case";
  const actor = useContext(ActorContext);
  const storage = `arena.circular-measure.v1.${actor?.id ?? "guest"}.${mode}.${definition.id}`;
  return <section className="card" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    <label htmlFor={selectId}>Case</label>{" "}
    <Select id={selectId} value={index} onChange={event => setIndex(Number(event.target.value))}>
      {cases.map(({ id, name }, i) => <option key={id} value={i}>{name}</option>)}
    </Select>
    <CircularMeasureCase key={storage} definition={definition} storage={storage} />
  </section>;
}

const initialSector = { radius: "4", sweep: "2" };
function SectorSizeExplorer() {
  const id = useId(), [values, setValues] = useState(initialSector);
  const radius = Number(values.radius), sweep = Number(values.sweep);
  const valid = radius >= 2 && radius <= 7 && sweep >= .5 && sweep <= 6;
  const perimeter = radius * (2 + sweep), area = radius ** 2 * sweep / 2;
  const outline = valid ? circularSectorDrawing(radius, sweep) : "";
  const change = (key: string, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  return <InteractiveExplorer model="inverse-sector" title="Find two sectors of the same area and perimeter"
    introduction={<p>Predict whether perimeter 18 cm and area 18 cm² uniquely determine a sector. Then use both controls to look for different designs.</p>}
    controls={<>
      <ExplorerRange id={id + "-radius"} parameter="radius" label="Radius (cm)" min={2} max={7} step={.5} value={values.radius} onChange={change} />
      <ExplorerRange id={id + "-sweep"} parameter="sweep" label="Central angle (rad)" min={.5} max={6} step={.25} value={values.sweep} onChange={change} />
    </>}
    onReset={() => setValues(initialSector)}
    diagram={valid && <svg viewBox="-8 -8 16 16" role="img" aria-label="Sector drawn from the chosen radius and sweep">
      <g transform="scale(1 -1)"><path className={styles.region} d={outline} />
        <path className={styles.edge} d={outline} />
      </g>
    </svg>}
    results={<div role="status">{valid ? <>
      <p>Perimeter {Number(perimeter.toFixed(2))} cm. Area {Number(area.toFixed(2))} cm².</p>
      {perimeter === 18 && area === 18 && <p>Both measurements match. The sector is {sweep < Math.PI ? "minor" : "reflex"}.</p>}
    </> : <p>Use a radius from 2 to 7 cm and an angle from 0.5 to 6 radians.</p>}</div>}
    prompt="Can a different radius give both measurements? Do the two sectors lie on the same side of a half-turn?"
  />;
}

export default function CircularMeasureLab({ mode }: { mode: CircularMeasureMode | "inverse" }) {
  return mode === "inverse" ? <SectorSizeExplorer /> : <BoundaryLab mode={mode} />;
}
