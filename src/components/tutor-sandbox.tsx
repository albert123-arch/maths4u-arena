"use client";
import {useState} from "react";
import {Button,Select} from "./controls";
import {api} from "./ui";
import type {TutorSimulation} from "@/lib/tutor-simulation";

type Response={status:ReturnType<TutorSimulation["status"]>;reply?:{text:string}};
export function TutorSandbox(){
  const [status,setStatus]=useState<Response["status"]>();
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [step,setStep]=useState("unsure");
  async function send(command:string,params:Record<string,unknown>={}){
    if(busy)return;
    setBusy(true);setMessage("");
    try{
      const data=await api<Response>("admin/tutor-simulation","POST",{command,...params});
      setStatus(data.status);setMessage(data.reply?.text??"");
    }catch{
      setStatus(undefined);setMessage("Simulation unavailable. Use the ordinary lesson hints.");
    }finally{setBusy(false);}
  }
  function ask(action:string){
    void send("ask",{body:{uid:"sample-density",version:"fixture-v1",action,request:crypto.randomUUID(),...(action==="step"&&{step})}});
  }
  return <section className="arena-admin-card stack">
    <h2>Tutor simulation · QA only</h2>
    <p>No live AI, payments or student accounts. The spending limit is zero.</p>
    <Button disabled={busy} onClick={()=>send("status")}>Check simulator status</Button>
    {status&&<>
      <p>{status.enabled?"Simulator on":"Simulator off"} · {status.remaining} units left · {status.held} held · {status.simulatedUnits} used</p>
      <p>Sample learner · 9231 · {status.expires?"expires "+new Date(status.expires).toLocaleString("en-GB"):"no access"}</p>
      <div className="row">
        <Button disabled={busy} onClick={()=>send(status.enabled?"disable":"enable")}>{status.enabled?"Disable tutor":"Enable simulator"}</Button>
        {status.enabled&&<Button disabled={busy} onClick={()=>status.expires?send("revoke",{user:"sample-learner"}):
          send("grant",{user:"sample-learner",minutes:15,course:"9231",reason:"QA",limit:10})}>{status.expires?"Revoke access":"Grant sample learner 15 minutes"}</Button>}
      </div>
      {status.enabled&&status.expires&&<div className="stack">
        <p>A continuous measurement has constant density 0.25 between 0 and 4 and zero elsewhere. Find the probability that it lies between 1 and 2.</p>
        <label>My working<input className="ui-input" maxLength={60} placeholder="Local only" /></label>
        <details><summary>Ask tutor</summary>
          <p>This is a simulated AI hint. It may be wrong. Show any concern to your teacher.</p>
          <label>My first step <Select value={step} onChange={e=>setStep(e.target.value)}>
            <option value="unsure">I am unsure</option><option value="area">Use area</option><option value="height">Use height alone</option>
          </Select></label>
          <div className="row">{Object.entries({explain:"Explain the question",hint:"Give me a hint",step:"Check this step",example:"Show a similar example"})
            .map(([action,label])=><Button key={action} disabled={busy} onClick={()=>ask(action)}>{label}</Button>)}</div>
        </details>
      </div>}
    </>}
    <p role="status">{message}</p>
  </section>;
}
