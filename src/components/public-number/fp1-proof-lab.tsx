import type {Activity,ActivityProps} from "@/lib/public-activities";
import {listFrom,reachable,type ProofPanel,type ProofTrial} from "@/lib/public-fp1-proof";
import {LessonFormula} from "../lesson-formula";
import {RootPlot,RootSelection,RatioGrid,RootMap} from "./fp1-root-plot";
import {RationalPlot} from "./fp1-rational-plot";
import {InversePlot} from "./fp2-inverse-pair";
import {TangentGraph} from "./fp2-tangent-plot";
import {IntegralGraph} from "./fp2-integral-plot";
import {ArcGraph} from "./fp2-arc-plot";
import {OdeGraph} from "./fp2-ode-plot";
import {ArgandGraph} from "./fp2-argand-plot";
import {RectangleGraph} from "./fp2-rectangle-plot";
import {PolarPlot} from "./fp1-polar-plot";
import {MatrixDisplay} from "./fp1-matrix-display";
import {MatrixPlane} from "./fp1-matrix-plane";
import {RailPlot,Modes,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Steps({p}:{p:Extract<ProofPanel,{kind:"steps"}>}){
  const {from,to,seeds,stride,focus}=p;
  const pitch=344/(to-from),x=(n:number)=>48+(n-from)*pitch;
  const reached=(n:number)=>reachable(n,seeds,stride);
  const y=(n:number)=>stride===1?175:(n-from)%2?226:132;
  return <>
    <text x="220" y="65">Start at {seeds.join(" and ")} · step +{stride}</text>
    {listFrom(from,to).map(n=>{
      const a=x(n),b=y(n),colour=reached(n)?jade:copper;
      return <g key={n} data-reached={reached(n)}>
        {n+stride<=to&&<path d={"M"+(a+16)+" "+b+"H"+(x(n+stride)-17)+"m-5 -5 5 5 -5 5"} stroke={colour} strokeWidth="2" strokeDasharray={reached(n)?"":"4 3"} fill="none"/>}
        <circle cx={a} cy={b} r="15" fill={colour} fillOpacity={reached(n) ? .18 : 0} stroke={colour} strokeWidth="2" strokeDasharray={reached(n)?"":"4 3"}/>
        {n===focus&&<circle cx={a} cy={b} r="20" className={s.axis}/>}
        <text x={a} y={b+6}>{n}</text>
        {seeds.includes(n)&&<text x={a} y={b-29}>Base</text>}
      </g>;
    })}
    <text x="220" y="298">Index {focus} · {reached(focus)?"reached":"not reached"}</text>
  </>;
}
function Square({side,corner}:{side:number;corner:boolean}){
  const w=214/(side+1);
  return <>
    {listFrom(0,side).map(i=>listFrom(0,side).map(j=>{
      const old=i<side&&j<side,blank=!corner&&i===side&&j===side;
      return <rect key={i+"-"+j} data-tile={blank?"gap":old?"given":"extra"} x={113+i*w} y={48+j*w}
        width={w-2} height={w-2} rx="2" fill={old?jade:copper} fillOpacity={blank ? 0 : old ? .24 : .65}
        stroke={old?jade:copper} strokeDasharray={blank?"4 3":""}/>;
    }))}
    <text x="220" y="299">{side**2} original + {2*side+Number(corner)} added</text>
  </>;
}
function Comparison({p}:{p:Extract<ProofPanel,{kind:"compare"}>}){
  return <>
    {[p.left,p.right].map(([heading,value,detail],k)=><g key={k} transform={"translate("+(114+212*k)+" 0)"}>
      <rect x="-94" y="70" width="188" height="148" rx="12" stroke={k?copper:jade} strokeWidth="2" fill={k?copper:jade} fillOpacity=".07"/>
      <text y="103">{heading}</text>
      <text y="153" style={{fontSize:26}}>{value}</text>
      <text y="193">{detail}</text>
    </g>)}
    <path d="M114 218V242H326V218M220 242V258" className={s.axis}/>
    <rect x="54" y="259" width="332" height="43" rx="15" fill={p.match?jade:copper} fillOpacity=".15"/>
    <text x="220" y="286">{p.verdict}</text>
  </>;
}
function Plot({p}:{p:Extract<ProofPanel,{kind:"plot"}>}){
  const {actual,claim,first,focus}=p;
  const min=Math.min(0,...actual,...claim),max=Math.max(1,...actual,...claim);
  const X=(k:number)=>52+336*k/(actual.length-1);
  const Y=(v:number)=>264-170*(v-min)/(max-min);
  const line=(a:number[])=>a.map((v,k)=>X(k)+","+Y(v)).join(" ");
  return <>
    <path d="M38 54H75" className={s.line}/><text x="120" y="60">Actual</text>
    <path d="M232 54H269" className={s.other}/><text x="334" y="60">Claim</text>
    <path d={"M40 84V274M40 "+Y(0)+"H400"} className={s.axis}/>
    <polyline className={s.line} points={line(actual)}/><polyline className={s.other} points={line(claim)}/>
    {actual.map((v,k)=><g key={k}>
      {k+first===focus&&<path d={"M"+X(k)+" 78V276"} className={s.guide}/>}
      <circle cx={X(k)} cy={Y(v)} r="6" stroke={jade} fill={paper} strokeWidth="3"/>
      <rect x={X(k)-3} y={Y(claim[k])-3} width="6" height="6" fill={copper}/>
      <text x={X(k)} y="302">{k+first}</text>
    </g>)}
  </>;
}
function Residues({p}:{p:Extract<ProofPanel,{kind:"residues"}>}){
  const {first,focus,divisor,values}=p;
  const X=(n:number)=>72+318*n/(values.length-1);
  const Y=(r:number)=>250-145*r/(divisor-1);
  return <>
    <text x="220" y="63">Remainder on division by {divisor}</text>
    {listFrom(0,divisor-1).map(r=><g key={r}>
      <text x="34" y={Y(r)+6}>{r}</text>
      <path d={"M52 "+Y(r)+"H409"} className={r?s.grid:s.axis}/>
    </g>)}
    {values.map((v,k)=>{
      const r=v%divisor;
      return <g key={k} data-remainder={r}>
        {k+first===focus&&<rect x={X(k)-16} y="84" width="32" height="190" rx="8" fill={jade} fillOpacity=".1" stroke={jade}/>}
        {r?<path fill={copper} d={"M"+X(k)+" "+(Y(r)-9)+"l9 9 -9 9 -9 -9Z"}/>:<circle cx={X(k)} cy={Y(r)} r="8" className={s.partner}/>}
        <text x={X(k)} y="303">{first+k}</text>
      </g>;
    })}
    <text x="34" y="303">n</text>
  </>;
}
function Bounds({p}:{p:Extract<ProofPanel,{kind:"bounds"}>}){
  const {first,focus,lower,upper,values}=p;
  const X=(n:number)=>70+322*n/(values.length-1);
  const min=Math.min(lower,...values),max=Math.max(upper,...values);
  const Y=(v:number)=>252-177*(v-min)/(max-min);
  const k=focus-first;
  return <>
    <rect x="56" y={Y(upper)} width="350" height={Y(lower)-Y(upper)} fill={jade} fillOpacity=".08"/>
    {[...new Set([min,lower,upper,max])].map(z=><g key={z}>
      <text x="31" y={Y(z)+6}>{z}</text>
      <path d={"M56 "+Y(z)+"H406"} className={z===lower||z===upper?s.guide:s.grid}/>
    </g>)}
    <polyline points={values.map((v,n)=>X(n)+","+Y(v)).join(" ")} className={s.line}/>
    {values.map((v,n)=><g key={n}>
      <circle cx={X(n)} cy={Y(v)} r="6" className={s.partner}/>
      <text x={X(n)} y="303">{n+first}</text>
    </g>)}
    <circle data-bound-focus={focus} cx={X(k)} cy={Y(values[k])} r="12" fill="none" stroke={copper} strokeWidth="3"/>
    <text x="31" y="303">n</text>
  </>;
}
function Coefficients({p}:{p:Extract<ProofPanel,{kind:"coefficients"}>}){
  const pitch=336/p.totals.length,x=(k:number)=>78+(k+.5)*pitch;
  return <>
    <text x="220" y="59">Denominator</text>
    {p.totals.map((_,k)=><text key={k} x={x(k)} y="89">{k+1}</text>)}
    <path d="M24 100H416M24 243H416" className={s.axis}/>
    {[...p.rows,p.totals].map((row,r)=>{
      const final=r===p.rows.length;
      return <g key={r} transform={"translate(0 "+(final?274:126+45*r)+")"}>
        <text x="48" y="6">{final?"Net":"Part "+(r+1)}</text>
        {row.map((v,k)=>{
          const colour=v<0?copper:jade;
          return <g key={k} transform={"translate("+x(k)+" 0)"} data-net={final?v:undefined}>
            {(final||v!==0)&&<rect x={-pitch*.43} width={pitch*.86} y="-17" height="34" rx="4" fill={colour}
              fillOpacity={v?(final ? .32 : .1):0} stroke={colour} strokeDasharray={v?"":"4 3"}/>}
            {(v!==0||final)&&<text y="6">{v}</text>}
          </g>;
        })}
      </g>;
    })}
  </>;
}
function Cancellation({p}:{p:Extract<ProofPanel,{kind:"cancel"}>}){
  const {terms,shift,cross}=p,count=terms.length-shift,step=394/terms.length;
  const x=(i:number)=>23+step*(i+.5);
  function item(value:string,i:number,bottom:boolean,match:boolean){
    const [num,den]=value.split("/"),width=Math.min(64,step-5);
    const col=bottom?copper:jade;
    return <g transform={"translate("+x(i)+" "+(bottom?237:110)+")"} data-cancelled={cross&&match}>
      <rect x={-width/2} y="-32" width={width} height="64" rx="6" stroke={col}
        fill={col} fillOpacity={match&&cross?0:.15} strokeDasharray={match&&cross?"4 3":""}/>
      <text y={den?-8:6}>{num}</text>
      {den&&<><path d="M-15 0H15" className={s.axis}/><text y="22">{den}</text></>}
      {match&&cross&&<path d="M-16 26L16 -26" stroke={col} strokeWidth="2.5"/>}
    </g>;
  }
  return <>
    <text x="220" y="61">Add</text>
    <text x="220" y="180">Subtract</text>
    {terms.map((v,h)=>{
      const both=h>=shift&&h<count;
      return <g key={h}>
        {h<count&&item(v,h,false,both)}
        {h>=shift&&item(v,h,true,both)}
      </g>;
    })}
    <text x="220" y="305">{cross?Math.max(0,count-shift)+" opposite pairs removed":"Match equal entries vertically"}</text>
  </>;
}
function Range({p}:{p:Extract<ProofPanel,{kind:"range"}>}){
  const {first,cut,values}=p,total=values.reduce((a,b)=>a+b,0);
  const removed=values.slice(0,cut).reduce((a,b)=>a+b,0),step=390/values.length;
  const divide=25+step*cut;
  return <>
    <text x="220" y="63">Index range · {first+cut} to {first+values.length-1}</text>
    <path d="M21 200H419" className={s.axis}/>
    {values.map((v,h)=>{
      const x=25+step*(h+.5),height=84*v/Math.max(1,...values),keep=h>=cut,col=keep?jade:copper;
      return <g key={h} data-kept={keep}>
        <rect x={x-step*.34} y={200-height} width={step*.68} height={height} stroke={col}
          fill={col} fillOpacity={keep ? .3 : .03} strokeDasharray={keep?"":"4 4"}/>
        <text x={x} y={190-height} style={values.length>10&&v>=100?{fontSize:14}:undefined}>{v}</text>
        <text x={x} y="226">{h+first}</text>
      </g>;
    })}
    <path d={"M"+divide+" 85V235"} stroke={copper} strokeWidth="2"/>
    <path d={"M"+divide+" 237v7H415v-7"} stroke={jade} strokeWidth="2" fill="none"/>
    <text x="220" y="276">Full {total} · remove {removed}</text>
    <text x="220" y="310">Keep {values.length-cut} · sum = {total-removed}</text>
  </>;
}
function Groups({p}:{p:Extract<ProofPanel,{kind:"groups"}>}){
  const cols=p.rows[0].length,step=282/cols,last=p.rows.length-1;
  const x=(i:number)=>22+step*(i+.5);
  return <>
    {listFrom(0,cols-1).map(i=><text key={i} x={x(i)} y="64">Term {i+1}</text>)}
    <text x="366" y="64">Group</text>
    {p.rows.map((row,h)=>{
      const total=row.reduce((s,v,i)=>s+(p.omitLast&&i===cols-1?0:v),0);
      return <g transform={"translate(0 "+(92+h*40)+")"} key={h} data-group-total={total}>
        {row.map((v,i)=>{
          const omitted=p.omitLast&&i===cols-1,col=v<0?copper:jade;
          return <g key={i} transform={"translate("+x(i)+" 0)"}>
            <rect x={-step/2+4} width={step-8} y="-16" height="32" rx="5" stroke={col}
              fill={col} fillOpacity={omitted?0:.11} strokeDasharray={omitted?"4 4":""}/>
            <text y="6" textDecoration={omitted?"line-through":"none"}>{v}</text>
          </g>;
        })}
        <rect x="321" y="-16" width="90" height="32" rx="5" fill={h===last?copper:jade} fillOpacity={h===last ? .28 : .1}/>
        <text x="366" y="6">{total}</text>
      </g>;
    })}
    <path d="M311 47V312" className={s.guide}/>
  </>;
}
function Bars({p}:{p:Extract<ProofPanel,{kind:"bars"}>}){
  const {values,labels,mark,summary}=p,step=380/values.length;
  const high=Math.max(0,...values),low=Math.min(0,...values);
  const y=(v:number)=>231-143*(v-low)/(high-low||1),zero=y(0),w=Math.min(65,step*.65);
  return <>
    <path d={"M22 "+zero+" H418"} className={s.axis}/>
    {values.map((v,i)=>{
      const x=30+step*(i+.5),fill=i===mark?copper:jade;
      return <g key={i} data-summand={v}>
        <rect x={x-w/2} width={w} y={Math.min(zero,y(v))} height={Math.abs(zero-y(v))}
          fill={fill} fillOpacity={i===mark ? .46 : .2} stroke={fill} strokeWidth="2"/>
        <text x={x} y={y(v)+(v<0?22:-10)}>{v}</text>
        <text x={x} y="280">{labels[i]}</text>
      </g>;
    })}
    <text x="220" y="313">{summary}</text>
  </>;
}
function CubeSquare({p}:{p:Extract<ProofPanel,{kind:"cubeSquare"}>}){
  const {size,previous}=p,side=size*(size+1)/2;
  return <>
    {listFrom(1,size).map(r=>{
      const outer=202*r*(r+1)/(2*side),inner=202*r*(r-1)/(2*side),last=r===size;
      return <path key={r} data-layer={r**3} transform="translate(119 52)"
        d={"M"+inner+" 0H"+outer+"V"+outer+"H0V"+inner+"H"+inner+"Z"}
        stroke={last?copper:jade} strokeWidth="1.5" strokeDasharray={last&&previous?"5 3":""}
        fill={last?copper:jade} fillOpacity={last?(previous?0:.48):r%2 ? .28 : .08}/>;
    })}
    <text x="220" y="284">Side {previous?side-size:side} · area {(previous?side-size:side)**2}</text>
    <text x="220" y="313">Outer layer · {size}³ = {size**3}</text>
  </>;
}
function Cycle({p}:{p:Extract<ProofPanel,{kind:"cycle"}>}){
  const points=[[220,77],[351,170],[220,263],[89,170]];
  return <>
    <path d="M288 79Q351 79 351 134m-6 -8 6 8 6 -8M351 206Q351 263 294 263m8 -6 -8 6 8 6M148 263Q89 263 89 206m-6 8 6 -8 6 8M89 134Q89 77 148 77m-8 -6 8 6 -8 6"
      stroke={copper} strokeWidth="2.5" fill="none"/>
    {p.labels.map((name,i)=>{
      const [x,y]=points[i],mark=i===p.phase;
      return <g key={name} transform={"translate("+x+" "+y+")"} data-phase={i} data-current={mark}>
        <rect x="-60" y="-24" width="120" height="48" rx="11" fill={jade} fillOpacity={mark ? .19 : .025}
          stroke={jade} strokeWidth={mark?3:1} strokeDasharray={mark?"":"4 4"}/>
        <text y="6">{name}</text>
      </g>;
    })}
    <text x="220" y="138">Order {p.turns}</text>
    <text x="220" y="175">Factor</text>
    <text x="220" y="207" style={{fontSize:24}}>{p.factor}</text>
  </>;
}
function Matrices({p}:{p:Extract<ProofPanel,{kind:"matrices"}>}){
  const {left,right,product,cell}=p,row=Math.floor(cell/2),col=cell%2;
  return <>
    {[left,right,product].map((a,k)=><g key={k} transform={"translate("+(k===0?111:k===1?329:220)+" "+(k===2?230:96)+")"}>
      <path d="M-76 -48H-89V48H-76M76 -48H89V48H76" className={s.axis}/>
      {a.map((v,h)=>{
        const x=h%2?42:-42,y=h<2?-22:22;
        const mark=k===0?Math.floor(h/2)===row:k===1?h%2===col:h===cell;
        return <g key={h} data-matrix-entry={v}>
          {mark&&<rect x={x-39} y={y-19} width="78" height="38" rx="6" fill={k===1?copper:jade}
            fillOpacity=".16" stroke={k===1?copper:jade} strokeDasharray={k===1?"5 3":""}/>}
          <text x={x} y={y+6}>{v}</text>
        </g>;
      })}
    </g>)}
    <text x="220" y="102">×</text><text x="220" y="168">=</text>
    <text x="220" y="311">Row {row+1} × column {col+1} gives {product[cell]}</text>
  </>;
}
export function ProofLab({trial:t,activity,values,change}:{
  trial:ProofTrial;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  const [k,j,view]=values,[[step,lo,hi,by],[flag]]=activity.fields,p=t.panel;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.title+". "+t.guide+" "+t.caption+". "+t.report}
      lo={lo} hi={hi} probe={k} move={i=>change(0,i)} caption={t.caption}>
      {p.kind==="steps"?<Steps p={p}/>:p.kind==="square"?<Square side={p.side} corner={p.corner}/>:
        p.kind==="planeMap"?<MatrixPlane p={p}/>:
        p.kind==="inversePair"?<InversePlot p={p}/>:
        p.kind==="tangentPlot"?<TangentGraph p={p}/>:
        p.kind==="integralPlot"?<IntegralGraph p={p}/>:
        p.kind==="arcPlot"?<ArcGraph p={p}/>:
        p.kind==="ode"?<OdeGraph p={p}/>:
        p.kind==="argandPlot"?<ArgandGraph p={p}/>:
        p.kind==="rectanglePlot"?<RectangleGraph p={p}/>:
        p.kind==="matrixBoard"?<MatrixDisplay p={p}/>:
        p.kind==="polar"?<PolarPlot p={p}/>:
        p.kind==="rational"?<RationalPlot p={p}/>:p.kind==="rootMap"?<RootMap p={p}/>:p.kind==="ratios"?<RatioGrid p={p}/>:p.kind==="selection"?<RootSelection p={p}/>:p.kind==="polynomial"?<RootPlot p={p}/>:p.kind==="coefficients"?<Coefficients p={p}/>:p.kind==="cancel"?<Cancellation p={p}/>:p.kind==="range"?<Range p={p}/>:p.kind==="groups"?<Groups p={p}/>:p.kind==="bars"?<Bars p={p}/>:p.kind==="cubeSquare"?<CubeSquare p={p}/>:
        p.kind==="cycle"?<Cycle p={p}/>:p.kind==="matrices"?<Matrices p={p}/>:p.kind==="bounds"?<Bounds p={p}/>:p.kind==="compare"?<Comparison p={p}/>:p.kind==="residues"?<Residues p={p}/>:<Plot p={p}/>}
    </RailPlot>
    <p>{t.guide}</p>
    <div>
      <button type="button" disabled={k<=lo} onClick={()=>change(0,k-by)}>Decrease {step}</button>
      <button type="button" disabled={k>=hi} onClick={()=>change(0,k+by)}>Increase {step}</button>
      <button type="button" aria-pressed={!!j} onClick={()=>change(1,1-j)}>{flag}</button>
    </div>
    <Modes view={view} choose={i=>change(2,i)}/>
    {view>0&&<><p><LessonFormula tex={t.bridge}/></p><p>{t.hint}</p></>}
    {view===2&&<>
      <p data-proof-report>{t.report}</p>
      <table>
        <caption>{t.table.caption}</caption>
        <thead><tr>{t.table.head.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{t.table.rows.map(([label,...cells])=><tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((v,i)=><td key={i}>{v}</td>)}
        </tr>)}</tbody>
      </table>
    </>}
  </div>;
}
