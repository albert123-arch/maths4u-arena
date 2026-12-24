import type {ActivityProps} from "@/lib/public-activities";
import {alignedPoints,sixTiles,type PointDistancesModel} from "@/lib/public-s7-the-distance-between-two-points-tools";
import s from "./curve-plane.module.css";

export default function PointDistancesLab({model,values:v,change}:ActivityProps<PointDistancesModel>){
  const [a,b,k,vertical,show,reveal]=v;
  if(model==="s7SixTiles"){
    const {P,Q,corner}=sixTiles(v),unit=Math.min(100/k,93/vertical);
    const w=unit*k,h=unit*vertical,x=180-1.5*w,y=125+h;
    return <div className={s.lab}>
      <p>Lower left ({a}, {b}) · upper right ({corner.join(", ")})</p>
      <svg viewBox="0 0 360 252" role="img" aria-label="Three columns by two rows. P is one width right and one height up. Q is two widths right and two heights up.">
        <g transform={"translate("+x+" "+y+")"}>
          {Array.from({length:6},(_,i)=><rect key={i} x={w*(i%3)} y={-h*(1+Math.floor(i/3))} width={w} height={h} className={s.axis}
            style={{fill:i%2?"var(--jade)":"var(--copper)",fillOpacity:.15}}/>)}
          <circle r="4" className={s.dot}/><circle cx={3*w} cy={-2*h} r="4" className={s.dot}/>
          <circle cx={w} cy={-h} r="5" className={s.partner}/><circle cx={2*w} cy={-2*h} r="5" className={s.point}/>
          <text x={w-21} y={-h-5}>P</text><text x={2*w-6} y={-2*h-10}>Q</text>
        </g>
      </svg>
      {show===1&&<p>P ({P.join(", ")}) · Q ({Q.join(", ")})</p>}
      <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide coordinates":"Reveal coordinates"}</button>
    </div>;
  }
  const {A,B,step,gap}=alignedPoints(v);
  const lo=Math.min(0,a,b)-1,hi=Math.max(0,a,b)+1;
  const xy=(n:number)=>vertical?[150,253-(n-lo)*218/(hi-lo)]:[32+(n-lo)*296/(hi-lo),95];
  const [x,y]=xy(a),[u,w]=xy(b),[z,t]=xy(0);
  return <div className={s.lab}>
    <p>A ({A.join(", ")}) · B ({B.join(", ")})</p>
    <svg viewBox={vertical?"0 0 360 290":"0 0 360 186"} role="img" aria-label={"From A ("+A.join(", ")+") to B ("+B.join(", ")+") on "+(vertical?"a vertical":"a horizontal")+" line"}>
      <path className={s.axis} d={vertical?"M150 18V270":"M14 95H346"}/>
      {show===1&&<>
        {Array.from({length:Math.floor(hi)-Math.ceil(lo)+1},(_,i)=>{
          const [p,q]=xy(i+Math.ceil(lo));
          return <path key={i} className={s.grid} d={vertical?"M"+(p-6)+" "+q+"h12":"M"+p+" "+(q-6)+"v12"}/>;
        })}
        <path className={s.guide} d={vertical?"M80 "+t+"H150":"M"+z+" 95v64"}/>
        <text x={vertical?67:z} y={vertical?t+5:178} textAnchor="middle">0</text>
      </>}
      <path className={s.line} d={"M"+x+" "+y+"L"+u+" "+w}/>
      <circle cx={x} cy={y} r="6" className={s.partner}/>
      <rect x={u-5} y={w-5} width="10" height="10" fill="var(--copper)"/>
      <text x={vertical?115:x} y={vertical?y+5:68} textAnchor="middle">A</text>
      <text x={vertical?185:u} y={vertical?w+5:130} textAnchor="middle">B</text>
      {a===b&&<text x="255" y="22" textAnchor="middle">Same point</text>}
    </svg>
    <p>{vertical?"Vertical · x":"Horizontal · y"} = {k}{reveal?" · change "+step+" · gap "+gap:""}</p>
    <button type="button" onClick={()=>change(3,1-vertical)}>{vertical?"Make horizontal":"Make vertical"}</button>
    <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide ruler":"Show ruler"}</button>
    <button type="button" onClick={()=>change(5,1-reveal)}>{reveal?"Hide gap":"Show gap"}</button>
  </div>;
}
