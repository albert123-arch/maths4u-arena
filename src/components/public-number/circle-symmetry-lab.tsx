import type {ActivityProps} from "@/lib/public-activities";
import {chord,chordDepth,touchPair,type CircleSymmetryModel} from "@/lib/public-circle-symmetry-tools";
import s from "./curve-plane.module.css";

function Point({x,y,label,dx=0,dy=0}:{x:number;y:number;label:string;dx?:number;dy?:number}){
  return <g><circle className={s.dot} cx={x} cy={y} r="4.5"/><text x={x+dx} y={y+dy+6} textAnchor="middle">{label}</text></g>;
}
function ChordPlot({v,depth}:{v:number[];depth:boolean}){
  const p=depth?chordDepth(v):null,r=p?.r??v[0],ratio=120/r;
  const d=p?.offset??v[1],h=p?.half??chord(r,d);
  const compare=!p&&!!v[3],guide=p?!!v[2]:!!v[4],both=compare&&d===0&&v[2]===0;
  const caption=p?"AB = "+2*p.half+" · MS = "+p.depth:"Radius "+r+" · upper distance "+d+(compare?" · lower distance "+v[2]:"");
  function segment(a:number,b:number|null,upper:boolean){
    const y=ratio*a,sign=upper?-1:1;
    if(b===null)return a===r?<line x1="-148" x2="148" y1={y} y2={y} className={s.other}/>:null;
    const x=b*ratio;
    return <g>
      {guide&&<path className={s.guide} d={"M"+(-x)+" "+y+"L0 0L"+x+" "+y}/>}
      <line className={s.span} x1={-x} x2={x} y1={y} y2={y}/>
      {guide&&Math.abs(y)>13&&x>14&&<path className={s.axis} d={"M0 "+(y-12*Math.sign(y))+"h12V"+y}/>}
      <Point x={-x} y={y} dx={-14} dy={sign*9} label={upper?"A":"C"}/>
      <Point x={x} y={y} dx={14} dy={sign*9} label={upper?"B":"D"}/>
      {upper&&<Point x={0} y={y} dx={-14} dy={14} label={y===0&&guide?"M = O":"M"}/>}
    </g>;
  }
  return <>
    <p>{caption}</p>
    <svg viewBox="-170 -164 340 328" role="img" aria-label={caption+". Perpendicular through the centre."} style={{maxWidth:390}}>
      <circle className={s.line} r="120"/>
      <path className={s.axis} d="M0 -120V120"/>
      {segment(d===0?0:-d,h,true)}
      {compare&&!both&&segment(v[2],chord(r,v[2]),false)}
      {p&&<Point x={0} y={-120} dy={-19} label="S"/>}
      {guide&&(d!==0||h===null)&&<Point x={0} y={0} dx={15} dy={d>=0?12:-12} label="O"/>}
    </svg>
    {both&&<p>The chords coincide on a diameter.</p>}
    {!p&&(h===null||compare&&v[2]>=r)&&<p>A line at the radius touches once. Beyond the radius it misses the circle.</p>}
  </>;
}
function TangentPlot({model,v}:{model:"csTangent"|"csAngle";v:number[]}){
  const {r,op,x,y,length}=touchPair(model,v);
  const k=Math.min(125/r,380/(op+r)),radius=r*k,u=x*k,w=y*k,end=op*k;
  const guide=!!v.at(-2),join=!!v.at(-1);
  const caption=model==="csAngle"?"Angle APB = "+v[0]+"°":"Radius "+r+" · PA "+length;
  const size=Math.min(12,radius/3,k*length/3);
  return <>
    <p>{caption}</p>
    <svg viewBox={((end-radius)/2-228)+" -162 456 324"} role="img" aria-label={caption+". Tangents PA and PB reflected across OP."}>
      <circle className={s.line} r={radius}/>
      <line className={s.guide} x1="0" x2={end} y1="0" y2="0"/>
      {join&&<line className={s.axis} x1={u} x2={u} y1={-w} y2={w}/>}
      {[-1,1].map(dir=>{
        const a=-size*x/r,b=-size*dir*y/r,c=size*(op-x)/length,d=-size*dir*y/length;
        return <g key={dir}>
          <line className={s.span} x1={u} y1={dir*w} x2={end} y2="0"/>
          {guide&&<>
            <line className={s.axis} x1="0" y1="0" x2={u} y2={dir*w}/>
            <path className={s.axis} d={"M"+(u+a)+" "+(dir*w+b)+"l"+c+" "+d+" "+(-a)+" "+(-b)}/>
          </>}
          <Point x={u} y={dir*w} dx={10} dy={dir*16} label={dir<0?"A":"B"}/>
        </g>;
      })}
      <Point x={0} y={0} dx={-16} label="O"/>
      <Point x={end} y={0} dx={18} label="P"/>
    </svg>
  </>;
}
export default function CircleSymmetryLab({model,values:v,change}:ActivityProps<CircleSymmetryModel>){
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  return <div className={s.lab}>
    {model==="csChord"||model==="csDepth"?<>
      <ChordPlot v={v} depth={model==="csDepth"}/>
      {model==="csChord"?<>{toggle(3,"Compare")}{toggle(4,"Show radii")}</>:toggle(2,"Show centre")}
    </>:<>
      <TangentPlot model={model} v={v}/>
      {toggle(v.length-2,"Show radii")}{toggle(v.length-1,"Join contacts")}
    </>}
  </div>;
}
