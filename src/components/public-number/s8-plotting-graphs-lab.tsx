import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {visibleLine,plotTable,onGrid,testPair,comparePlots,lineValue,type Plotting8Model} from "@/lib/public-s8-plotting-graphs-tools";

export function Grid8({sx,sy,description,children}:{sx:number;sy:number;description:string;children:React.ReactNode}){
  return <svg viewBox="0 0 452 422" role="img" aria-label={description+". Each square is "+sx+" across and "+sy+" up."}>
    {Array.from({length:21},(_,i)=><path className={s.grid} key={i} d={"M"+(56+i*17)+" 39V379M56 "+(39+i*17)+"H396"}/>)}
    <path d="M44 209H410l-8 -5m8 5l-8 5M226 390V25l-5 8m5 -8l5 8" className={s.axis}/>
    <text x="418" y="215">x</text><text x="237" y="26">y</text>
    {[-10,-5,0,5,10].map(i=><g key={i}>
      <text x={226+17*i} y="409" textAnchor="middle">{i*sx}</text>
      <text x="48" y={215-17*i} textAnchor="end">{i*sy}</text>
      {i!==0&&<path d={"M"+(226+17*i)+" 204v10M221 "+(209-17*i)+"h10"} className={s.axis}/>}
    </g>)}
    <text x="217" y="229" textAnchor="end">O</text>
    <g transform={"translate(226 209) scale("+17/sx+" "+(-17/sy)+")"}>{children}</g>
  </svg>;
}

export function GridLine8({m,c,sx,sy,second=false}:{m:number;c:number;sx:number;sy:number;second?:boolean}){
  const v=visibleLine(m,c,sx,sy);
  return v&&<line x1={v[0]} y1={v[1]} x2={v[2]} y2={v[3]} vectorEffect="non-scaling-stroke" className={second?s.other:s.line}/>;
}
export function GridPoint8({x,y,sx,sy,square=false,small=false}:{x:number;y:number;sx:number;sy:number;square?:boolean;small?:boolean}){
  if(!onGrid(x,y,sx,sy))return null;
  return <g transform={"translate("+x+" "+y+") scale("+sx/17+" "+sy/17+")"}>
    {square?<rect x="-8" y="-8" width="16" height="16" className={s.span}/>:<circle cx="0" cy="0" r={small?4:6} className={small?s.partner:s.point}/>}
  </g>;
}
export const lineLabel8=(m:number,c:number)=>"y = "+(m===0?c:(m===1?"":m===-1?"−":m)+"x"+(c>0?" + "+c:c<0?" − "+Math.abs(c):""));

export default function Plotting8Lab({model,values:v,change}:ActivityProps<Plotting8Model>){
  const [m,c]=v,table=model==="s8PlotTable",pair=model==="s8PlotPair";
  const i=table?3:pair?5:4,sx=v[i],sy=v[i+1],x=v[pair?4:2],y=lineValue(m,c,x),view=v[5],axes={sx,sy};
  const B=pair?comparePlots(v).second:0;
  const values=table?plotTable(v):[];
  const description=table?"Table centred at ("+x+", "+y+"). "+["Axes only","Five table entries, visible points marked","Table and line"][view]:
    pair?"Solid A at "+y+", dashed B at "+B+" when x = "+x:"Proposed ("+x+", "+v[3]+"), expected y = "+testPair(v).expected;
  return <div className={s.lab}>
    <p>{pair?"A (solid) · ":""}{lineLabel8(m,c)}{pair&&<><br/>B (dashed) · {lineLabel8(v[2],v[3])}</>}</p>
    <Grid8 {...axes} description={description}>
      {(!table||view===2)&&<GridLine8 {...axes} m={m} c={c}/>}
      {pair&&<GridLine8 {...axes} m={v[2]} c={v[3]} second/>}
      {!table&&Math.abs(x)<=10*sx&&<line x1={x} x2={x} y1={-10*sy} y2={10*sy} className={s.guide} vectorEffect="non-scaling-stroke"/>}
      {table?view>0&&values.map(([u,w],j)=><GridPoint8 {...axes} key={j} x={u} y={w} small={j!==2}/>):<>
        <GridPoint8 {...axes} x={x} y={y}/>
        <GridPoint8 {...axes} x={x} y={pair?B:v[3]} square/>
      </>}
    </Grid8>
    <p>Each square · {sx} across, {sy} up</p>
    {table?<>
      {["Table only","Plot points","Draw line"].map((name,j)=><button type="button" key={name} onClick={()=>change(5,j)} aria-pressed={view===j}>{name}</button>)}
      <table><caption>Inputs and outputs</caption><thead><tr><th scope="col">x</th><th scope="col">y</th><th scope="col">Position</th></tr></thead>
        <tbody>{values.map(([u,w])=><tr key={u}><th scope="row">{u}</th><td>{w}</td><td>{onGrid(u,w,sx,sy)?"In view":"Off grid"}</td></tr>)}</tbody>
      </table>
    </>:<>
      <p>{pair?"Circle A, square B":"Circle on line, square proposed"} · x = {x}</p>
      {(!onGrid(x,y,sx,sy)||!onGrid(x,pair?B:v[3],sx,sy))&&<p>At least one marker is outside this grid.</p>}
      <button type="button" disabled={x>=60} onClick={()=>change(pair?4:2,Math.min(60,x+1))}>One unit right</button>
    </>}
  </div>;
}
