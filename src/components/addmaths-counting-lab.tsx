"use client";

import { useContext, useEffect, useId, useState } from "react";
import { outcomeKey, pairTotal, quotaCases, quotaCount, quotaRows, tileCases, validTileOutcome, type CountingStudio } from "@/lib/addmaths-counting-lab";
import { Button, Input, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { ActorContext } from "./ui";
import styles from "./addmaths-counting-lab.module.css";

function useSavedRows<T>(key: string, validate: (raw: unknown) => raw is T) {
  const [rows, setRows] = useState<T[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let records: T[] = [];
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(raw) && raw.length <= 24 && raw.every(validate)) records = raw;
    } catch { /* The student can still use the workspace without local storage. */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRows(records);
    setReady(true);
  }, [key, validate]);
  useEffect(() => {
    if (ready) try { localStorage.setItem(key, JSON.stringify(rows)); } catch { /* Retain the current draft in memory. */ }
  }, [key, ready, rows]);
  return { rows, setRows, ready };
}

const isTileRow = (row: unknown): row is string => typeof row === "string" && /^[A-F0-7]{1,6}$/.test(row);
const isTile = (item: unknown): item is string => typeof item === "string" && /^[A-F0-7]$/.test(item);
type QuotaRow = { row: number[]; count: number };
function isQuotaRow(record: unknown): record is QuotaRow {
  if (!record || typeof record !== "object" || !("row" in record) || !("count" in record)) return false;
  return Array.isArray(record.row) && record.row.length <= 3 &&
    record.row.every(n => Number.isInteger(n) && n >= 0 && n <= 12) && typeof record.count === "number" &&
    Number.isSafeInteger(record.count) && record.count >= 0;
}

function Tiles({ model, storage }: { model: (typeof tileCases)["outcomes"]["cases"][number]; storage: string }) {
  const [feedback, setFeedback] = useState("");
  const { rows, setRows, ready } = useSavedRows(storage, isTileRow);
  const { rows: slots, setRows: setSlots, ready: slotsReady } = useSavedRows(storage + ".slots", isTile);
  const total = model.all ? pairTotal(model) : 1;
  function store() {
    if (!validTileOutcome(model, slots)) {
      setFeedback("Check each numbered position against the condition in the question.");
      return;
    }
    const row = outcomeKey(model, slots);
    if (rows.includes(row)) {
      setFeedback(model.unordered ? "That selection is already recorded. Swapping the cards leaves the same selection." : "That outcome is already recorded.");
      return;
    }
    setRows(model.all ? [...rows, row] : [row]);
    setSlots([]);
    setFeedback(model.all ? "Outcome recorded. Try another pair or check your list." : "Your arrangement satisfies every condition.");
  }
  return <>
    <p>{model.prompt}</p>
    <div className={styles.actions} role="group" aria-label="Available items">
      {model.pool.map(item => <Button key={item} type="button" variant="outline" disabled={!slotsReady || slots.length >= model.slots || slots.includes(item)}
        onClick={() => { setSlots([...slots, item]); setFeedback(""); }}>{item}</Button>)}
    </div>
    <ol className={styles.slots} aria-label="Positions in this outcome">
      {Array.from({ length: model.slots }, (_, i) => <li key={i}>{slots[i] ?? "Empty"}</li>)}
    </ol>
    <div className={styles.actions}>
      <Button type="button" variant="outline" disabled={!slots.length} onClick={() => { setSlots(slots.slice(0, -1)); setFeedback(""); }}>Undo last item</Button>
      <Button type="button" disabled={!ready || !slotsReady || slots.length !== model.slots} onClick={store}>
        {model.all ? "Record outcome" : "Check arrangement"}
      </Button>
    </div>
    {rows.length > 0 && <ul className={styles.saved} aria-label="Recorded outcomes">
      {rows.map(row => <li key={row}>{[...row].join(" ")}</li>)}
    </ul>}
    <div className={styles.actions}>
      {model.all && <Button type="button" disabled={!ready} variant="outline" onClick={() => setFeedback(rows.length === total
        ? `Your list is complete. It contains ${total} distinct outcomes.` :
        `Your list has ${rows.length} distinct outcomes. Some valid outcomes are still missing.`)}>Check complete list</Button>}
      <Button type="button" disabled={!slots.length && !rows.length} variant="outline"
        onClick={() => { setSlots([]); setRows([]); setFeedback(""); }}>Reset case</Button>
    </div>
    <p role="status">{feedback}</p>
  </>;
}

function QuotaTable({ model, storage }: { model: (typeof quotaCases)["quotas"]["cases"][number]; storage: string }) {
  const labels = "ABC".slice(0, model.groups.length).split("");
  const empty = () => labels.map(() => "");
  const [entry, setEntry] = useState(empty), [count, setCount] = useState("");
  const [feedback, setFeedback] = useState("");
  const { rows, setRows, ready } = useSavedRows(storage, isQuotaRow);
  const cases = quotaRows(model);
  function record() {
    if (entry.some(n => !/^\d+$/.test(n)) || !/^\d+$/.test(count)) {
      setFeedback("Enter whole numbers for each category and for the number of selections.");
      return;
    }
    const row = entry.map(Number), correctCount = quotaCount(model, row);
    if (correctCount === undefined) { setFeedback("That split does not satisfy the group sizes, quotas and team size together."); return; }
    if (rows.some(r => r.row.join(",") === row.join(","))) { setFeedback("That split is already in the table. Include each case once."); return; }
    if (Number(count) !== correctCount) { setFeedback("The split is feasible. Recheck the number of unordered selections from each group."); return; }
    setRows([...rows, { row, count: correctCount }]);
    setEntry(empty());
    setCount("");
    setFeedback("Case recorded.");
  }
  return <>
    <p>{model.prompt}</p>
    <p>Available people: {labels.map((label, i) => label + " has " + model.groups[i]).join(", ")}.</p>
    <form onSubmit={event => { event.preventDefault(); record(); }}>
      <div className={styles.actions}>
        {labels.map((label, i) => <label key={label}>From {label}
          <Input inputMode="numeric" value={entry[i]} maxLength={2}
            onChange={e => setEntry(entry.map((v, j) => i === j ? e.target.value : v))} /></label>)}
        <label>Number of selections<Input inputMode="numeric" value={count} maxLength={6} onChange={e => setCount(e.target.value)} /></label>
      </div>
      <Button type="submit" disabled={!ready}>Add case</Button>
    </form>
    {rows.length > 0 && <div className={styles.table}>
      <table aria-label="Recorded quota cases">
        <thead><tr>{labels.map(label => <th key={label} scope="col">From {label}</th>)}<th scope="col">Count</th><th scope="col">Edit</th></tr></thead>
        <tbody>{rows.map((record, index) => <tr key={record.row.join(",")}>
          {record.row.map((n, i) => <td key={i}>{n}</td>)}<td>{record.count}</td>
          <td><Button type="button" variant="text" aria-label={"Remove case " + (index + 1)}
            onClick={() => { setRows(rows.filter((_, i) => i !== index)); setFeedback(""); }}>Remove</Button></td>
        </tr>)}</tbody>
      </table>
    </div>}
    <div className={styles.actions}>
      <Button type="button" variant="outline" disabled={!ready} onClick={() => setFeedback(rows.length === cases.length
        ? cases.length ? `The table is complete. Total selections: ${rows.reduce((total, r) => total + r.count, 0)}.`
          : "There are no valid cases. The number of possible selections is zero."
        : "Some feasible splits are still missing. Check each possible category count.")}>Check case table</Button>
      <Button type="button" variant="outline" disabled={!rows.length && !entry.some(Boolean) && !count}
        onClick={() => { setEntry(empty()); setCount(""); setRows([]); setFeedback(""); }}>Reset case</Button>
    </div>
    <p role="status">{feedback}</p>
  </>;
}

function ReverseCounting() {
  const id = useId(), [entry, setEntry] = useState("4"), [ordered, setOrdered] = useState(false);
  const n = Number(entry), valid = Number.isInteger(n) && n >= 2 && n <= 12;
  const factor = ordered ? 1 : 2;
  const target = ordered ? 30 : 8;
  const current = n * (n - 1) / factor, next = n * (n + 1) / factor;
  return <InteractiveExplorer model="reverse-count" title="Can a group size give the reported count?"
    introduction={<p>Choose the counting rule. Try two consecutive group sizes and predict whether a size can give the target exactly.</p>}
    controls={<>
      <label htmlFor={id + "-mode"}>Counting rule</label>
      <Select id={id + "-mode"} value={ordered ? "ordered" : "unordered"} onChange={e => setOrdered(e.target.value === "ordered")}>
        <option value="unordered">Unordered pairs, target 8</option><option value="ordered">Ordered assignments, target 30</option>
      </Select>
      <ExplorerRange id={id + "-size"} parameter="n" label="Group size n" min={2} max={12} step={1} value={entry} onChange={(_, value) => setEntry(value)} />
    </>}
    onReset={() => { setEntry("4"); setOrdered(false); }}
    results={<div role="status">{valid ? <>
      <p>Group size {n} gives {current}. The next size, {n + 1}, gives {next}.</p>
      {current === target && <p>This group size gives the target exactly.</p>}
      {current < target && next > target && <p>The count jumps across the target between consecutive group sizes.</p>}
    </> : <p>Choose a whole group size from 2 to 12.</p>}</div>}
  />;
}

export default function AddmathsCountingLab({ studio }: { studio: CountingStudio }) {
  const actor = useContext(ActorContext), [index, setIndex] = useState(0);
  const titleId = useId(), caseId = titleId + "-case";
  if (studio === "reverse") return <ReverseCounting />;
  const quota = studio === "quotas" || studio === "cases" ? quotaCases[studio] : undefined;
  const tiles = studio === "outcomes" || studio === "digits" || studio === "arrangements" ? tileCases[studio] : undefined;
  const config = quota ?? tiles!;
  const storage = `arena.counting.v1.${actor?.id ?? "guest"}.${studio}.${index}`;
  return <section className="card" aria-labelledby={titleId}>
    <h3 id={titleId}>{config.title}</h3>
    <label htmlFor={caseId}>Case</label>{" "}
    <Select id={caseId} value={index} onChange={event => setIndex(Number(event.target.value))}>
      {config.cases.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
    </Select>
    {quota ? <QuotaTable key={storage} model={quota.cases[index]} storage={storage} /> :
      <Tiles key={storage} model={tiles!.cases[index]} storage={storage} />}
  </section>;
}
