"use client";
import {useState} from "react";
import {Button,Select} from "./controls";
import {api} from "./ui";
import {Text} from "./public-number/text";
import type {TutorSimulation} from "@/lib/tutor-simulation";

type Response={status:ReturnType<TutorSimulation["status"]>;reply?:{text:string}};
const actions={explain:"Explain this concept",hint:"Give me a hint",mistake:"Explain my mistake",
  step:"Check my working",example:"Show a similar example"};

export function TutorSandbox(){
  const [status,setStatus]=useState<Response["status"]>();
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [course,setCourse]=useState("9231");
  const [selected,setSelected]=useState("");
  const [step,setStep]=useState("unsure");
  const sample=status?.samples.find(item=>item.uid===selected)??status?.samples[0];
  function selectSample(uid:string){
    setSelected(uid);
    setStep("unsure");
    setMessage("");
  }
  async function send(command:string,params:Record<string,unknown>={}){
    if(busy)return;
    setBusy(true);setMessage("");
    try{
      const data=await api<Response>("admin/tutor-simulation","POST",{command,...params});
      if(data.status.course!==status?.course || data.status.expires!==status?.expires)selectSample("");
      if(data.status.course)setCourse(data.status.course);
      setStatus(data.status);setMessage(data.reply?.text??"");
    }catch{
      setStatus(undefined);selectSample("");
      setMessage("Simulation unavailable. Use the ordinary lesson hints.");
    }finally{setBusy(false);}
  }
  function ask(action:string){
    if(!sample)return;
    void send("ask",{body:{uid:sample.uid,version:"fixture-v1",action,request:crypto.randomUUID(),
      ...((action==="step"||action==="mistake")&&{step})}});
  }
  return <section className="arena-admin-card stack">
    <h2>Tutor simulation · QA only</h2>
    <p>No live AI, payments or student accounts. The spending limit is zero.</p>
    <Button disabled={busy} onClick={()=>send("status")}>Check simulator status</Button>
    {status&&<>
      <p>{status.enabled?"Simulator on":"Simulator off"} · {status.remaining} units left · {status.held} held · {status.simulatedUnits} used</p>
      <p>Sample learner · {status.expires?status.course+" access expires "+new Date(status.expires).toLocaleString("en-GB"):"no access"}</p>
      {status.enabled&&<label>Programme<Select disabled={busy||!!status.expires} value={course}
        onChange={e=>{setCourse(e.target.value);selectSample("");}}>
        <option value="9231">9231 · Further Mathematics</option>
        <option value="9709">9709 · Mathematics</option>
      </Select></label>}
      <div className="row">
        <Button disabled={busy} onClick={()=>send(status.enabled?"disable":"enable")}>{status.enabled?"Disable tutor":"Enable simulator"}</Button>
        {status.enabled&&<Button disabled={busy} onClick={()=>status.expires?send("revoke",{user:"sample-learner"}):
          send("grant",{user:"sample-learner",minutes:15,course,reason:"QA",limit:10})}>{status.expires?"Revoke access":"Grant sample learner 15 minutes"}</Button>}
      </div>
      {status.enabled&&status.expires&&sample&&<div className="stack">
        <p>Revoke access to change programme. Each question allows up to three requests.</p>
        <label>Sample question<Select disabled={busy} value={sample.uid} onChange={e=>selectSample(e.target.value)}>
          {status.samples.map(item=><option key={item.uid} value={item.uid}>{item.label}</option>)}
        </Select></label>
        <p><Text value={sample.prompt}/></p>
        <label>My working<input key={sample.uid} className="ui-input" maxLength={60} placeholder="Local only" /></label>
        <details><summary>Ask tutor</summary>
          <p>Simulated feedback checks only your selected step. Your notes stay in this browser.</p>
          <label>My first step<Select disabled={busy} value={step} onChange={e=>{setStep(e.target.value);setMessage("");}}>
            <option value="unsure">I am unsure</option>
            {sample.choices.map(choice=><option key={choice.value} value={choice.value}>{choice.label}</option>)}
          </Select></label>
          <div className="row">{Object.entries(actions)
            .map(([action,label])=><Button key={action} disabled={busy} onClick={()=>ask(action)}>{label}</Button>)}</div>
        </details>
      </div>}
    </>}
    <p role="status"><Text value={message}/></p>
  </section>;
}
