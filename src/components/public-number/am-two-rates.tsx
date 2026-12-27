import {decimal} from "@/lib/public-am-derived-function-tools";
import s from "./curve-plane.module.css";

const short=(x:number)=>decimal(Number(x.toFixed(4)));

export function TwoRates({labels,parts,view}:{
  labels:[string,string];parts:[number,number]|null;view:number;
}){
  if(!parts)return <text x="220" y="253">No gradient at this input</text>;
  const [a,b]=parts,total=a+b,scale=109/Math.max(Math.abs(a),Math.abs(b),Math.abs(total),1e-8);
  return <g data-rates>
    <path d="M213 194V309" className={s.axis}/>
    {[a,b,total].map((n,i)=>{
      const y=211+i*40,width=n*scale,hide=i===2&&view===0;
      return <g key={i} data-contribution={i}>
        <text x="50" y={y+5}>{i===2?"Total":labels[i]}</text>
        <path d={"M102 "+y+"H324"} className={s.grid}/>
        {!hide&&<rect x={213+Math.min(0,width)} y={y-8} width={Math.abs(width)} height="16"
          fill={["var(--jade)","var(--copper)","currentColor"][i]}/>}
        <text x="382" y={y+5}>{view===2?short(n):hide?"?":n>0?"+":n<0?"−":"0"}</text>
      </g>;
    })}
  </g>;
}

export function FactorTable({data}:{data:[number,number,number,number]}){
  return <table>
    <caption>Values and rates at the same input</caption>
    <thead><tr>{["u","u′","v","v′"].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
    <tbody><tr>{data.map((n,i)=><td key={i}>{short(n)}</td>)}</tr></tbody>
  </table>;
}

export function FactorPairs({data}:{data:[number,number,number,number]}){
  const [u,du,v,dv]=data;
  return <g data-factor-pairs>
    <path d="M120 76L320 148M120 148L320 76" className={s.grid}/>
    <path d="M120 148L320 76" className={s.line}/>
    <path d="M120 76L320 148" className={s.other}/>
    {[[120,76,u],[120,148,du],[320,76,v],[320,148,dv]].map(([x,y,n],i)=>
      <g key={i}>
        <rect x={x-49} y={y-19} width="98" height="38" rx="7" fill="var(--page)" stroke="currentColor"/>
        <text x={x} y={y+6}>{["u","u′","v","v′"][i]} = {decimal(n)}</text>
      </g>)}
  </g>;
}
