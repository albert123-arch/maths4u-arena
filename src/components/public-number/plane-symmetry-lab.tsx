import type {ActivityProps} from "@/lib/public-activities";
import {symmetries,tiles,transform,unfold,type PlaneSymmetryModel} from "@/lib/public-plane-symmetry-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "./solid-turn";

import s from "./curve-plane.module.css";

export default function PlaneSymmetryLab({model,values:v,change}:ActivityProps<PlaneSymmetryModel>){
  const [id,angle,mode]=v;
  const toggle=(index:number,label:string)=><button type="button" aria-pressed={!!v[index]} onClick={()=>change(index,1-v[index])}>{label}</button>;
  if(model==="syPlane"){
    const mesh=boxMesh(8,6,4);
    return <div className={s.lab}>
      <p>Height 6 · level {id} above base</p>
      <SolidTurn turn={angle} rotate={a=>change(1,a)} mesh={mesh} label={"Block 8 by 4 by 6"+(mode?" with plane at height "+id:"")} overlay={view=>!!mode&&
        <polygon points={[[-5,-3],[-5,3],[5,3],[5,-3]].map(([x,z])=>view.point([x,id-3,z])).join(" ")} stroke="currentColor" fill="var(--copper)" fillOpacity=".5" strokeWidth="2"/>}/>
      {toggle(2,"Show plane")}
    </div>;
  }
  if(model==="syFold"){
    const folds=["Vertical","Horizontal","Vertical, then horizontal","Diagonal y = x, vertical, then horizontal"][mode-1];
    const marks=v[3]?unfold(v):[[id,angle]],grid=[-4,-3,-2,-1,0,1,2,3,4];
    return <div className={s.lab}>
      <p>{folds}</p>
      <svg viewBox="-184 -166 354 354" style={{maxWidth:365}} role="img" aria-label={folds+". Punch at ("+id+", "+angle+"). "+marks.length+" centres shown."}>
        {grid.map(k=><g key={k}>
          <path d={"M-148 "+k*37+"h296M"+k*37+" -148v296"} className={k?s.grid:s.axis}/>
          <text x={k*37} y="174" textAnchor="middle">{k}</text>
          <text x="-156" y={-k*37+6} textAnchor="end">{k}</text>
        </g>)}
        {mode!==2&&<path className={s.other} d="M0 -148v296"/>}
        {mode!==1&&<path className={s.other} d="M-148 0h296"/>}
        {mode===4&&<path className={s.other} d="M0 0L148 -148"/>}
        {marks.map(([u,w],i)=><circle key={i} className={i?s.dot:s.point} cx={u*37} cy={-w*37} r="9"/>)}
      </svg>
      {toggle(3,"Open sheet")}
      <p aria-live="polite">{marks.map(p=>"("+p.join(", ")+")").join(" · ")}</p>
    </div>;
  }
  if(model==="syBadge"){
    const original=tiles[2].vertices,copy=transform(original,id,!!angle);
    const desc=(angle?"Mirror angle ":"Turn ")+id+"°";
    return <div className={s.lab}>
      <p>{desc}</p>
      <svg viewBox="-125 -125 250 250" role="img" aria-label={"Square with top right and bottom left marked. "+desc} style={{maxWidth:320}}>
        <g transform="scale(1,-1)">
          <polygon className={s.line} points={original.join(" ")}/>
          {[0,2].map(i=><circle key={i} cx={original[i][0]} cy={original[i][1]} className={s.dot} r="8"/>)}
          {!!angle&&<line className={s.guide} x1="-120" x2="120" y1="0" y2="0" transform={"rotate("+id+")"}/>}
          {!!mode&&<>
            <polygon className={s.other} points={copy.join(" ")}/>
            {[0,2].map(i=><circle key={i} cx={copy[i][0]} cy={copy[i][1]} stroke="var(--copper)" fill="none" strokeWidth="3" r="12"/>)}
          </>}
        </g>
      </svg>
      {toggle(1,"Reflection")}{toggle(2,"Overlay")}
    </div>;
  }
  const {name,vertices}=tiles[id-1],{axes,turns}=symmetries(vertices),mirror=model==="syMirror";
  const offset=mirror?mode:0,image=transform(vertices,angle,mirror,offset);
  const line=(a:number,d:number,trial=false)=><line key={a} transform={"rotate("+a+")"} x1="-145" x2="145" y1={d} y2={d} strokeWidth={trial?2.5:1.8} stroke="currentColor" strokeDasharray={trial?"":"5 5"}/>;
  const summary=mirror?"Mirror at "+angle+"°, offset "+offset:"Turn "+angle+"°";
  const preset=(a:number)=><button type="button" key={a} aria-pressed={angle===a} onClick={()=>change(1,a)}>{a}°</button>;
  return <div className={s.lab}>
    <p>{name} · {summary}</p>
    <svg role="img" aria-label={name+". "+summary+(mirror&&v[3]?". Reflected outline dashed":"")} viewBox="-152 -152 304 304" style={{maxWidth:340}}>
      <g transform="scale(1,-1)">
        <polygon points={vertices.join(" ")} stroke="var(--jade)" fill="var(--jade)" fillOpacity=".13" strokeWidth="3.5"/>
        {mirror&&!!v[4]&&axes.map(a=>line(a,0))}
        {mirror&&line(angle,offset,true)}
        {(!mirror||!!v[3])&&<polygon points={image.join(" ")} className={s.other}/>}
        {!mirror&&<>
          <line x1="0" x2="132" y1="0" y2="0" className={s.guide}/>
          <line transform={"rotate("+angle+")"} x1="0" x2="132" y1="0" y2="0" stroke="var(--copper)" strokeWidth="2"/>
          {!!mode&&turns.map(a=><circle key={a} transform={"rotate("+a+")"} cx="132" cy="0" r="5" className={s.dot}/>)}
        </>}
        <circle r="4" className={s.dot}/>
      </g>
    </svg>
    <div>{(mirror?[0,45,90,135]:[0,60,90,120,180,360]).map(preset)}</div>
    {mirror?<>{toggle(3,"Reflect")}{toggle(4,"All mirrors")}</>:toggle(2,"Show matches")}
    <p aria-live="polite">{mirror?!!v[4]&&(axes.length?axes.map(a=>a+"°").join(" · "):"No mirror lines"):mode===1&&turns.map(a=>a+"°").join(" · ")}</p>
  </div>;
}
