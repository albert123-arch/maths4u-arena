import {useRef,type PointerEvent} from "react";
import type {PowerModel} from "@/lib/public-lesson";
import {packs,reverseDigits} from "@/lib/public-power-tools";
import {LessonFormula as M} from "../lesson-formula";
import s from "./power-lab.module.css";

type Props={model:PowerModel;values:number[];change:(i:number,n:number)=>void};
const indices=(count:number)=>Array.from({length:count},(_,i)=>i);
const jade="var(--jade)",copper="var(--copper)",tint="var(--tint)";
const rootTex=(n:number,p:number)=>(p===2?"\\sqrt":"\\sqrt["+p+"]")+"{"+n+"}";

function Cube({values:[edge,h,degrees],change}:Props){
  const drag=useRef<{x:number;start:number}|null>(null);
  const angle=degrees*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle),pitch=Math.PI/6;
  const scale=147/edge;
  // Orthographic projection of a solid on a square base. Only the front two walls are visible.
  function point(x:number,y:number,z:number){
    x-=edge/2;y-=edge/2;z-=edge/2;
    const u=x*cs-y*sn,v=(x*sn+y*cs)*Math.sin(pitch)-z*Math.cos(pitch);
    return (145+scale*u).toFixed(2)+","+(124+scale*v).toFixed(2);
  }
  const perimeter=(z:number)=>[point(0,0,z),point(edge,0,z),point(edge,edge,z),point(0,edge,z)].join(" ");
  const walls=[0,1].map(axis=>{
    const normal=axis===0?sn:cs,side=normal>=0?edge:0;
    const at=(i:number,z:number)=>axis===0?point(side,i,z):point(i,side,z);
    if(Math.abs(normal)<1e-8)return null;
    return <g key={axis} fill={axis===0?jade:"var(--deep)"}>{indices(h).map(z=>
      <g key={z} fill={z===h-1&&h<edge?copper:undefined}>{indices(edge).map(i=>
        <polygon key={i} points={[at(i,z),at(i+1,z),at(i+1,z+1),at(i,z+1)].join(" ")}/>)}</g>)}</g>;
  });
  function rotate(e:PointerEvent<SVGSVGElement>){
    if(!drag.current||!e.currentTarget.hasPointerCapture(e.pointerId))return;
    const angle=drag.current.start+(e.clientX-drag.current.x)*360/e.currentTarget.getBoundingClientRect().width;
    change(2,((Math.round(angle)%360)+360)%360);
  }
  return <>
    <svg className={s.drag} viewBox="0 0 500 250" role="img" aria-label={h+" layers of "+edge+" by "+edge+" unit cubes, rotated "+degrees+" degrees"}
      onPointerDown={e=>{if(!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,start:degrees};}}
      onPointerMove={rotate} onLostPointerCapture={()=>drag.current=null}>
      <g stroke="var(--page)" strokeWidth="1.1" strokeLinejoin="round">{walls}</g>
      <g fill={h?tint:"none"} stroke={jade} strokeWidth="1.15">{indices(edge*edge).map(i=>{
        const x=i%edge,y=Math.floor(i/edge);
        return <polygon key={i} points={[point(x,y,h),point(x+1,y,h),point(x+1,y+1,h),point(x,y+1,h)].join(" ")}/>;
      })}</g>
      {h<edge&&<g stroke="var(--muted)" strokeWidth="1.4" strokeDasharray="5 4" fill="none">
        <polygon points={perimeter(edge)}/>
        {[[0,0],[0,edge],[edge,0],[edge,edge]].map(([x,y])=><path key={x+","+y} d={"M"+point(x,y,h)+"L"+point(x,y,edge)}/>)}
      </g>}
      <g textAnchor="middle" fontSize="20" fill="currentColor">
        <text x="390" y="60" fill={jade} fontWeight="bold">One layer</text>
        <text x="390" y="94">{edge} × {edge} = {edge*edge}</text>
        <path d="M312 122H468" stroke="var(--edge)"/>
        <text x="390" y="163" fontWeight="bold">{h} of {edge} layers</text>
        <text x="390" y="201">{edge*edge*h} unit cubes</text>
      </g>
    </svg>
    <div className={s.buttons}><button disabled={!h} onClick={()=>change(1,h-1)}>− Layer</button>
      <button disabled={h===edge} onClick={()=>change(1,h+1)}>+ Layer</button>
      <button disabled={h===edge} onClick={()=>change(1,edge)}>Fill cube</button></div>
    <small>Drag sideways to rotate</small>
  </>;
}

function Tiles({model,values:[n,k],change}:Props){
  const growing=model==="tiles",side=growing?15:Math.ceil(Math.sqrt(n));
  const step=growing?n:k,size=220/side,remaining=n-k*k;
  function pick(e:PointerEvent<SVGSVGElement>){
    const svg=e.currentTarget,ctm=svg.getScreenCTM();
    if(!ctm)return;
    const p=svg.createSVGPoint();
    p.x=e.clientX;p.y=e.clientY;
    const {x,y}=p.matrixTransform(ctm.inverse());
    if(x>=10&&x<=230&&y>=10&&y<=230)change(growing?0:1,1+Math.floor((Math.max(x,y)-10)/size));
  }
  return <>
    <svg className={s.drag} role="img" viewBox="0 0 500 240"
      aria-label={growing?"Square with side "+n:n+" tiles with "+remaining+" remaining"}
      onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);pick(e);}}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))pick(e);}}>
      {indices(side*side).map(i=>{
        const x=i%side,y=Math.floor(i/side),layer=Math.max(x,y);
        // Each successive L-shaped border has 2 × layer + 1 cells.
        const rank=layer*layer+(x===layer?y:2*layer-x);
        const base=layer<step?(layer===step-1?copper:jade):growing?"var(--edge)":tint;
        return <rect key={i} x={10+x*size} y={10+y*size} width={size-1.4} height={size-1.4} rx="1.5"
          fill={!growing&&rank>=n?"none":base}/>;
      })}
      <g textAnchor="middle" fill="currentColor" fontSize="20">
        <text x="367" y="50" fontWeight="bold">{growing?"Square area":"Taken away"}</text>
        <text x="367" y="92" fontSize="29" fill={jade}>{step}² = {step*step}</text>
        <path d="M270 119H464" stroke="var(--edge)"/>
        <text x="367" y="158" fontWeight="bold">{growing?"New border":remaining+" left"}</text>
        <text x="367" y="198" fill={copper}>{growing?(2*n-1)+" tiles":!remaining?"Reached zero":remaining<2*k+1?"Next step too big":"Next subtract "+(2*k+1)}</text>
      </g>
    </svg>
    {growing?<small>Tap a corner to grow or shrink the square</small>:<div className={s.buttons}>
      <button disabled={!k} onClick={()=>change(1,k-1)}>Back one</button>
      <button disabled={remaining<2*k+1} onClick={()=>change(1,k+1)}>Subtract {2*k+1}</button>
    </div>}
  </>;
}

export function PowerLab(props:Props){
  const {model,values,change}=props;
  const [a,b,c]=values;
  function visual(){
    switch(model){
      case "tiles":case "odds":return <Tiles {...props}/>;
      case "stack":return <Cube {...props}/>;
      case "mirror":{
        const value=String(a*a),reversed=reverseDigits(a*a);
        return <>
          <M tex={a+"^2="+value}/>
          {[value,reversed].map((text,i)=><div className={s.digits} key={i}>
            <span>{i?"Backwards":"Forwards"}</span>
            {[...text].map((v,j)=><b key={j} data-match={value[j]===reversed[j]}>{v}</b>)}
          </div>)}
          <div className={s.buttons}><button disabled={a===1} onClick={()=>change(0,a-1)}>Smaller square</button>
            <button disabled={a===31} onClick={()=>change(0,a+1)}>Larger square</button></div>
        </>;
      }
      case "brackets":return <>
        <strong>Negative base</strong>
        <M tex={"(-"+a+")^{"+b+"}="+(-a)**b}/>
        <strong>Minus outside</strong>
        <M tex={"-"+a+"^{"+b+"}=-("+a+"^{"+b+"})"}/>
        <div className={s.buttons}>{[2,3,4,5].map(v=><button key={v} aria-pressed={b===v} onClick={()=>change(1,v)}>Power {v}</button>)}</div>
      </>;
      case "ratio":return <>
        <strong>Raise both parts to the same power</strong>
        <M tex={"\\left(\\frac{"+a+"}{"+b+"}\\right)^{"+c+"}=\\frac{("+a+")^{"+c+"}}{"+b+"^{"+c+"}}=\\frac{"+a**c+"}{"+b**c+"}"}/>
        <div className={s.buttons}>{["Square","Cube"].map((name,i)=><button key={name} aria-pressed={c===i+2} onClick={()=>change(2,i+2)}>{name}</button>)}</div>
      </>;
      case "machine":return <>
        <strong>Raise to power {b}</strong><M tex={a+"^{"+b+"}="+a**b}/>
        <div className={s.chain}>{indices(b).map(i=><span key={i}>{i>0?"× ":""}<b>{a}</b></span>)}</div>
        <strong>Undo with a matching root</strong><M tex={rootTex(a**b,b)+"="+a}/>
      </>;
      case "rootPacks":return <>
        <strong>Groups of {b} equal primes</strong>
        {packs(a,b).map(({prime,count})=><div key={prime} className={s.packs}>
          {indices(Math.ceil(count/b)).map(i=><div key={i}>{indices(b).map(j=>
            <b key={j} data-missing={i*b+j>=count}>{i*b+j<count?prime:"?"}</b>)}</div>)}
        </div>)}
        <small>Each complete group contributes one copy to the root.</small>
      </>;
      case "bounds":{
        const lo=c**b,hi=(c+1)**b,where=Math.max(0,Math.min(1,(a-lo)/(hi-lo)));
        const x=54+392*where;
        return <>
          <M tex={rootTex(a,b)}/>
          <svg viewBox="0 0 500 143" role="img" aria-label={a+" compared with "+lo+" and "+hi}>
            <path d="M54 78H446M54 66V90M446 66V90" stroke="currentColor" strokeWidth="2"/>
            <circle cx={x} cy="78" r="8" fill={copper}/>
            <g fontSize="21" textAnchor="middle" fill="currentColor">
              <text x="54" y="123">{lo}</text><text x="446" y="123">{hi}</text>
              <text x={x} y="43" fill={copper} fontWeight="bold">{a<lo?"← ":""}{a}{a>hi?" →":""}</text>
            </g>
          </svg>
          <div className={s.buttons}><button disabled={!c} onClick={()=>change(2,c-1)}>Lower</button>
            <M tex={c+"^{"+b+"},\\;"+(c+1)+"^{"+b+"}"}/>
            <button disabled={c===32} onClick={()=>change(2,c+1)}>Higher</button></div>
        </>;
      }
      case "order":return <>
        <strong>Square the second term</strong>
        <M tex={a+"+"+b+"^2\\times "+c+"="+a+"+"+b*b+"\\times "+c}/>
        <strong>Square the whole sum</strong>
        <M tex={"("+a+"+"+b+")^2\\times "+c+"="+(a+b)**2+"\\times "+c}/>
      </>;
    }
  }
  return <div className={s.visual}>{visual()}</div>;
}
