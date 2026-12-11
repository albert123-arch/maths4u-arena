"use client";

import { useId, useState } from "react";
import { Button, Input, Select } from "./controls";
import { InteractiveExplorer } from "./interactive-explorer";
import { renderToString } from "katex";

const examples = [
  { id: "one", label: "Leading coefficient 1", a: 1, twiceSide: 6, c: 2 },
  { id: "three", label: "Leading coefficient 3", a: 3, twiceSide: 4, c: 7 },
  { id: "negative", label: "Leading coefficient −2", a: -2, twiceSide: 3, c: 2.5 },
] as const;

function Formula({ expression }: { expression: string }) {
  return <span dangerouslySetInnerHTML={{ __html: renderToString(expression) }} />;
}

function signed(value: number) {
  return value === 0 ? "" : value > 0 ? "+" + value : String(value);
}

function SquareParts({ twiceSide, selected }: { twiceSide: number; selected: number | null }) {
  const edge = 105;
  const left = 28;
  const top = 25;
  const right = left + edge;
  const bottom = top + edge;
  const strip = 11 * twiceSide;
  const width = selected === null ? 0 : 11 * selected;
  return <svg viewBox="0 0 256 224" width="256" height="224" role="img"
    aria-label="An x by x square, two equal strips, and a chosen corner tile">
    <rect x={left} y={top} width={edge} height={edge} fill="#d9e9f9" stroke="#315a86" />
    <rect x={right} y={top} width={strip} height={edge} fill="#d7eee4" stroke="#226a50" />
    <rect x={left} y={bottom} width={edge} height={strip} fill="#d7eee4" stroke="#226a50" />
    <rect x={right} y={bottom} width={strip} height={strip} fill="white" stroke="#687582" strokeDasharray="4 3" />
    {width > 0 && <rect x={right} y={bottom} width={width} height={width}
      fill="#f8dfad" fillOpacity={0.82} stroke="#8a530d" />}
    <g textAnchor="middle" fill="#1b2939" fontSize="13">
      <text x={left + edge / 2} y={top + edge / 2}>x²</text>
      <text x={left + edge / 2} y={bottom + strip / 2 + 4}>{twiceSide / 2}x</text>
      <text x={right + strip / 2} y={top + edge / 2}>{twiceSide / 2}x</text>
      {selected !== null && <text x={right + width / 2} y={bottom + width / 2 + 4}>{selected / 2}²</text>}
    </g>
  </svg>;
}

export default function CompletingSquareExplorer() {
  const id = useId();
  const [exampleIndex, setExampleIndex] = useState(0);
  const [side, setSide] = useState("");
  const [constant, setConstant] = useState("");
  const [checked, setChecked] = useState(false);
  const example = examples[exampleIndex];
  const twiceSelected = side === "" ? null : Number(side);
  const selectedLength = (twiceSelected ?? 0) / 2;
  const b = example.a * example.twiceSide;
  const cornerQuality = twiceSelected === example.twiceSide;
  const outside = example.c - example.a * (example.twiceSide / 2) ** 2;
  const constantValid = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(constant.trim());
  const correct = cornerQuality && constantValid && Number(constant) === outside;
  const original = `${example.a === 1 ? "" : example.a}x^2${signed(b)}x${signed(example.c)}`;

  function clear() {
    setSide("");
    setConstant("");
    setChecked(false);
  }

  return <InteractiveExplorer model="completing-square" title="Complete the square without changing its value"
    introduction={<p>Build the missing corner of the square. Then choose the constant outside the brackets so the new expression equals the original for every x.</p>}
    controls={<>
      <label htmlFor={id + "-case"}>Practice case</label>
      <Select id={id + "-case"} value={exampleIndex} onChange={event => { setExampleIndex(Number(event.target.value)); clear(); }}>
        {examples.map((item, index) => <option key={item.id} value={index}>{item.label}</option>)}
      </Select>
      <label htmlFor={id + "-side"}>Side length of the corner</label>
      <Select id={id + "-side"} value={side} onChange={event => { setSide(event.target.value); setChecked(false); }}>
        <option value="">Choose a length</option>
        {[1, 2, 3, 4, 5, 6, 7].map(value => <option key={value} value={value}>{value / 2}</option>)}
      </Select>
      <label htmlFor={id + "-constant"}>Constant outside the square</label>
      <Input id={id + "-constant"} inputMode="decimal" placeholder="Number, including its sign"
        value={constant} onChange={event => { setConstant(event.target.value); setChecked(false); }} />
      <Button type="button" disabled={twiceSelected === null || !constantValid}
        onClick={() => setChecked(true)}>Check equality</Button>
    </>}
    onReset={clear}
    diagram={<SquareParts twiceSide={example.twiceSide} selected={twiceSelected} />}
    results={<>
      <p>Original expression <Formula expression={original} /></p>
      <p>The picture represents the positive lengths inside the brackets. The outside multiplier is {example.a}.</p>
      {twiceSelected !== null && <p>Selected square <Formula expression={`(x+${selectedLength})^2`} /></p>}
      {checked && <div role="status">
        {!cornerQuality ? <p>Try again. The corner must fit the width of both strips.</p>
          : !correct ? <p>The corner fits. Its contribution to the constant is the corner area times {example.a}. What outside constant makes the total equal {example.c}?</p>
          : <p>Correct. <Formula expression={`${original}=${example.a === 1 ? "" : example.a}(x+${selectedLength})^2${signed(outside)}`} /></p>}
      </div>}
    </>} />;
}
