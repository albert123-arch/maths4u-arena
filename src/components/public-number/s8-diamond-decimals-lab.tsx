import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {diamondValues,recoverDiamond,type DiamondDecimalsModel} from "@/lib/public-s8-diamond-decimals-tools";

export default function DiamondDecimalsLab({model,values:v,change}:ActivityProps<DiamondDecimalsModel>){
  const back=model==="s8DiamondBack",step=v[5],start=v[4],outer=diamondValues(v),reverse=recoverDiamond(v);
  const data=back?reverse:outer;
  const corners=data.corners.map((x,i)=>back&&i>step?"?":x),edges=data.means.map(x=>back||start?x:"?");
  const coords=[[51,39],[301,39],[301,289],[51,289]],mid=[[176,39],[301,164],[176,289],[51,164]];
  const label=(x:number,y:number,n:string,i:number,corner:boolean)=><g key={i} transform={"translate("+x+" "+y+")"}>
    <rect x="-39" y="-19" width="78" height="38" rx={corner?3:17} fill="var(--page)" stroke={corner?"currentColor":"var(--jade)"} strokeWidth="2"/>
    <text textAnchor="middle" y="5.5" style={{fontSize:16}}>{corner?"ABCD"[i]+" ":""}{n}</text>
  </g>;
  return <div className={s.lab}>
    <svg viewBox="0 0 352 328" role="img" aria-label={"Corners A to D "+corners.join(", ")+". Edge means from top clockwise "+edges.join(", ")+(!back&&step?". Centre "+outer.centre:"")}>
      <path className={s.axis} d="M51 39H301V289H51Z"/>
      <path className={s.line} d="M176 39L301 164L176 289L51 164Z"/>
      {!back&&!!step&&<>
        <path d="M51 164h250M176 39v250" className={s.guide}/>
        <rect x="127" y="144" width="98" height="40" rx="8" fill="var(--page)" stroke="var(--copper)" strokeWidth="2"/>
        <text x="176" y="170" textAnchor="middle">{outer.centre}</text>
      </>}
      {coords.map(([x,y],i)=>label(x,y,corners[i],i,true))}
      {mid.map(([x,y],i)=>label(x,y,edges[i],i,false))}
    </svg>
    {back?<><p aria-live="polite">{step===4?"Back to "+reverse.returned+(reverse.closed?" · closes":" · check the clues"):"Start at A · "+step+" of 4 steps"}</p>
      <button type="button" onClick={()=>change(5,(step+1)%5)}>{step===4?"Cover corners":"Next clockwise step"}</button>
      <button type="button" disabled={start>=90} onClick={()=>change(4,start+1)}>Raise A by 0.1</button></>:<>
      <button type="button" onClick={()=>change(4,1-start)}>{start?"Cover edges":"Reveal edges"}</button>
      <button type="button" onClick={()=>change(5,1-step)}>{step?"Cover centre":"Find centre"}</button>
    </>}
  </div>;
}
