import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Card } from "@/lib/public-number-deck";
import { Lab } from "./lab";
import s from "./show.module.css";

type Stroke={ink:string;path:string};
export type Pad={lab?:number[];drawing?:Stroke[];note?:string};
type Props={card:Card;pad:Pad;change:(patch:Pad)=>void;panel:(mode:"notes"|"guide"|"help")=>void};
const inks=["#076553","#2463cd","#b83d34","#112f42","#fbcf69","#f6fafc"];
export function Board({card,pad,change,panel}:Props){
  const [pen,draw]=useState(false),[blank,clearSheet]=useState(false),[eraser,rub]=useState(false);
  const [zoom,scale]=useState(100),[colour,choose]=useState("");
  const [history,remember]=useState<Stroke[][]>([]);
  const [active,trace]=useState<Stroke>();
  const pointer=useRef<number|null>(null);
  const paper=useRef<HTMLDivElement>(null);
  const [width,size]=useState<number>();
  useEffect(()=>{
    const surface=paper.current;
    if(!surface)return;
    const observer=new ResizeObserver(()=>size(surface.clientWidth));
    observer.observe(surface);
    return ()=>observer.disconnect();
  },[]);
  const ink=pad.drawing??[];
  function commit(next:Stroke[]){
    remember(old=>[...old.slice(-39),ink]);change({drawing:next});
  }
  function undo(){
    const last=history.at(-1);
    if(last){change({drawing:last});remember(h=>h.slice(0,-1));}
    else change({drawing:ink.slice(0,-1)});
  }
  function point(e:PointerEvent<SVGSVGElement>){
    const rect=e.currentTarget.getBoundingClientRect();
    return ((e.clientX-rect.left)*1000/rect.width).toFixed(1)+" "+((e.clientY-rect.top)*700/rect.height).toFixed(1);
  }
  function finish(e:PointerEvent<SVGSVGElement>){
    if(e.pointerId!==pointer.current)return;
    pointer.current=null;
    if(active)commit([...ink,active]);
    trace(undefined);
  }
  return <aside className={s.board} aria-label="Working space">
    <div className={s.tools}>
      <button aria-pressed={blank} onClick={()=>{clearSheet(!blank);draw(!blank);rub(false);}}>{blank?"Model":"Board"}</button>
      <button data-tool="pen" aria-pressed={pen&&!eraser} onClick={()=>{draw(!pen||eraser);rub(false);}}>Pen</button>
      <button aria-pressed={pen&&eraser} onClick={()=>{draw(!eraser);rub(!eraser);}}>Erase</button>
      <button className={s.swatch} aria-label="Change ink colour" onClick={()=>{choose(inks[(inks.indexOf(colour)+1)%inks.length]);draw(true);rub(false);}}>
        <i style={{background:colour||"var(--ink)"}}/></button>
      <button data-tool="undo" disabled={!ink.length&&!history.length} onClick={undo}>↶ Undo</button>
      <button disabled={!ink.length} onClick={()=>commit([])}>Clear</button>
      <button onClick={()=>panel("notes")}>Notes</button>
      <button aria-expanded={zoom!==100} onClick={()=>scale(zoom===100?140:100)}>Zoom</button>
    </div>
    {zoom!==100&&<div className={s.tools}>
      <button aria-label="Zoom out" disabled={zoom<=60} onClick={()=>scale(zoom-20)}>−</button>
      <output>{zoom}%</output>
      <button aria-label="Zoom in" disabled={zoom>=280} onClick={()=>scale(zoom+20)}>+</button>
      <button onClick={()=>scale(100)}>Fit</button>
    </div>}
    <div className={s.paper} ref={paper}>
      <div className={s.desk} style={{width,zoom:zoom/100}}>
        <div style={{visibility:blank?"hidden":"visible"}}>
          <Lab card={card} values={pad.lab??card.seed} guide={()=>panel("guide")} update={lab=>change({lab})}/>
        </div>
        <svg className={s.canvas} viewBox="0 0 1000 700" preserveAspectRatio="none"
          aria-label="Drawing layer" style={{pointerEvents:pen?"auto":"none",cursor:eraser?"cell":"crosshair"}}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0||!pen)return;
            if(eraser){
              const target=(e.target as Element).getAttribute("data-stroke");
              if(target!==null)commit(ink.filter((_,i)=>i!==Number(target)));
              return;
            }
            pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
            trace({path:"M"+point(e)+"l0.1 0",ink:colour||"var(--ink)"});
          }}
          onPointerMove={e=>{
            if(e.pointerId!==pointer.current)return;
            const p=point(e);
            trace(line=>line?{...line,path:line.path+"L"+p}:undefined);
          }}
          onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {(active?[...ink,active]:ink).map((line,i)=><g key={i}>
              <path d={line.path} stroke={line.ink} strokeWidth="4" data-stroke={i}/>
              {eraser&&<path d={line.path} stroke="transparent" strokeWidth="22" data-stroke={i}/>}
            </g>)}
          </g>
        </svg>
      </div>
    </div>
    {pen&&<small className={s.tip}>{eraser?"Tap a stroke to erase it.":"Pen on · Tap Pen again to use the model."}</small>}
  </aside>;
}
