import type {ActivityProps} from "@/lib/public-activities";
import {divisionRows,findQuadratic,leadingTrial,quotientText,rebuildDivision,type AmLongDivisionModel} from "@/lib/public-am-long-division-tools";
import {polyText} from "@/lib/public-am-polynomial-roots-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmLongDivisionModel>;
type Row={label:string;cells:number[];column?:number;sum?:boolean};
const labels=["x³","x²","x","1"];
function Grid({rows,show=String}:{rows:Row[];show?:(n:number)=>string}){
  const text=rows.map(row=>row.label+" "+row.cells.map(show).join(", ")).join(". ");
  const height=44+rows.length*39;
  return <svg viewBox={"0 0 440 "+height} role="img" aria-label={"Columns x cubed, x squared, x and constant. "+text}>
    {labels.map((label,i)=><g key={label}>
      <text textAnchor="middle" x={114+i*92} y="24">{label}</text>
      <path d={"M"+(68+i*92)+" 5V"+(height-6)} className={s.grid}/>
    </g>)}
    <path d="M5 35H434" className={s.axis}/>
    {rows.map(({label,cells,column,sum},j)=>
      <g key={j} transform={"translate(0 "+(37+j*39)+")"} data-row={cells.map(show).join(",")}>
        {sum&&<path d="M5 0H434" className={s.guide}/>}
        <text textAnchor="middle" x="34" y="26">{label}</text>
        {cells.map((v,i)=>{
          const value=show(v).replace("-","−");
          return <g key={i}>
            {i===column&&<rect x={72+i*92} width="84" y="4" height="31" rx="5" fill="var(--jade)" opacity=".18"/>}
            <text x={114+i*92} y="26" textAnchor="middle" textLength={value.length>7?78:undefined} lengthAdjust="spacingAndGlyphs">{value}</text>
          </g>;
        })}
      </g>)}
  </svg>;
}
function Views({values,change,names}:{values:number[];change:Props["change"];names:string[]}){
  return <div>{names.map((label,i)=><button key={label} type="button" aria-pressed={values.at(-1)===i}
    onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>;
}
function Given({input,divisor}:{input:string;divisor:string}){
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>Divisor <LessonFormula tex={divisor}/></p>
  </>;
}

function Lead({values,change}:Props){
  const d=leadingTrial(values);
  return <>
    <Given {...d}/>
    <p>Subtract <LessonFormula tex={"("+d.divisor+")("+quotientText([d.product[0]/d.m,0,0],d.scale)+")"}/></p>
    <Grid show={d.show} rows={[{label:"P",cells:d.initial,column:0},{label:"−",cells:d.product,column:0},
      {label:"Left",cells:d.after,column:0,sum:true}]}/>
    <Views names={["Try k","Use exact term"]} values={values} change={change}/>
    <p data-chosen={d.chosen}>k = {d.chosen} · {d.cancelled?"Cubic term cancelled":"Cubic coefficient left "+d.show(d.after[0])}</p>
    <p>Subtract every entry in the second row, including its sign.</p>
    <button type="button" onClick={()=>change(5,-values[5])}>Reverse offset</button>
  </>;
}

function Steps({model,values,change}:Props){
  const d=divisionRows(model,values);
  const rows:Row[]=[{label:"P",cells:d.initial,column:0}];
  d.visible.forEach(({product,after},i)=>{
    rows.push({label:"−",cells:product,column:i},{label:i===2?"R":"Left",cells:after,column:i+1,sum:true});
  });
  const last=d.visible.at(-1),before=d.visible.at(-2)?.after??d.initial;
  return <>
    <Given {...d}/>
    <Grid rows={rows} show={d.show}/>
    <Views names={["Start","First","Second","Third"]} values={values} change={change}/>
    {last?<p data-step={d.count}>Divide {d.show(before[d.count-1])} by {d.m} to get {d.show(last.term)}. Subtract the whole product row.</p>:
      <p>Predict the first coefficient. What cancels the cubic column?</p>}
    {last&&<p data-quotient={d.quotient.slice(0,d.count).join(",")}>{d.count<3?"Quotient so far":"Quotient"} <LessonFormula tex={quotientText(d.partial,d.scale)}/></p>}
    {d.count===3?<p data-remainder={d.R}>Remainder {d.R} · {d.R==="0"?"exact division":"a constant is left"}</p>:
      <button type="button" onClick={()=>change(values.length-1,d.count+1)}>Next subtraction →</button>}
    {model==="amDivideScale"&&<button type="button" onClick={()=>change(4,d.m===2?3:2)}>Swap multiplier</button>}
  </>;
}

function Rebuild({values,change}:Props){
  const d=rebuildDivision(values);
  const rows:Row[]=[{label:"mxQ",cells:d.linear},{label:"nQ",cells:d.constant}];
  if(d.view>0)rows.push({label:"Sum",cells:d.product,sum:true});
  if(d.view===2)rows.push({label:"+ R",cells:d.remainder,column:3},{label:"P",cells:d.coeff,column:3,sum:true});
  return <>
    <p>Divisor <LessonFormula tex={d.divisor}/> · R = {d.R}</p>
    <p><LessonFormula tex={"Q(x)="+d.quotient}/></p>
    <p>Multiply Q by <LessonFormula tex={polyText([d.m,0])}/> and by {d.n}. Add by columns.</p>
    <Grid rows={rows}/>
    <Views names={["Products","Combine","Restore R"]} values={values} change={change}/>
    {d.view>0&&<p><LessonFormula tex={"("+d.divisor+")Q(x)="+polyText(d.product)}/></p>}
    {d.view===2&&<p data-dividend={d.coeff.join(",")}><LessonFormula tex={"P(x)="+d.input}/></p>}
    <button type="button" onClick={()=>change(5,0)}>Set R to zero</button>
  </>;
}

function Factor({values,change}:Props){
  const d=findQuadratic(values);
  const scale=92/Math.max(1,...d.probes.map(p=>Math.abs(p.y)));
  return <>
    <Given {...d}/>
    <p>Tap a column to test r. Bars show P(r).</p>
    <svg viewBox="0 0 440 269" role="img" aria-label={"Candidate inputs and values. "+d.probes.map(p=>p.x+" gives "+p.y).join(". ")}>
      <path d="M4 125H436" className={s.axis}/>
      {d.probes.map(({x,y},i)=>{
        const h=125-y*scale,chosen=x===d.r;
        return <g key={x} transform={"translate("+(28+i*48)+" 0)"} data-candidate={x} style={{cursor:"pointer"}} onClick={()=>change(4,x)}>
          <rect x="-23" width="46" y="3" height="260" rx="5" fill="var(--jade)" opacity={chosen?0.15:0}/>
          <path d={"M0 125V"+h} strokeWidth="18" stroke={chosen?"var(--copper)":"var(--jade)"}/>
          <circle cy={h} cx="0" r={chosen?6:4} className={chosen?s.point:s.partner}/>
          <text x="0" y="247" textAnchor="middle">{x}</text>
        </g>;
      })}
    </svg>
    <p data-height={d.height}>P({d.r}) = {d.height} · {d.factor?"factor confirmed":"non-zero remainder"}</p>
    <Views names={["Test","Quotient","Check product"]} values={values} change={change}/>
    {d.view>0&&<p data-quadratic={d.quotient.join(",")}><LessonFormula tex={"Q(x)="+quotientText(d.terms,1)}/></p>}
    {d.view===2&&<>
      <p><LessonFormula tex={"P(x)=("+d.divisor+")Q(x)"+(d.height>0?"+":"")+(d.factor?"":d.R)}/></p>
      <p>{d.factor?"The divisor times Q gives P exactly.":"The product needs a correction of "+d.R+"."}</p>
    </>}
  </>;
}

export default function AmLongDivisionLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="amDivideLead"?<Lead {...props}/>:model==="amDivideRebuild"?<Rebuild {...props}/>:
      model==="amDivideFactor"?<Factor {...props}/>:<Steps {...props}/>}
  </div>;
}
