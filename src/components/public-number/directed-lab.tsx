import {useRef,type PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {dayName,signed,transfer,type DirectedModel} from "@/lib/public-directed-tools";
import s from "./directed-lab.module.css";

const jade="var(--jade)",copper="var(--copper)",ink="currentColor",edge="var(--edge)";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const zero=126;
const xPoint=(n:number)=>260+14*n;
const clock=(h:number,m:number)=>String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");

function Dial({x,h,m,heading}:{x:number;h:number;m:number;heading:string}){
  return <g transform={"translate("+x+" 115)"}>
    <text y="-91" fontWeight="bold">{heading}</text>
    <circle r="76" fill="var(--soft)" stroke="var(--muted)" strokeWidth="2"/>
    {seq(12).map(i=><path key={i} d={"M0 -73V"+(i%3?-67:-61)} stroke={ink} strokeWidth={i%3?2:4} transform={"rotate("+i*30+")"}/>)}
    <path d="M0 0V-42" stroke={jade} strokeLinecap="round" strokeWidth="7" transform={"rotate("+(h*30+m/2)+")"}/>
    <path d="M0 0V-62" stroke={copper} strokeLinecap="round" strokeWidth="4" transform={"rotate("+m*6+")"}/>
    <circle r="5" fill={ink}/><text y="105" fontSize="24" fontWeight="bold">{clock(h,m)}</text>
  </g>;
}
export default function DirectedLab({model,values,change}:ActivityProps<DirectedModel>){
  const [a,b,c,d]=values;
  const active=useRef<number|null>(null);
  const draggable=model==="elevation"||model==="signedOrder"||model==="forecast"||model==="rate";
  function move(e:PointerEvent<SVGSVGElement>){
    const svg=e.currentTarget,ctm=svg.getScreenCTM();
    if(!ctm)return;
    const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
    const {x,y}=p.matrixTransform(ctm.inverse());
    if(model==="forecast"){
      active.current??=Math.max(0,Math.min(3,Math.round((x-86)/124)));
      change(active.current,(zero-y)/5.8);
    }else if(model==="signedOrder"){
      active.current??=y<zero?0:1;change(active.current,(x-260)/14);
    }else if(model==="elevation"){
      active.current??=x<260?0:1;change(active.current,(zero-y)/5);
    }else if(model==="rate")change(2,(x-260)/34);
  }
  function draw(){
    switch(model){
      case "elevation":
        return <>
          <rect x="60" y={zero-5*b} width="400" height={238-zero+5*b} fill="var(--tint)"/>
          {[-20,-10,0,10,20].map(n=><g key={n}>
            <text x="30" y={zero-n*5+6}>{signed(n)}</text>
            <path d={"M60 "+(zero-n*5)+"H460"} stroke="var(--muted)" opacity=".5" strokeDasharray="4 5"/>
          </g>)}
          <path d={"M60 "+(zero-5*b)+"H460"} stroke={jade} strokeWidth="3"/>
          <path d={"M165 "+(zero-5*a)+"H260V"+(zero-5*b)} stroke={copper} strokeDasharray="5 3" strokeWidth="3" fill="none"/>
          {values.map((v,i)=><g key={i} transform={"translate("+(i?371:154)+" "+(zero-5*v)+")"}>
            <rect x="-80" y="-17" width="160" height="34" rx="7" fill={i?jade:copper}/>
            <text y="6" fill="var(--on)" fontWeight="bold">{i?"Reference ":"Marker "}{signed(v)}</text>
          </g>)}
        </>;
      case "signedOrder":
        return <>
          <path d="M40 126H480" stroke={ink} strokeWidth="2"/>
          {[-15,-10,-5,0,5,10,15].map(n=><g key={n}>
            <path d={"M"+xPoint(n)+" 120v13"} stroke={ink}/>
            <text x={xPoint(n)} y="154">{n}</text>
          </g>)}
          {values.map((n,i)=><g key={i} transform={"translate("+xPoint(n)+" "+(i?190:67)+")"} fill={i?copper:jade}>
            <path d={i?"M0 0V-62":"M0 0V59"} stroke={i?copper:jade} strokeDasharray="4 4"/>
            <circle r="10"/><text fontWeight="bold" y={i?35:-20} fontSize="20">{"AB"[i]} {signed(n)}</text>
          </g>)}
        </>;
      case "journey":{
        const positions=[a,a+b,a+b+c],lo=Math.min(0,...positions)-1,hi=Math.max(0,...positions)+1;
        const x=(v:number)=>52+(v-lo)*416/(hi-lo);
        return <>
          <path d={"M"+x(0)+" 22V218"} stroke="var(--muted)" strokeDasharray="5 3"/>
          <text x={x(0)} y="241">0</text>
          {positions.map((v,i)=>{
            const y=35+77*i,col=i===1?copper:jade,start=positions[i-1]??v,dir=Math.sign(v-start);
            return <g key={i}>
              <path d={"M35 "+y+"H485"} stroke={edge} strokeWidth="2"/>
              {i>0&&<path d={"M"+x(start)+" "+(y-77)+"V"+y+"H"+x(v)} fill="none" stroke={col} strokeWidth="3"/>}
              {!!dir&&<path d={"M"+(x(v)-dir*10)+" "+(y-8)+"l"+(dir*10)+" 8l"+(-dir*10)+" 8"} fill="none" stroke={col} strokeWidth="3"/>}
              <circle cx={x(v)} cy={y} r="5" fill={col}/>
              <text x={x(v)} y={y-11} fontWeight="bold" fill={col} stroke="var(--page)" strokeWidth="5" paintOrder="stroke">{signed(v)}</text>
              <text x={x(v)<260?390:130} y={y+25}>{i?"Move "+signed(values[i]):"Start"}</text>
            </g>;
          })}
        </>;
      }
      case "counters":{
        const gone=Math.min(a,b,c);
        return <>
          {seq(Math.min(a,b)).map(i=><rect key={i} x={20+i*30} y="47" width="27" height="136" rx="12" stroke="var(--muted)" fill="var(--soft)" strokeDasharray={i<gone?"4 4":undefined}/>)}
          {[a,b].map((n,j)=><g key={j}>{seq(n).map(i=>
            <g key={i} transform={"translate("+(34+i*30)+" "+(j?157:73)+")"} opacity={i<gone ? 0.14 : 1}>
              <circle r="12" fill={j?copper:jade}/><text y="6" fontWeight="bold" fill="var(--on)">{j?"−":"+"}</text>
            </g>)}</g>)}
          <text x="260" y="221">{a-gone} positive · {b-gone} negative · {gone} pairs removed</text>
        </>;
      }
      case "rate":{
        const span=Math.max(Math.abs(a)+6*Math.abs(b),10);
        const y=(t:number)=>zero-(a+b*t)*90/span;
        return <>
          <path d="M32 126H488M260 25V226" fill="none" stroke="var(--muted)" strokeDasharray="4 4"/>
          <path d={"M56 "+y(-6)+"L464 "+y(6)} stroke={jade} strokeWidth="3"/>
          {seq(13).map(i=><circle key={i} cx={56+i*34} cy={y(i-6)} r={i===c+6?9:4} fill={i===c+6?copper:jade}/>)}
          <text x="260" y="20" fontWeight="bold">{clock(12+c,0)} · Reading {signed(a+b*c)}</text>
          <text x="24" y="132">0</text>
          {[-6,-3,0,3,6].map(t=><text key={t} x={260+34*t} y="244">{clock(12+t,0)}</text>)}
        </>;
      }
      case "forecast":{
        const x=(i:number)=>86+i*124,y=(v:number)=>zero-v*5.8;
        return <>
          {[-15,-10,-5,0,5,10,15].map(n=><g key={n}>
            <text x="32" y={y(n)+6}>{n}°</text>
            <path d={"M65 "+y(n)+"H490"} stroke={!n?ink:edge} strokeWidth={!n?2:1}/>
          </g>)}
          <polyline points={values.map((v,i)=>x(i)+","+y(v)).join(" ")} fill="none" stroke={jade} strokeWidth="4"/>
          {values.map((v,i)=><g key={i}>
            <circle cx={x(i)} cy={y(v)} r="8" fill={v<0?copper:jade} stroke="var(--page)" strokeWidth="2"/>
            <text x={x(i)} y={y(v)-14} fontWeight="bold" paintOrder="stroke" stroke="var(--page)" strokeWidth="4">{signed(v)}°</text>
            <text x={x(i)} y="245">{clock(6+i*4,0)}</text>
          </g>)}
        </>;
      }
      case "balance":{
        const amounts=[a,a+b,a+b+c],scale=90/Math.max(1,...amounts.map(Math.abs));
        return <>
          <path d="M28 126H492" stroke={ink} strokeWidth="1.5"/>
          <text x="15" y="132">0</text>
          {amounts.map((v,i)=><g key={i} transform={"translate("+(100+i*160)+" 0)"}>
            <rect x="-41" y={zero-Math.max(0,v*scale)} width="82" height={Math.max(1,Math.abs(v*scale))} rx="3" fill={v<0?copper:jade}/>
            <text y={zero-v*scale+(v<0?20:-10)} fontWeight="bold">{signed(v)}</text>
            <text y="250">{i?"Entry "+signed(values[i]):"Opening"}</text>
          </g>)}
        </>;
      }
      case "localTime":{
        const r=transfer(a,b,c,d);
        return <>
          <Dial x={122} h={a} m={b} heading={"From UTC"+signed(c)}/>
          <Dial x={398} h={r.h} m={r.m} heading={"To UTC"+signed(d)}/>
          <path d="M220 115H300l-9 -7m9 7l-9 7" fill="none" stroke={jade} strokeWidth="3"/>
          <text x="260" y="97" fontWeight="bold">{signed(d-c)} h</text>
          <text x="398" y="248" fill={copper}>{dayName(r.day)}</text>
        </>;
      }
    }
  }
  return <div className={s.visual}>
    <svg viewBox="0 0 520 265" data-drag={draggable} fill="currentColor" fontSize="18" textAnchor="middle"
      role="img" aria-label={model+" · "+values.join(", ")}
      onPointerDown={e=>{if(!draggable||!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);move(e);}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}
      onLostPointerCapture={()=>active.current=null}>{draw()}</svg>
    {model==="counters"&&<div>
      <button disabled={c>=Math.min(a,b)} onClick={()=>change(2,c+1)}>Remove a pair</button>
      <button onClick={()=>change(2,Math.min(a,b))}>Cancel all pairs</button>
    </div>}
    {model==="signedOrder"&&<small>Drag above the line for A and below it for B.</small>}
    {model==="localTime"&&<small>Offsets are in hours. A quarter of an hour is 0.25.</small>}
  </div>;
}
