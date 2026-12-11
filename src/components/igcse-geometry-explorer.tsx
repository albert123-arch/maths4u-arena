"use client";

import { useId, useState } from "react";
import Image from "next/image";
import type { GeometryLabVariant } from "@/lib/study-lesson-model";
import { Button, ButtonLink, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { api, MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

function GeometryCase({ lessonId, variant }: { lessonId: string; variant: GeometryLabVariant }) {
  const [prediction,setPrediction]=useState(""), [solution,setSolution]=useState("");
  const [loading,setLoading]=useState(false), [failed,setFailed]=useState(false);
  const {src,width,height,alt}=variant.figure;
  return <>
    <DiagramZoom>
      <Image {...{src,width,height,alt}} unoptimized data-geometry-figure />
    </DiagramZoom>
    <MathContent html={variant.prediction} />
    {variant.construction && <ButtonLink href={`?view=construction&case=${variant.id}`}>Print this construction</ButtonLink>}
    <form onSubmit={async event=>{
      event.preventDefault();
      if (solution) { setSolution("");return; }
      if (!prediction.trim() || loading) return;
      setLoading(true);
      setFailed(false);
      try {
        const result=await api<{html:string}>("learning/study-solution","POST",{lessonId,id:variant.id});
        setSolution(result.html);
      } catch { setFailed(true); }
      finally { setLoading(false); }
    }}>
      <div className={styles.controls}>
        <label>Your prediction <Input required maxLength={250} value={prediction} onChange={event=>setPrediction(event.target.value)} /></label>
        <Button type="submit" disabled={loading}>{loading?"Loading…":solution?"Hide explanation":"Reveal explanation"}</Button>
      </div>
      {failed&&<p role="alert">The explanation could not be loaded. Try again.</p>}
    </form>
    {solution&&<div aria-live="polite" data-geometry-solution><MathContent html={solution} /></div>}
  </>;
}

export default function IgcseGeometryExplorer({lessonId,title,description,variants}: {
  lessonId: string; title: string; description: string; variants: GeometryLabVariant[];
}) {
  const heading=useId(), [index,setIndex]=useState(0), variant=variants[index];
  const guided = lessonId.startsWith("igcse-0580-trigonometry-");
  return <section className={"card "+styles.explorer} aria-labelledby={heading}
    {...(guided ? {"data-trigonometry-guided":lessonId.replace("igcse-0580-trigonometry-","")}
      : {"data-geometry-lab":lessonId.replace("igcse-0580-geometry-","")})}>
    <h3 id={heading}>{title}</h3>
    <p>{description}</p>
    <div className={styles.controls}>
      <label>Case <Select value={index} onChange={event=>setIndex(Number(event.target.value))}>
        {variants.map(({id,label},i)=><option key={id} value={i}>{label}</option>)}
      </Select></label>
      <Button type="button" disabled={index===0} onClick={()=>setIndex(index-1)}>Previous case</Button>
      <Button type="button" disabled={index===variants.length-1} onClick={()=>setIndex(index+1)}>Next case</Button>
    </div>
    <GeometryCase key={variant.id} lessonId={lessonId} variant={variant} />
  </section>;
}
