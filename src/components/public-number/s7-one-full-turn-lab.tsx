import type {ActivityProps} from "@/lib/public-activities";
import {cornerAngles,glue,joins,pieces,rayPair,sectors,type OneFullTurnModel} from "@/lib/public-s7-one-full-turn-tools";
import s from "./curve-plane.module.css";

const rad=Math.PI/180;
type Point=[number,number];
function polar([x,y]:Point,r:number,a:number):Point{
  return [x+r*Math.cos(a*rad),y+r*Math.sin(a*rad)];
}
function Slice({origin,start,size,r,i}:{origin:Point;start:number;size:number;r:number;i:number}){
  if(!size)return null;
  const colour=["var(--jade)","var(--copper)","currentColor","var(--jade)"][i%4];
  const p=polar(origin,r,start),m=polar(origin,r,start+size/2),q=polar(origin,r,start+size);
  return <path d={"M"+origin+"L"+p+"A"+r+" "+r+" 0 0 1 "+m+"A"+r+" "+r+" 0 0 1 "+q+"Z"}
    stroke={colour} strokeWidth="2" fill={colour} fillOpacity={i===3?.38:.16}/>;
}
function Fan({angles,caption,half=false,ticks=false}:{angles:number[];caption:string;half?:boolean;ticks?:boolean}){
  const o:Point=[170,half?139:127];
  return <svg viewBox={half?"0 0 340 163":"0 0 340 256"} role="img" aria-label={caption}>
    {angles.map((n,i)=><Slice key={i} origin={o} r={104} start={(half?180:-90)+angles.slice(0,i).reduce((a,b)=>a+b,0)} size={n} i={i}/>)}
    {ticks&&Array.from({length:12},(_,i)=><path key={i} d={"M"+o+"L"+polar(o,107,i*30)} className={s.guide}/>)}
    <circle cx={o[0]} cy={o[1]} r="4" fill="currentColor"/>
  </svg>;
}

function apex(a:number,c:number,side:number):Point{
  const len=Math.sin(c*rad)/Math.sin((180-a-c)*rad);
  return [len*Math.cos(a*rad),side*len*Math.sin(a*rad)];
}
function Outline({pair,diagonal}:{pair:number[];diagonal:boolean}){
  const [a,c,b,d]=pair,angles=cornerAngles(pair);
  const raw:Point[]=[[0,0],apex(a,c,-1),[1,0],apex(b,d,1)];
  const range=(axis:number)=>{
    const coords=raw.map(p=>p[axis]),min=Math.min(...coords),max=Math.max(...coords);
    return {span:max-min,mid:(min+max)/2};
  };
  const x=range(0),y=range(1),k=Math.min(285/x.span,215/y.span);
  const p:Point[]=raw.map(([u,v])=>[180+(u-x.mid)*k,140+(v-y.mid)*k]);
  const radius=Math.min(29,...p.map(([u,v],i)=>Math.hypot(u-p[(i+1)%4][0],v-p[(i+1)%4][1])*.26));
  return <svg viewBox="0 0 360 280" role="img" aria-label={"Outline ABCD. "+(diagonal?"Triangles ABC and ACD meet along AC. ":"")+(angles.includes(180)?"One corner is straight.":angles.some(n=>n>180)?"One angle is reflex.":"All angles are below 180 degrees.")}>
    <polygon points={p.join(" ")} className={s.axis}/>
    {p.map((o,i)=>{
      const next=p[(i+1)%4],start=Math.atan2(next[1]-o[1],next[0]-o[0])/rad;
      return <g key={i}>
        <Slice origin={o} start={start} size={angles[i]} r={radius} i={i}/>
        <text x={o[0]+[-16,0,16,0][i]} y={o[1]+[6,-10,6,21][i]} textAnchor="middle">{"ABCD"[i]}</text>
      </g>;
    })}
    {diagonal&&<path d={"M"+p[0]+"L"+p[2]} className={s.guide}/>}
  </svg>;
}

export default function OneFullTurnLab({model,values:v,change}:ActivityProps<OneFullTurnModel>){
  const [a,b,c,d,m,n]=v;
  if(model==="s7Sweep"){
    const o:Point=[170,128],end=polar(o,113,b?a:-a);
    return <div className={s.lab}>
      <svg viewBox="0 0 340 256" role="img" aria-label={a+" degrees "+(b?"clockwise":"anticlockwise")+" from the right"}>
        <circle cx="170" cy="128" r="105" className={s.grid}/>
        {!!c&&<path d="M50 128H290M170 8V248" className={s.guide}/>}
        <Slice origin={o} start={b?0:-a} size={a} r={97} i={0}/>
        <path d={"M282 128H170L"+end} className={s.axis}/>
        <circle cx={end[0]} cy={end[1]} r="7" className={s.point}/>
      </svg>
      <p>{a}° {b?"clockwise":"anticlockwise"}</p>
      <button type="button" onClick={()=>change(1,1-b)}>Reverse direction</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide":"Show"} quarter marks</button>
    </div>;
  }
  if(model==="s7Sectors"){
    const {total,left,each,parts}=sectors(v);
    const caption=total+"° · "+[...parts.map(x=>x+"°"),m+" equal "+(m===1?"gap":"gaps")].join(" + ");
    return <div className={s.lab}>
      <p>{caption}</p>
      <Fan angles={left<=0?[total]:[...parts,...(n?Array(m).fill(each):[left])]} half={!!a} caption={left<=0?"No space for another angle":caption}/>
      {left<=0&&<p>Reduce the given angles to leave space.</p>}
      <button type="button" onClick={()=>change(5,1-n)}>{n?"Hide":"Show"} divisions</button>
    </div>;
  }
  if(model==="s7MoveRay"){
    const {gap,y}=rayPair(v),caption=a+"° + "+b+"° + "+c+"° + "+(d?y+"°":"y");
    return <div className={s.lab}>
      <Fan angles={[a,b,...(y>0?[c,y]:[gap])]} caption={y>0?caption:"Ray outside gap"}/>
      <p>{y>0?caption:"Move x below "+gap+"°"}</p>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide y":"Reveal y"}</button>
    </div>;
  }
  if(model==="s7Thirty"){
    const parts=pieces(v),ok=parts[3]>0;
    return <div className={s.lab}>
      <Fan angles={ok?parts:[360]} ticks caption={ok?"Four sectors in order A to D, divided into 30 degree parts":"No pieces for D"}/>
      <p>{ok?"A "+a+" · B "+b+" · C "+c+" · D ?":"Use fewer pieces for A, B or C."}</p>
    </div>;
  }
  const twin=model==="s7Glue",pair=twin?glue(v):joins[a-1],together=twin?d:c;
  return <div className={s.lab}>
    {pair?together?<Fan angles={cornerAngles(pair)} caption="Interior angles A to D clockwise from the top"/>:<Outline pair={pair} diagonal={twin||!!b}/>:
      <><Fan angles={[180]} half caption="These two angles fill or exceed a straight angle"/><p>Reduce the angles to make a triangle.</p></>}
    {twin?<button type="button" onClick={()=>change(2,1-c)}>{c?"Match ends":"Swap ends"}</button>:
      <button type="button" onClick={()=>change(1,1-b)} disabled={!!together}>{b?"Hide AC":"Draw AC"}</button>}
    <button type="button" onClick={()=>change(twin?3:2,1-together)}>{together?"Show outline":"Gather corners"}</button>
    {together&&pair&&<p>Clockwise from the top · A, B, C, D</p>}
  </div>;
}
