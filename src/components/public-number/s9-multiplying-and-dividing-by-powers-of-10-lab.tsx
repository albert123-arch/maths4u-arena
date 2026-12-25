import type {ActivityProps} from "@/lib/public-activities";
import {scaleShape9,shift9,type PowerScale9Model} from "@/lib/public-s9-multiplying-and-dividing-by-powers-of-10-tools";
import {boxMesh,projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

function Lattice({angle,rotate}:{angle:number;rotate:(a:number)=>void}){
  const mesh=boxMesh(10,10,10),view=projectSolid(mesh,angle,24);
  function lerp(p:Point3,q:Point3,i:number):Point3{return p.map((x,k)=>x+(q[k]-x)*i/10) as Point3}
  return <TurnStage turn={angle} rotate={rotate} label="A ten by ten by ten cube with ten layers of one hundred small cubes">
    {view.visible.map(({index,path})=>{
      const [a,b,c,d]=mesh.faces[index].map(i=>mesh.points[i]);
      const at=(p:Point3,q:Point3,i:number)=>view.point(lerp(p,q,i));
      return <g key={index}>
        <polygon points={path} fill="var(--jade)" fillOpacity={index===0?".36":".16"} stroke="currentColor" strokeWidth="2"/>
        {Array.from({length:9},(_,j)=>j+1).map(i=><path key={i} d={"M"+at(a,b,i)+"L"+at(d,c,i)+"M"+at(a,d,i)+"L"+at(b,c,i)} stroke="currentColor" strokeWidth="1" opacity=".75"/>)}
      </g>;
    })}
  </TurnStage>;
}
export default function PowerScale9Lab({model,values:v,change}:ActivityProps<PowerScale9Model>){
  const [a,b,c,d,e]=v;
  if(model==="s9PowerShift"){
    const r=shift9(v),digits=String(a),start=digits.length-1-b,finish=start+r.move;
    const high=Math.max(start,finish,0)+1,low=Math.min(-b,r.move-b,0)-1;
    const width=Math.min(51,456/(high-low+1)),x=(i:number)=>245+width*((high+low)/2-i);
    return <div className={s.lab}>
      <p>{r.input} {d?"÷":"×"} 10<sup>{c}</sup></p>
      <svg role="img" viewBox="0 0 490 208" aria-label={"Digit block from power "+start+(e?" to power "+finish:" before the shift")}>
        {Array.from({length:high-low+1},(_,j)=>high-j).map(i=><g key={i} textAnchor="middle">
          <rect x={x(i)-width/2} y="39" width={width} height="149" className={s.grid}/>
          {i===0&&<rect x={x(i)-width/2} y="39" width={width} height="149" fill="var(--jade)" fillOpacity=".22"/>}
          <text x={x(i)} y="27">{i}</text>
          <text x={x(i)} y="68">{digits[start-i]??(i<=Math.max(start,0)&&i>=-b?"0":"")}</text>
          {!!e&&<text x={x(i)} y="171">{digits[finish-i]??(i<=Math.max(finish,0)&&i>=Math.min(0,r.move-b)?"0":"")}</text>}
        </g>)}
        {!!e&&digits.split("").map((_,i)=><path key={i} className={!i?s.span:s.guide} d={"M"+x(start-i)+" 80L"+x(finish-i)+" 147"}/>)}
      </svg>
      <p>Column 0 · units</p>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Divide instead</button>
      <button type="button" onClick={()=>change(2,-c)}>Reverse exponent</button>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Show shift</button>
      {!!e&&<p>Result {r.output} · {r.move===0?"no change":Math.abs(r.move)+" places "+(r.move>0?"left":"right")}</p>}
    </div>;
  }
  const r=scaleShape9(v);
  return <div className={s.lab}>
    <p>Side {b} → {r.length} · {["length","area","volume"][a-1]}</p>
    {a===3?<Lattice angle={d} rotate={x=>change(3,x)}/>:<svg role="img" viewBox="0 0 480 248" aria-label={a===1?"One line split into ten equal parts":"Ten rows with ten unit squares in each row"}>
      {Array.from({length:a===1?10:100},(_,i)=>a===1?
        <path key={i} d={"M"+(40+40*i)+" 121h40m-40 -10v20m40 -20v20"} className={i===0?s.span:s.axis}/>:
        <rect key={i} x={130+i%10*22} y={14+Math.floor(i/10)*22} width="22" height="22" fill={i===0?"var(--copper)":"var(--jade)"} fillOpacity={i===0?.7:.2} stroke="currentColor"/>)}
    </svg>}
    <p>{c===0?"No scale change. The grid shows a reference step.":(c>0?"Part to whole":"Whole to part")+" · "+Math.abs(c)+(Math.abs(c)===1?" step":" steps")}</p>
    <button type="button" onClick={()=>change(0,a%3+1)}>Next dimension</button>
    <button type="button" onClick={()=>change(2,-c)}>Reverse scale</button>
    <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Compare measures</button>
    {!!e&&<p>Power {r.power} · {r.original} × {r.factor} = {r.result}</p>}
  </div>;
}
