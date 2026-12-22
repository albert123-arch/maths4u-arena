import type {ActivityProps} from "@/lib/public-activities";
import {value} from "@/lib/public-fractions-tools";
import {clear,combine,denominators,equation,errors,intersection,replaceY,rows,segment,tally,term,type Row,type SimultaneousModel} from "@/lib/public-simultaneous-tools";
import s from "./simultaneous-lab.module.css";

const X=(x:number)=>255+34*x,Y=(y:number)=>251-34*y;
const ticks=Array.from({length:13},(_,i)=>i-6);
function sample([a,b,c]:Row){
  const pts=ticks.flatMap(x=>ticks.filter(y=>a*x+b*y===c).map(y=>"("+x+", "+y+")"));
  return [pts[0],pts[Math.floor(pts.length/2)],pts.at(-1)];
}
function Plot({values:[i,x,y,reveal,show]}:{values:number[]}){
  const lines=rows(i),point=intersection(i),u=x/2,v=y/2;
  return <>
    <svg viewBox="0 0 510 498" role="img" aria-label={"Solid "+equation(lines[0])+", dashed "+equation(lines[1])+", trial ("+u+", "+v+")"+(reveal?", "+point.label:"")}>
      {ticks.map(z=><g key={z}>
        <path className={z?s.grid:s.axis} d={"M"+X(z)+" 47V455M51 "+Y(z)+"H459"}/>
        {z%2===0&&<><text x={X(z)} y="485">{z}</text><text x="25" y={Y(z)+7}>{z}</text></>}
      </g>)}
      <text x="486" y="258">x</text><text x="255" y="29">y</text>
      {lines.map((row,j)=><polyline key={j} className={j?s.dashed:s.line} points={segment(row).map(([a,b])=>X(a)+","+Y(b)).join(" ")}/>)}
      <circle className={s.ring} cx={X(u)} cy={Y(v)} r="10"/>
      {!!reveal&&point.x!==undefined&&<circle cx={X(point.x)} cy={Y(point.y)} r="6" fill="currentColor"/>}
    </svg>
    <p>Trial ({u}, {v}){!!reveal&&" · "+point.label}</p>
    {!!show&&<table><caption>Three points on each line</caption><tbody>
      {lines.map((row,j)=><tr key={j}><th scope="row">{j?"II":"I"}</th>{sample(row).map(p=><td key={p}>{p}</td>)}</tr>)}
    </tbody></table>}
  </>;
}
function Coefficients({heading,data}:{heading:string;data:(number|string)[][]}){
  return <svg viewBox={"0 0 510 "+(58+60*data.length)} role="img" aria-label={heading+" · x, y, right side · "+data.map(r=>r.join(", ")).join(" then ")}>
    {["x","y","Right side"].map((v,j)=><text key={v} x={85+170*j} y="32">{v}</text>)}
    {data.map((row,i)=>row.map((n,j)=><g transform={"translate("+(7+170*j)+" "+(50+i*60)+")"} key={3*i+j}>
      <rect width="156" height="52" rx="6" className={n===0?s.cancel:s.box}/>
      <text x="78" y="34">{n}</text>
    </g>))}
  </svg>;
}
export default function SimultaneousLab({model,values,change}:ActivityProps<SimultaneousModel>){
  const [i,x,y,t,h]=values;
  const flip=(k:number,no:string,yes:string)=><button type="button" aria-pressed={!!values[k]} onClick={()=>change(k,1-values[k])}>{values[k]?yes:no}</button>;
  const step=(k:number,delta:number,off:boolean,label:string)=><button type="button" disabled={off} onClick={()=>change(k,values[k]+delta)}>{label}</button>;
  if(model==="slCount"){
    const r=tally(values);
    return <div className={s.lab}>
      <p>{i} tokens · triangles worth 2 · squares worth 5</p>
      <svg viewBox="0 0 510 198" role="img" aria-label={r.y<0?"Invalid selection":x+" triangles and "+r.y+" squares"}>
        {r.y<0?<text x="255" y="99">Reduce the number of twos</text>:Array.from({length:i},(_,k)=>
          <g key={k} transform={"translate("+(30+k%10*50)+" "+(39+Math.floor(k/10)*85)+")"}>
            {k<x?<path className={s.triangle} d="M0 -20L20 16H-20Z"/>:<rect className={s.square} x="-16" y="-16" width="32" height="32"/>}
            {!!y&&<text x="0" y="46">{k<x?2:5}</text>}
          </g>)}
      </svg>
      {step(1,-1,x===0,"More fives")}{step(1,1,x>=i,"More twos")}{flip(2,"Label points","Hide points")}
    </div>;
  }
  if(model==="slClear"){
    const [a,b,n,d]=denominators[i-1],sign=rows(i+52)[0][1]<0?" − ":" + ";
    return <div className={s.lab}>
      <p>x/{a}{sign}y/{b} = {value(n,d)}</p>
      <p>Multiply all terms by {x}</p>
      <Coefficients heading="Fraction coefficients" data={[[value(1,a),value(sign===" − "?-1:1,b),value(n,d)],...(y?[clear(values).entries]:[])]}/>
      {step(1,-1,x<=1,"−1 factor")}{step(1,1,x>=60,"+1 factor")}{flip(2,"Show row","Hide row")}
    </div>;
  }
  const [one,two]=rows(i);
  const pair=<p>I · {equation(one)}<br/>II · {equation(two)}</p>;
  if(model==="slGraph")return <div className={s.lab}>
    {pair}<Plot values={values}/>
    {flip(3,"Reveal meeting","Hide meeting")}{flip(4,"Show table","Hide table")}
    <div>{step(1,-1,x<=-12,"x − ½")}{step(1,1,x>=12,"x + ½")}{step(2,-1,y<=-12,"y − ½")}{step(2,1,y>=12,"y + ½")}</div>
  </div>;
  if(model==="slTest"){
    const checks=errors(values);
    return <div className={s.lab}>
      {pair}<p>Trial ({value(x,t)}, {value(y,t)})</p>
      <svg viewBox="0 0 510 200" role="img" aria-label={h?checks.map((n,j)=>"Row "+(j+1)+" difference "+value(n,t)).join(", "):"Two left sides compared with their targets"}>
        {["Left side","Target"].map((v,j)=><text key={j} x={130+j*250} y="31">{v}</text>)}
        {[one,two].map((r,j)=><g key={j} transform={"translate(0 "+(74+75*j)+")"}>
          <rect className={s.box} x="40" y="-29" width="180" height="58" rx="6"/>
          <text x="130" y="8">{h?value(checks[j]+r[2]*t,t):j?"II":"I"}</text>
          <text x="255" y="8">{h?(checks[j]===0?"=":checks[j]<0?"<":">"):"?"}</text>
          <text x="380" y="8">{r[2]}</text>
        </g>)}
      </svg>
      {flip(4,"Show balances","Hide balances")}
    </div>;
  }
  if(model==="slSub"){
    const r=replaceY(values),rhs=term(-one[0],"x")+(one[2]>0?"+":"")+one[2];
    return <div className={s.lab}>
      {pair}<p>y = {rhs}</p>
      <svg viewBox="0 0 510 146" role="img" aria-label={"x "+x+" gives y "+r.y+". Row 2 gives "+r.trial+" with target "+two[2]}>
        {["x","y","Row II"].map((v,j)=><g key={v} transform={"translate("+(j*177+78)+" 0)"}>
          <text x="0" y="30">{v}</text><rect className={s.box} x="-61" y="48" width="122" height="70" rx="10"/>
          <text x="0" y="92">{[x,r.y,r.trial][j]}</text>
        </g>)}
        <path className={s.line} d="M147 83h36m-10 -10 10 10 -10 10M324 83h36m-10 -10 10 10 -10 10"/>
      </svg>
      {!!y&&<p>{term(two[0],"x")}{two[1]>0?"+":""}{term(two[1],"("+rhs+")")} = {two[2]}<br/>{term(r.left,"x")} = {r.right}</p>}
      {step(1,-1,x<=-10,"x − 1")}{step(1,1,x>=10,"x + 1")}{flip(2,"Substitute","Hide substitution")}
    </div>;
  }
  return <div className={s.lab}>
    {pair}<p>{x} × I {t?"−":"+"} {y} × II</p>
    <Coefficients heading="Scaled rows" data={[one.map(n=>x*n),two.map(n=>y*n),...(h?[combine(values)]:[])]}/>
    {!!h&&<p>Result · {equation(combine(values))}</p>}
    {flip(3,"Subtract","Add")}{flip(4,"Combine","Hide result")}
  </div>;
}
