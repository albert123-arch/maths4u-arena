import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type SpatialRules8Model,windowTerms,designs} from "@/lib/public-s8-finding-rules-for-sequences-tools";
const line=(length:number)=>Array.from({length},(_,i)=>i);

function Frame({size:n,kind:k,mark}:{size:number;kind:number;mark:number}){
  const h=k<3?k:n,unit=Math.min(390/(n+2),244/(h+2));
  const fixed=(flag:boolean)=>mark&&flag?"var(--copper)":"var(--jade)";
  const stick=(x:number,y:number,vertical:boolean,isFixed=false)=><path key={[x,y,vertical].join()} d={"M"+x+" "+y+(vertical?"v1":"h1")}
    stroke={fixed(isFixed)} strokeWidth={.16} strokeLinecap="round" fill="none"/>;
  return <svg viewBox="0 0 438 282" role="img" aria-label={designs[k-1]+", size "+n}>
    <g transform={"translate("+(219-n*unit/2)+" "+(141-h*unit/2)+") scale("+unit+")"}>
      {k===3?line(n+2).flatMap(i=>line(n+2).map(j=>{
        const side=!i||i===n+1,end=!j||j===n+1;
        return (side||end)&&<rect key={i+"-"+j} x={i-1} y={j-1} width="1" height="1" fill={fixed(side&&end)} stroke="var(--page)" strokeWidth=".06"/>;
      })):<>
        {line(n+1).flatMap(x=>line(h).map(y=>k===4&&x!==0&&x!==n?null:stick(x,y,true,x===0&&k<3)))}
        {line(h+1).flatMap(y=>line(n).map(x=>k===4&&y!==0&&y!==h?null:stick(x,y,false)))}
        {line(n+1).flatMap(x=>line(h+1).map(y=>k===4&&x*y!==0&&x<n&&y<h?null:<circle key={x+"-"+y} cx={x} cy={y} r=".105" fill="currentColor"/>))}
      </>}
    </g>
  </svg>;
}
export default function SpatialRules8Lab({model,values:v,change}:ActivityProps<SpatialRules8Model>){
  const [a,b,n,tiles,mark]=v;
  if(model==="s8MaskTerms"){
    const rows=windowTerms(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 420 110" role="img" aria-label={"Positions and values. "+rows.map(t=>t.position+" gives "+(t.hidden?"unknown":t.count)).join(", ")}>
        {rows.map(({position,count,hidden},i)=><g key={i} transform={"translate("+(42+84*i)+" 0)"}>
          <text textAnchor="middle" y="29">n={position}</text>
          <rect x="-37" y="42" width="74" height="53" rx="7" className={hidden?s.guide:s.line}/>
          <text textAnchor="middle" y="75">{hidden?"?":count}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(4,1-mark)}>{mark?"Cover values":"Reveal values"}</button>
      <button type="button" onClick={()=>change(3,tiles%20+1)}>Increase gap</button>
    </div>;
  }
  if(model==="s8FrameCount")return <div className={s.lab}>
    <p>{designs[b-1]} · size {a}</p>
    <Frame size={a} kind={b} mark={n}/>
    <button type="button" onClick={()=>change(0,a%12+1)}>{a===12?"Start again":"Grow the frame"}</button>
    <button type="button" onClick={()=>change(1,b%4+1)}>Next design</button>
    <button type="button" aria-pressed={!!n} onClick={()=>change(2,1-n)}>Highlight fixed pieces</button>
  </div>;
  const rows=Math.max(a,b),pitch=Math.min(30,264/rows),w=n+(b?1.5:0);
  const piece=(x:number,y:number,fixed:boolean)=><g key={x+"-"+y} transform={"translate("+x+" "+y+")"} fill={mark&&fixed?"var(--copper)":"var(--jade)"}>
    {tiles?<rect x="-.45" y="-.45" width=".9" height=".9"/>:<circle r=".35"/>}
  </g>;
  return <div className={s.lab}>
    <svg viewBox="0 0 432 296" role="img" aria-label={n+" columns of "+a+" and "+b+" fixed pieces"}>
      <g transform={"translate("+(216-(w-1)*pitch/2)+" "+(148-(rows-1)*pitch/2)+") scale("+pitch+")"}>
        {line(n).flatMap(i=>line(a).map(j=>piece(i,rows-1-j,false)))}
        {line(b).map(j=>piece(n+.5,rows-1-j,true))}
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,n%12+1)}>{n===12?"Start again":"Add column"}</button>
    <button type="button" onClick={()=>change(3,1-tiles)}>{tiles?"Use dots":"Use tiles"}</button>
    <button type="button" aria-pressed={!!mark} onClick={()=>change(4,1-mark)}>Mark fixed pieces</button>
  </div>;
}
