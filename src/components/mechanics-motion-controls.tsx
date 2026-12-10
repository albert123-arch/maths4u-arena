"use client";

import { useEffect, useId, useState } from "react";
import { Button, Select } from "./controls";
import { MotionTrack, type Track } from "./mechanics-lab-diagrams";

export type PhaseTrack = Omit<Track, "at"> & { at(time: number): ReturnType<Track["at"]> & { phase: string } };
type LabMotion = { track: PhaseTrack; other?: PhaseTrack; event?: number; stop?: number };
const format = (value: number) => Number(value.toPrecision(4)).toString();

export function MotionControls({ result }: { result: LabMotion }) {
  const id = useId();
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [graph, setGraph] = useState<"position" | "velocity" | "acceleration">("velocity");
  const { duration } = result.track;
  useEffect(() => {
    if (!playing || time >= duration) return;
    const timer = window.setTimeout(() => setTime(value => Math.min(value + duration / 100, duration)), 45);
    return () => window.clearTimeout(timer);
  }, [playing, time, duration]);
  const [body, setBody] = useState("a");
  const current = body === "b" ? result.other ?? result.track : result.track;
  const sample = current.at(time);
  const jump = (time: number) => { setPlaying(false); setTime(time); };
  return <>
    <label htmlFor={id + "time"}>Fraction of motion</label>
    <input id={id + "time"} type="range" min="0" max="1" step="0.01" value={time / duration}
      onChange={event => jump(Number(event.target.value) * duration)} />
    <p><Button type="button" onClick={() => { if (time >= duration) setTime(0); setPlaying(true); }}>Play</Button>{" "}
      <Button type="button" onClick={() => setPlaying(false)}>Pause</Button>{" "}
      {result.event !== undefined && <Button type="button" onClick={() => jump(result.event!)}>Show phase boundary</Button>}{" "}
      {result.stop !== undefined && Number.isFinite(result.stop) && <Button type="button" onClick={() => jump(result.stop!)}>Show first rest</Button>}</p>
    <label htmlFor={id + "graph"}>Graph</label>
    <Select id={id + "graph"} value={graph} onChange={event => setGraph(event.target.value as typeof graph)}>
      <option value="position">Displacement</option><option value="velocity">Velocity</option><option value="acceleration">Acceleration</option>
    </Select>
    {result.other && <p><label htmlFor={id + "body"}>Particle shown</label>{" "}
      <Select id={id + "body"} value={body} onChange={event => setBody(event.target.value)}>
        <option value="a">Particle A</option><option value="b">Particle B</option>
      </Select></p>}
    <MotionTrack track={current} time={time} graph={graph} eventTime={result.event} stopTime={result.stop} />
    <p role="status">{sample.phase} · {format(time)} s · {format(sample.position)} m · {format(sample.velocity)} m/s · {format(sample.acceleration)} m/s²</p>
  </>;
}
