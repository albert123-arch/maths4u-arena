import {useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {barValues,lettersLabs,machineValues,type LettersModel} from "@/lib/public-letters-tools";
import s from "./letters-lab.module.css";

const jade="var(--jade)",copper="var(--copper)",ink="currentColor",edge="var(--edge)";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function LettersLab({model,values,change}:ActivityProps<LettersModel>){
  const [a,b,c,d]=values;
  const [open,reveal]=useState(false);
  const title=lettersLabs[model].title;
  function draw(){
    switch(model){
      case "bags":
        return <>
          {seq(b).map(i=><g key={i} transform={"translate("+(36+115*(i%4))+" "+(10+90*Math.floor(i/4))+")"}>
            <path d="M25 4H72L65 17Q99 36 90 65Q87 79 49 79Q11 79 8 65Q-1 36 32 17Z" stroke={jade} fill="var(--tint)" strokeWidth="2"/>
            <path d="M29 17H68" stroke={copper} strokeWidth="4"/>
            {open?seq(a).map(j=><circle key={j} cx={27+15*(j%4)} cy={34+14*Math.floor(j/4)} r="5.6" fill={jade}/>):<text x="49" y="58" fontStyle="italic" fontSize="30">x</text>}
          </g>)}
          <text x="65" y="222">Loose</text>
          {seq(c).map(i=><circle key={i} cx={123+i*29} cy="215" r="10" fill={copper}/>)}
          {!c&&<text x="130" y="222">0</text>}
        </>;
      case "symbolBars":{
        const data=barValues(values),span=Math.max(4,...data.map(Math.abs)),x=(v:number)=>291+v*165/span;
        return <>
          <path d="M291 20V225" stroke={ink} strokeDasharray="4 3"/>
          <text x="291" y="246">0</text>
          {data.map((v,i)=><g key={i} transform={"translate(0 "+(47+73*i)+")"}>
            <text x="54" y="7">{[b+"x",b+" + x","x²"][i]}</text>
            <rect x={Math.min(291,x(v))} y="-16" width={Math.max(1,Math.abs(x(v)-291))} height="32" rx="4" fill={i===1?copper:jade}/>
            <text x={x(v)+(v<0?-27:27)} y="7">{v}</text>
          </g>)}
        </>;
      }
      case "areaProduct":{
        const size=Math.min(306/a,181/b),w=size*a,h=size*b,x=190-w/2,y=136-h/2;
        return <>
          <text x="190" y={y-16}>a = {a}</text>
          <rect x={x} y={y} width={w} height={h} stroke={jade} strokeWidth="3" fill="var(--tint)"/>
          {seq(a-1).map(i=><path key={i} d={"M"+(x+(i+1)*size)+" "+y+"v"+h} stroke={jade} opacity=".5"/>)}
          {seq(b-1).map(i=><path key={i} d={"M"+x+" "+(y+(i+1)*size)+"h"+w} stroke={jade} opacity=".5"/>)}
          <text x={x+w+39} y="142">b = {b}</text>
          {seq(c).map(i=><rect key={i} x="431" y={26+i*39} width="57" height="30" fill="var(--tint)" stroke={copper} strokeWidth="2"/>)}
          <text x="459" y="242">Copies</text>
        </>;
      }
      case "wordMachine":{
        const add=c<0?"− "+(-c):"+ "+c,multiply="× "+b;
        return <>
          {[[multiply,add],[add,multiply],[multiply,c+" minus"]].map(([first,last],i)=><g key={i} transform={"translate(0 "+(44+i*79)+")"}>
            <text x="34" y="7">{a}</text>
            <path d="M66 0H428l-9 -7m9 7l-9 7" stroke={ink} strokeWidth="2" fill="none"/>
            {[first,last].map((op,j)=><g key={j} transform={"translate("+(150+166*j)+" 0)"}>
              <rect x="-67" y="-24" width="134" height="48" rx="7" fill={j?copper:jade}/>
              <text y="7" fill="var(--on)">{op}</text>
            </g>)}
            <text x="471" y="7">{open?machineValues(values)[i]:"?"}</text>
          </g>)}
        </>;
      }
      case "squareScope":{
        const side=a+b,columns=Math.max(1,Math.min(5,b)),scale=180/Math.max(side,a+Math.ceil(b/columns)+0.5,columns);
        return <>
          {[124,390].map((x,i)=><g key={i} transform={"translate("+x+" 117)"}>
            {!i&&<rect x={-side*scale/2} y="-90" width={side*scale} height={side*scale} fill={copper}/>}
            <rect x={-scale*(i?a:side)/2} y="-90" width={scale*a} height={scale*a} fill={jade}/>
            {i===1&&seq(b).map(j=><rect key={j} x={scale*((j%columns)-columns/2)} y={-90+scale*(a+0.5+Math.floor(j/columns))} width={scale} height={scale} fill={copper} stroke="var(--page)"/>)}
            <text y="128">{i?a+"² + "+b:"("+a+" + "+b+")²"}</text>
          </g>)}
        </>;
      }
      case "factorChain":
        return <>
          <text x="260" y="32">{d} {d===1?"copy":"copies"} of a product</text>
          {seq(b).map(i=><g key={i} transform={"translate("+(50+i*96)+" 108)"}>
            <rect x="-33" y="-32" width="66" height="64" rx="12" fill={jade}/>
            <text y="8" fontWeight="bold" fill="var(--on)">{a}</text>
            {(i<b-1||c!==1)&&<text x="48" y="8">×</text>}
          </g>)}
          {c!==1&&<g transform={"translate("+(50+b*96)+" 108)"}>
            <rect x="-33" y="-32" width="66" height="64" rx="12" fill={copper}/>
            <text y="8" fill="var(--on)">{c}</text>
          </g>}
          <path d={"M18 155v15h"+(66+(b-1)*96)+"v-15"} stroke={jade} fill="none" strokeWidth="3"/>
          <text x="260" y="222">Repeated value {a} · Exponent {b}</text>
        </>;
      case "tickets":
        return <>
          {[a,b].map((price,i)=><g key={i} transform={"translate(0 "+(16+120*i)+")"}>
            <text x="260" y="22">{i?"Student · s":"Adult · a"}</text>
            {seq(i?d:c).map(j=><g key={j} transform={"translate("+(60+80*j)+" 72)"}>
              <rect x="-35" y="-26" width="70" height="52" rx="7" fill={i?copper:jade}/>
              <text y="7" fill="var(--on)">{"$"+price}</text>
            </g>)}
          </g>)}
        </>;
      case "shareBar":{
        if(b<0){
          const size=420/Math.max(a,-b),remaining=Math.max(0,a+b);
          return <>
            <text x="260" y="34">Start with {a} and remove {-b}</text>
            <rect x="50" y="58" width={size*a} height="44" fill={jade}/>
            <rect x={50+size*remaining} y="58" width={-size*b} height="44" fill={copper}/>
            <text x="260" y="154">{a+b<0?"Removal exceeds the starting amount":"Divide the remainder into "+c+" shares"}</text>
            {seq(c).map(i=><rect key={i} x={50+i*size*remaining/c} y="179" width={size*remaining/c} height="48" fill={jade} stroke="var(--page)" strokeWidth="2"/>)}
          </>;
        }
        const scale=434/Math.max(1,a+b);
        return <>
          <text x="260" y="26">Share the whole sum</text>
          {[true,false].map((combined,i)=>{
            const start=43+(combined?0:a*scale),width=(combined?a+b:b)*scale;
            return <g key={i} transform={"translate(0 "+(47+i*119)+")"}>
              <rect x="43" y="0" width={a*scale} height="53" fill={jade}/>
              <rect x={43+a*scale} y="0" width={b*scale} height="53" fill={copper}/>
              {seq(c+1).map(j=><path key={j} d={"M"+(start+j*width/c)+" -9v71"} stroke={ink} strokeWidth="2"/>)}
              <rect x={start} y="0" width={width/c} height="53" fill="var(--page)" opacity=".37"/>
            </g>;
          })}
          <text x="260" y="145">Share only the extra amount</text>
          <text x="260" y="250">Start {a} · Extra {b} · {c} shares</text>
        </>;
      }
      case "tileTrain":{
        const size=Math.min(440/a,178/(b*1.45-0.45),86);
        return <>
          {seq(b).map(y=><g key={y} transform={"translate("+(260-size*a/2)+" "+(15+1.45*y*size)+")"} strokeWidth="5" strokeLinecap="round">
            <path d={"M0 0V"+size} stroke={copper}/>
            {seq(a).map(x=><path key={x} d={"M"+(x*size+5)+" 0h"+(size-5)+"v"+size+"h"+(5-size)} stroke={jade} fill="none"/>)}
          </g>)}
          <text x="260" y="233">{a} frames per row · {b} {b===1?"row":"rows"}</text>
        </>;
      }
      case "feeGraph":{
        const x=(n:number)=>60+33*n,y=(v:number)=>200-v*158/140;
        return <>
          <path d="M60 30V200H490" stroke={ink} fill="none" strokeWidth="2"/>
          <text x="60" y="21">Cost</text>
          {[0,50,100].map(v=><g key={v}>
            <text x="30" y={y(v)+6} fontSize="17">{v}</text>
            <path d={"M60 "+y(v)+"H480"} stroke={edge} strokeDasharray="3 3"/>
          </g>)}
          {seq(13).map(i=><g key={i}>
            <circle cx={x(i)} cy={y(i*b+c)} r={i===a?9:5} fill={i===a?copper:jade}/>
            {i%2===0&&<text x={x(i)} y="226" fontSize="17">{i}</text>}
          </g>)}
          <text x="260" y="252" fontSize="18">Units</text>
          <text x={Math.max(132,Math.min(420,x(a)))} y={y(a*b+c)-17} fontWeight="bold" fill={copper}>({a}, {a*b+c})</text>
        </>;
      }
      case "equalPans":{
        const total=a*b+c,tilt=Math.sign(d-total)*21;
        return <>
          <text x="260" y="25">{b} equal boxes + {c} extra · Target {d}</text>
          <path d="M260 140L220 230H300Z" fill="var(--tint)" stroke={jade} strokeWidth="3"/>
          <path d={"M43 "+(140-tilt)+"L477 "+(140+tilt)} stroke={ink} strokeWidth="6" strokeLinecap="round"/>
          <circle cx="260" cy="140" r="7" fill={copper}/>
          {[-1,1].map((sign,i)=><g key={sign} transform={"translate("+(260+152*sign)+" "+(140+0.7*sign*tilt)+")"}>
            <path d="M-79 0h158" stroke={jade} strokeWidth="5"/>
            <rect x="-65" y="-58" width="130" height="54" fill={i?copper:jade} rx="6"/>
            <text y="-23" fill="var(--on)" fontWeight="bold">{i?d:open?total:b+"x + "+c}</text>
          </g>)}
          <text x="260" y="254" fontSize="18">{d===total?"Balanced":d>total?"Right side is heavier":"Left side is heavier"}</text>
        </>;
      }
    }
  }
  return <div className={s.visual}>
    <svg viewBox="0 0 520 265" role="img" aria-label={title+" · "+lettersLabs[model].fields.map(([key],i)=>key+" "+values[i]).join(", ")}
      onClick={e=>{
        if(model!=="feeGraph")return;
        const svg=e.currentTarget,m=svg.getScreenCTM(),p=svg.createSVGPoint();
        if(!m)return;
        p.x=e.clientX;p.y=e.clientY;
        change(0,(p.matrixTransform(m.inverse()).x-60)/33);
      }} data-graph={model==="feeGraph"}>{draw()}</svg>
    {model==="feeGraph"&&<small>Tap a column or change Units to move the marker.</small>}
    {model==="wordMachine"&&<small>On the last path, subtract the first result from the fixed number.</small>}
    {(model==="bags"||model==="wordMachine"||model==="equalPans")&&
      <button aria-pressed={open} onClick={()=>reveal(!open)}>{open?"Cover values":model==="bags"?"Open bags":"Reveal values"}</button>}
  </div>;
}
