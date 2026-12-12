"use client";

import { useState } from "react";
import { matchesProbability, twoTrials, type Fraction } from "@/lib/pgf-exploration-model";
import { Button, Input } from "./controls";

const format=({n,d}:Fraction)=>d===BigInt(1)?String(n):n+"/"+d;

export function PgfTwoTrials(){
  const [k,setK]=useState(2);
  const [input,setInput]=useState("");
  const [checked,setChecked]=useState(false);
  const {points,mean,variance}=twoTrials(k);
  const correct=checked && matchesProbability(input,points[2].p);
  function choose(v:number){setK(v);setChecked(false);setInput("");}
  return <section className="card stack" data-two-trials>
    <h4>Can both sensors fire?</h4>
    <p>Two independent sensors each record 1 if they fire and 0 otherwise. The first fires with probability 1/2. The second fires with probability {k}/6. Let S be the number that fire.</p>
    <label>Second sensor · successes out of six equally likely outcomes
      <select value={k} onChange={e=>choose(Number(e.target.value))}>{[0,1,2,3,4,5,6].map(v=><option key={v} value={v}>{v}/6</option>)}</select></label>
    <table><caption>Possible totals</caption><thead><tr><th scope="col">First ↓</th><th scope="col">Second off</th><th scope="col">Second on</th></tr></thead>
    <tbody>{[0,1].map(x=><tr key={x}><th scope="row">{x?"On":"Off"}</th>{[0,1].map(y=><td key={y}>S = {x+y}</td>)}</tr>)}</tbody></table>
    <form onSubmit={e=>{e.preventDefault();setChecked(true);}}>
      <label>Find the coefficient of t² in the PGF of S. Enter an exact fraction or decimal.
        <Input value={input} maxLength={16} onChange={e=>{setInput(e.target.value);setChecked(false);}}/></label>
      <Button type="submit" disabled={!input.trim()}>Check coefficient</Button>
      <Button type="button" variant="outline" onClick={()=>choose(2)}>Reset sensors</Button>
    </form>
    <div role="status">{checked && (correct?<div className="stack">
      <p>Correct. Only the bottom right cell gives two successes. Independence lets you multiply the two probabilities. For one success, add the chances of the two different routes.</p>
      <table><caption>Coefficients of the PGF</caption><thead><tr><th scope="col">Power</th><th scope="col">Probability</th></tr></thead>
      <tbody>{points.map(({x,p})=><tr key={x}><th scope="row">{x}</th><td>{format(p)}</td></tr>)}</tbody></table>
      <p>G(1) = 1. The mean G′(1) is {format(mean)}. The variance G″(1) + G′(1) − G′(1)² is {format(variance)}.</p>
      <p>Try 0/6 and 6/6. Which total becomes impossible each time? Why does the probability of exactly one success stay the same?</p>
    </div>:<p>Find the cell with S = 2. Which two events must happen together? Use an exact value.</p>)}</div>
  </section>;
}
