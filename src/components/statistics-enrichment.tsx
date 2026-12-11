"use client";

/* eslint-disable react-hooks/set-state-in-effect -- Restore local drafts for the active learner. */
import { useContext, useEffect, useState } from "react";
import { readStatisticsDraft, type StatisticsChart } from "@/lib/igcse-statistics-chart";
import { StatisticsChartInput } from "./statistics-chart-input";
import { Button } from "./controls";
import { ActorContext, api, ErrorNotice, MathContent } from "./ui";
import { useView } from "./view-state";

export type StatisticsEnrichmentItem={id:string;title:string;prompt:string;chart:StatisticsChart};

function Exercise({item}:{item:StatisticsEnrichmentItem}) {
  const actor=useContext(ActorContext), lens=useView();
  const [draft,setDraft]=useState(""),[feedback,setFeedback]=useState(""),[solution,setSolution]=useState(""),[busy,setBusy]=useState(false);
  const [error,setError]=useState<unknown>(null);
  const key=`arena.statistics.enrichment.1.1.0.${actor?.id??"guest"}.${item.id}`;
  useEffect(()=>{
    setDraft("");setFeedback("");setSolution("");
    if(lens) return;
    try {
      const saved=localStorage.getItem(key)??"";
      if(readStatisticsDraft(saved)) setDraft(saved);
    } catch { /* This browser can keep the draft for the current visit. */ }
  },[key,lens]);
  function change(next:string){
    setDraft(next);setFeedback("");setSolution("");
    if(lens) return;
    try { localStorage.setItem(key,next); } catch { /* Keep the in-memory draft. */ }
  }
  async function check(reveal:boolean){
    setBusy(true);setError(null);
    try {
      const result=await api<{message:string;solution?:string}>("learning/statistics-enrichment","POST",{id:item.id,draft,reveal});
      setFeedback(result.message);setSolution(result.solution??"");
    } catch(error){setError(error);} finally {setBusy(false);}
  }
  return <details><summary>{item.title}</summary><MathContent html={item.prompt}/>
    <StatisticsChartInput chart={item.chart} value={draft} disabled={busy} onChange={change} />
    <div className="row">
      <Button type="button" disabled={busy||!draft} onClick={()=>void check(false)}>Check box plot</Button>
      <Button type="button" disabled={busy||!feedback} onClick={()=>void check(true)}>Worked construction</Button>
    </div>
    {feedback&&<p role="status">{feedback}</p>}{solution&&<MathContent html={solution}/>}<ErrorNotice error={error}/>
  </details>;
}

export function StatisticsEnrichment({items}:{items:StatisticsEnrichmentItem[]}) {
  return <section aria-label="Optional box plots"><h3>Optional enrichment · Box plots</h3>
    {items.map(item=><Exercise key={item.id} item={item}/>)}
  </section>;
}
