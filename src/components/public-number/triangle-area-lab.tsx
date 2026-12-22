import type {ActivityProps} from "@/lib/public-activities";
import {altitude,diagonals,splitArea,type TriangleAreaModel} from "@/lib/public-triangle-area-tools";
import {approx,rad} from "@/lib/public-right-triangle-ratios-tools";
import s from "./triangle-area-lab.module.css";

type Point=[number,number];
type Props=ActivityProps<TriangleAreaModel>;
function fit(points:Point[]){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  const k=Math.min(310/w,182/h);
  return points.map(([u,v]):Point=>[208+k*(u-x-w/2),144+k*(v-y-h/2)]);
}
const polygon=(...points:Point[])=>points.map(p=>p.join(",")).join(" ");
function Pin({p:[x,y],name,dx=0,dy=0}:{p:Point;name:string;dx?:number;dy?:number}){
  return <><circle cx={x} cy={y} r="4"/><text x={x+dx} y={y+dy}>{name}</text></>;
}
function Drop({p:[x,y],base:[u,v]}:{p:Point;base:Point}){
  const t=Math.sign(y-v)*10,d=Math.sign(u-x)||1;
  return <>
    <path className={s.alt} d={"M"+x+" "+y+"V"+v+"H"+u}/>
    {Math.abs(y-v)>16&&<path className={s.mark} d={"M"+x+" "+(v+t)+"h"+d*10+"v"+(-t)}/>}
  </>;
}
function Heights({values:v,model,change}:Props){
  const split=model==="taSplit",flag=v.length-1,show=!!v[flag];
  const upper=altitude(v),lower=split?splitArea(v).second:null;
  const [a,b,c,d]=fit([[0,0],[v[0],0],[upper.x,-upper.height],lower?[lower.x,lower.height]:[0,0]]);
  return <>
    <svg viewBox="0 0 416 290" role="img" aria-label={"AB is a horizontal base of length "+v[0]+". AC makes "+v[2]+" degrees with AB."+(lower?" D lies below AB at angle "+v[4]+" degrees.":"")+(show?" Dashed lines mark perpendicular heights.":"")}>
      <polygon className={s.upper} points={polygon(a,b,c)}/>
      {lower&&<polygon className={s.lower} points={polygon(a,b,d)}/>}
      {show&&<><Drop p={c} base={a}/>{lower&&<Drop p={d} base={a}/>}</>}
      <Pin p={a} name="A" dx={-18} dy={6}/><Pin p={b} name="B" dx={18} dy={6}/>
      <Pin p={c} name="C" dy={-11}/>{lower&&<Pin p={d} name="D" dy={26}/>}
    </svg>
    <button type="button" aria-pressed={show} onClick={()=>change(flag,1-v[flag])}>{split?"Both heights":"Drop height"}</button>
    <button type="button" onClick={()=>change(2,180-v[2])}>Use supplement</button>
    {show&&<p>Height from C ≈ {approx(upper.height)}{lower?" · from D ≈ "+approx(lower.height):""}</p>}
  </>;
}
function Cross({values:v,change}:Props){
  const {l,r,u,v:bottom,pieces}=diagonals(v),cos=Math.cos(v[2]*rad),sin=Math.sin(v[2]*rad);
  const [a,b,c,d,o]=fit([[-l,0],[r,0],[u*cos,-u*sin],[-bottom*cos,bottom*sin],[0,0]]);
  const show=!!v[5];
  return <>
    <svg viewBox="0 0 416 290" role="img" aria-label={"AB and CD cross at O at "+v[2]+" degrees. AO is "+v[3]+" percent of AB. CO is "+v[4]+" percent of CD."}>
      <polygon points={polygon(a,c,b,d)} className={s.upper}/>
      {show&&<><polygon points={polygon(a,c,o)} className={s.lower}/><polygon points={polygon(b,d,o)} className={s.lower}/></>}
      <polyline points={polygon(a,b,o,c,d)} className={s.mark}/>
      <Pin p={a} name="A" dx={-16} dy={6}/><Pin p={b} name="B" dx={16} dy={6}/>
      <Pin p={c} name="C" dy={-10}/><Pin p={d} name="D" dy={26}/><Pin p={o} name="O" dx={cos>0?-11:11} dy={-9}/>
    </svg>
    <button type="button" aria-pressed={show} onClick={()=>change(5,1-v[5])}>Four pieces</button>
    {show&&<p>{["AOC","BOC","BOD","AOD"].map((label,i)=>label+" ≈ "+approx(pieces[i])).join(" · ")}</p>}
  </>;
}

export default function TriangleAreaLab(props:Props){
  return <div className={s.lab}>{props.model==="taCross"?<Cross {...props}/>:<Heights {...props}/>}</div>;
}
