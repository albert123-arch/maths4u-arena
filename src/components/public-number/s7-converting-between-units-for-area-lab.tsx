import type {ActivityProps} from "@/lib/public-activities";
import {scaleSquare,tiledCorner,type AreaUnitsModel} from "@/lib/public-s7-converting-between-units-for-area-tools";
import s from "./curve-plane.module.css";

function lattice(x:number,y:number,n:number,m:number,u:number){
  return <g className={s.grid}>
    {Array.from({length:n-1},(_,i)=><line key={i} x1={x+(i+1)*u} x2={x+(i+1)*u} y1={y} y2={y+m*u}/>)}
    {Array.from({length:m-1},(_,i)=><line key={i} x1={x} x2={x+n*u} y1={y+(i+1)*u} y2={y+(i+1)*u}/>)}
  </g>;
}

export default function AreaUnitsLab({model,values:v,change}:ActivityProps<AreaUnitsModel>){
  const [a,b,,,edge,split]=v;
  if(model==="s7InsideUnit"){
    const r=scaleSquare(v),u=160/r.side,label=a===3?r.large:"1 "+r.large;
    return <div className={s.lab}>
      <svg viewBox="0 0 360 237" role="img" aria-label={"Square of side "+label+". Highlighted area "+r.marked+" "+r.small+"². Right panel enlarges the bottom left corner."}>
        <text x="90" y="24" textAnchor="middle">{label} across</text>
        <text x="276" y="24" textAnchor="middle">Corner detail</text>
        <rect x="10" y="38" width="160" height="160" className={s.line}/>
        {lattice(10,38,10,10,16)}
        <rect x="10" y={198-(b===2?160:u)} width={b?160:u} height={b===2?160:u} fill="var(--copper)" opacity=".62"/>
        <rect x="10" y={198-10*u} width={10*u} height={10*u} className={s.guide}/>
        <rect x="206" y="58" width="140" height="140" className={s.span}/>
        <rect x="206" y={b===2?58:184} width={b?140:14} height={b===2?140:14} fill="var(--copper)" opacity=".45"/>
        {lattice(206,58,10,10,14)}
        <text x="90" y="224" textAnchor="middle">{r.side} {r.small}</text>
        <text x="276" y="224" textAnchor="middle">10 {r.small}</text>
      </svg>
      <p>Each large grid step on the left is {r.side/10} {r.small}. Each step on the right is 1 {r.small}.</p>
      <p>{["One square","A complete row","All rows"][b]} · {r.marked} {r.small}²</p>
      <button type="button" onClick={()=>change(1,(b+1)%3)}>{["Complete a row","Fill all rows","Start with one"][b]}</button>
      <button type="button" onClick={()=>change(0,(a+1)%4)}>Next unit pair</button>
    </div>;
  }
  const {cutWidth:w,cutHeight:h,removed}=tiledCorner(v),u=Math.min(320/a,198/b),x=180-a*u/2,y=30;
  const cut=x+(a-w)*u;
  return <div className={s.lab}>
    <svg viewBox="0 0 360 246" role="img" aria-label={a+" tiles across and "+b+" high. "+(removed?"Top right cut "+w+" across by "+h+" high.":"No corner cut.")}>
      <text x="180" y="20" textAnchor="middle">{a} × {b} before cutting</text>
      {lattice(x,y,a,b,u)}
      {removed>0&&<>
        <rect x={cut} y={y} width={w*u} height={h*u} fill="var(--page)"/>
        <rect x={cut} y={y} width={w*u} height={h*u} className={s.other}/>
      </>}
      {removed?<path d={"M"+x+" "+y+"H"+cut+"v"+h*u+"h"+w*u+"V"+(y+b*u)+"H"+x+"Z"} className={s.line}/>:<rect x={x} y={y} width={u*a} height={u*b} className={s.line}/>}
      {split===1&&removed>0&&<line x1={x} y1={y+h*u} x2={cut} y2={y+h*u} className={s.guide}/>}
    </svg>
    <p>{removed?"Cut · "+w+" × "+h:"Whole rectangle"} · tile edge {edge} cm</p>
    {split===1&&<p>{removed?(a-w)+" × "+h+" + "+a+" × "+(b-h):a+" × "+b} tiles</p>}
    <button type="button" onClick={()=>change(5,1-split)}>{split?"Hide split":"Show split"}</button>
    <button type="button" onClick={()=>change(4,edge>50?edge-50:edge*2)}>{edge>50?"Reduce by 50 cm":"Double tile edge"}</button>
  </div>;
}
