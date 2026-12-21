import {useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {bill,entries,plugProduct,plugValue,sideLengths,substituteNumber as number,substitutionLabs,triangleOK,type SubstitutionModel} from "@/lib/public-substitution-tools";
import s from "./substitution-lab.module.css";

const jade="var(--jade)",copper="var(--copper)",ink="currentColor",soft="var(--soft)",edge="var(--edge)";
const sign=(n:number)=>n<0?" − "+(-n):" + "+n;
const formula=(a:number,b:number,c:number)=>(a?a+"x²"+sign(b):b)+"x"+sign(c);
function Box({x,y,label,accent}:{x:number;y:number;label:string;accent?:string}){
  return <g transform={"translate("+x+" "+y+")"}>
    <rect x="-108" y="-23" width="216" height="46" rx="8" fill={accent||soft} stroke={accent||edge}/>
    <text y="7" fontWeight="bold" fontSize={label.length>14?16:20} fill={accent?"var(--on)":ink}>{label}</text>
  </g>;
}
function Plot({values}:Pick<ActivityProps,"values">){
  const [,a,b,c]=values,rows=entries(values),[row,setRow]=useState(2);
  const low=Math.min(0,...rows.map(r=>r[1])),high=Math.max(0,...rows.map(r=>r[1]));
  const x=(i:number)=>85+98*i,y=(n:number)=>193-148*(n-low)/Math.max(1,high-low);
  const [input,output]=rows[row];
  return <>
    <strong>y = {formula(a,b,c)}</strong>
    <svg viewBox="0 0 520 237" role="img" aria-label={"Table points, selected x "+input+" and y "+output}>
      <path d={"M42 "+y(0)+"H499"} stroke={ink} strokeWidth="2"/>
      {rows.map(([t,u],i)=><g key={i}>
        <path d={"M"+x(i)+" 37V206"} stroke={edge} strokeDasharray="4 4"/>
        <circle cx={x(i)} cy={y(u)} r={i===row?9:6} fill={row===i?copper:jade}/>
        <text x={x(i)} y={y(u)-15} fill={row===i?copper:ink} fontSize="19">{u}</text>
        <text x={x(i)} y="230" fontSize="17">x = {t}</text>
      </g>)}
    </svg>
    <table><caption>Choose a row to trace the substitution</caption>
      <thead><tr><th scope="col">x</th><th scope="col">Substitute</th><th scope="col">y</th></tr></thead>
      <tbody>{rows.map(([t,u],i)=><tr key={i} data-selected={row===i}>
        <th scope="row"><button onClick={()=>setRow(i)} aria-pressed={row===i}>{t}</button></th>
        <td>{a?a+" × "+number(t)+"²"+sign(b):b} × {number(t)}{sign(c)}</td><td>{u}</td>
      </tr>)}</tbody>
    </table>
  </>;
}
export default function SubstitutionLab({model,values}:ActivityProps<SubstitutionModel>){
  const [a,b,c,d]=values;
  const [open,toggle]=useState(false);
  if(model==="valueTable")return <div className={s.visual}><Plot values={values}/></div>;
  function draw(){
    switch(model){
      case "plugIn":
        return <>
          <text x="260" y="26">x = {a}</text>
          <path d="M260 36V216" stroke={ink} strokeWidth="2"/>
          <Box x={260} y={70} label={b+" × "+number(a)} accent={jade}/>
          <Box x={260} y={145} label={(open?plugProduct(a,b):"Product")+sign(c)} accent={copper}/>
          <Box x={260} y={218} label={open?String(plugValue(a,b,c)):"Output ?"}/>
        </>;
      case "quadInput":case "twoInputs":{
        const square=model==="quadInput",first=square?b*a*a:c*a,second=square?c*a:d*b;
        return <>
          <text x="260" y="25">{square?"x = "+a:"A = "+a+" · B = "+b}</text>
          <path d="M132 60V145L260 214L388 145V60" stroke={ink} strokeWidth="2" fill="none"/>
          <Box x={132} y={66} label={(square?b:c)+" × "+number(a)+(square?"²":"")} accent={jade}/>
          <Box x={388} y={66} label={(square?c:d)+" × "+number(square?a:b)} accent={copper}/>
          <Box x={132} y={138} label={open?String(first):"First term"}/>
          <Box x={388} y={138} label={open?String(second):"Second term"}/>
          <Box x={260} y={222} label={open?String(first+second+(square?d:0)):square?"Sum"+sign(d):"Sum ?"}/>
        </>;
      }
      case "fence":{
        const [l,w]=sideLengths(values),scale=Math.min(350/l,150/w),x=260-l*scale/2,y=119-w*scale/2;
        return <>
          <rect x={x} y={y} width={l*scale} height={w*scale} fill="var(--tint)"/>
          {[y,238-y].map(t=><path key={t} d={"M"+x+" "+t+"H"+(520-x)} stroke={jade} strokeWidth="5"/>)}
          {[x,520-x].map(t=><path key={t} d={"M"+t+" "+y+"V"+(238-y)} stroke={copper} strokeWidth="5"/>)}
          <text x="260" y={y-14} fill={jade}>L = {b}x{sign(c)}</text>
          <text x={520-x+38} y="125" fill={copper}>W</text>
          <text x="260" y="239">W = x{sign(d)} · x = {a}</text>
        </>;
      }
      case "triangleSides":{
        if(!triangleOK(values)){
          const [p,q,r]=[a,b,c].sort((u,v)=>u-v),scale=420/r;
          return <>
            <path d="M50 57H470" stroke={jade} strokeWidth="7"/>
            <path d={"M50 134h"+p*scale+"M470 134h-"+q*scale} stroke={copper} strokeWidth="7"/>
            <text x="260" y="35">Longest side · {r}</text>
            <text x="260" y="175">{p} + {q} = {p+q}</text>
            <text x="260" y="222">{p+q===r?"A straight line":"There is a gap"}</text>
          </>;
        }
        const u=(a*a+b*b-c*c)/(2*a),h=Math.sqrt(Math.max(0,b*b-u*u)),lo=Math.min(0,u),hi=Math.max(a,u);
        const scale=Math.min(360/(hi-lo),168/h),x=(n:number)=>260+(n-(lo+hi)/2)*scale;
        const y=207-h*scale;
        return <>
          <polygon points={x(0)+",207 "+x(a)+",207 "+x(u)+","+y} fill="var(--tint)" stroke={jade} strokeWidth="3"/>
          <text x={(x(0)+x(a))/2} y="239">{a}</text>
          <text x={(x(0)+x(u))/2-28} y={(207+y)/2-6}>{b}</text>
          <text x={(x(a)+x(u))/2+28} y={(207+y)/2-6}>{c}</text>
        </>;
      }
      case "cancelRatio":case "excluded":{
        const x=(n:number)=>260+17*n;
        return <>
          <text x="260" y="31">Divisor = x − {number(b)}</text>
          <path d="M39 133H481" stroke={ink} strokeWidth="2"/>
          {[-12,-8,-4,0,4,8,12].map(t=><g key={t}>
            <path d={"M"+x(t)+" 126v14"} stroke={ink}/>
            <text x={x(t)} y="164" fontSize="18">{t}</text>
          </g>)}
          <circle cx={x(b)} cy="133" r="10" stroke={copper} strokeWidth="4" fill="var(--page)"/>
          <path d={"M"+x(a)+" 86v29l-8 -10m8 10l8 -10"} fill="none" stroke={jade} strokeWidth="3"/>
          <text x={x(a)} y="74">x = {a}</text>
          <text x="260" y="213">{model==="cancelRatio"?c*(a-b):c} ÷ {number(a-b)}</text>
          <text x="260" y="247" fill={copper}>Hole at {b}</text>
        </>;
      }
      case "trapeziumArea":{
        const scale=Math.min(370/Math.max(a,b),153/c),h=c*scale;
        const width=a*scale,top=b*scale;
        return <>
          <polygon points={"70,202 "+(70+width)+",202 "+(70+top)+","+(202-h)+" 70,"+(202-h)} stroke={jade} strokeWidth="3" fill="var(--tint)"/>
          <path d={"M70 202V"+(202-h)} stroke={copper} strokeWidth="4"/>
          <path d="M70 191h11v11" stroke={ink} strokeWidth="1.5" fill="none"/>
          <text x={70+width/2} y="235">a = {a}</text>
          <text x={70+top/2} y={188-h}>b = {b}</text>
          <text x="34" y={207-h/2} fill={copper}>{c}</text>
        </>;
      }
      case "unitBill":{
        const sub=bill([a,b,0]),total=bill(values),width=420/Math.max(total,0.01);
        return <>
          <text x="260" y="40">{a} units at {b.toFixed(2)} each</text>
          <rect x="50" y="78" width={sub*width} height="76" fill={jade}/>
          <rect x={50+sub*width} y="78" width={c*width} height="76" fill={copper}/>
          {Array.from({length:a},(_,i)=><path key={i} d={"M"+(50+i*b*width)+" 78v76"} stroke="var(--page)"/>)}
          <text x="260" y="196" fill={jade}>Items · {sub.toFixed(2)}</text>
          <text x="260" y="235" fill={copper}>Fixed charge · {c.toFixed(2)}</text>
        </>;
      }
    }
  }
  return <div className={s.visual}>
    <svg viewBox="0 0 520 265" role="img" aria-label={substitutionLabs[model].title+" · "+substitutionLabs[model].fields.map(([key],i)=>key+" "+values[i]).join(", ")}>{draw()}</svg>
    {["plugIn","quadInput","twoInputs"].includes(model)&&<button aria-pressed={open} onClick={()=>toggle(!open)}>{open?"Cover values":"Reveal values"}</button>}
  </div>;
}
