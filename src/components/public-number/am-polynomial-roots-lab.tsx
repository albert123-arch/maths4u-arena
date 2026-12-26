import type {ActivityProps} from "@/lib/public-activities";
import {cubicData,cubicPieces} from "@/lib/public-am-cubic-graphs-tools";
import {collectPolynomials,factorProbe,polyText,powerSlots,rootProduct,type AmPolynomialRootsModel} from "@/lib/public-am-polynomial-roots-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmPolynomialRootsModel>;
function Bars({row,caption,terms=false}:{row:number[];caption:string;terms?:boolean}){
  const labels=["x⁴","x³","x²","x","1"].slice(-row.length);
  const height=79/Math.max(1,...row.map(Math.abs)),width=432/row.length;
  return <>
    <p>{caption}</p>
    <svg role="img" aria-label={caption+" · "+row.join(", ")} viewBox="0 0 440 259">
      <path d="M6 107H434" className={s.axis}/>
      {row.map((value,i)=>{
        const x=4+(i+0.5)*width,y=107-value*height;
        return <g key={i} data-column={value}>
          <rect x={x-24} y={Math.min(107,y)} width="48" height={Math.abs(y-107)}
            fill={value<0?"var(--copper)":"var(--jade)"}/>
          <text x={x} y={value<0?y+21:y-9} textAnchor="middle">{value}</text>
          <text x={x} y="239" textAnchor="middle">{terms?["Cubic","Square","Linear","Constant"][i]:labels[i]}</text>
        </g>;
      })}
    </svg>
  </>;
}

function Views({names,values,change}:{names:string[];values:number[];change:Props["change"]}){
  return <div>{names.map((name,i)=>
    <button type="button" key={name} aria-pressed={values.at(-1)===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>;
}

function Product({values,change}:Props){
  const {k,roots,product,pair,total,distinct}=rootProduct(values),view=values.at(-1)!;
  const [a,b,c]=roots,cubic=roots.length===3?cubicData("amCubicAxes",[a,b,c,Math.abs(k),Number(k<0),0,0]):null;
  const q=(x:number)=>k*(x-a)*(x-b),ys0=cubic?cubic.turning.map(cubic.f):[q((a+b)/2)];
  const intercept=total.at(-1)!,span=Math.max(0.5,Math.abs(intercept),...ys0.map(Math.abs));
  const ys=ticks(Math.min(0,...ys0,intercept)-span*0.2,Math.max(0,...ys0,intercept)+span*0.2,5);
  const xs=ticks(Math.min(0,...roots)-0.9,Math.max(0,...roots)+0.9,5);
  return <>
    <p><LessonFormula tex={"y="+product}/></p>
    <CurvePlane xs={xs} ys={ys} label={"Graph of the product. Roots "+distinct.join(", ")+". Vertical intercept "+intercept+"."}>
      {({x,y,lo,hi})=>{
        const mid=(lo+hi)/2;
        const path=cubic?cubicPieces(cubic,lo,hi,false).map(({l,r,start,left,right,end},i)=>{
          const h=(r-l)/3;
          return (i?"":"M"+x(l)+" "+y(start))+"C"+x(l+h)+" "+y(left)+" "+x(r-h)+" "+y(right)+" "+x(r)+" "+y(end);
        }).join(""):"M"+x(lo)+" "+y(q(lo))+"Q"+x(mid)+" "+y(2*q(mid)-(q(lo)+q(hi))/2)+" "+x(hi)+" "+y(q(hi));
        return <>
          <path className={s.line} data-product={roots.length} d={path}/>
          <rect className={s.dot} x={x(0)-5} y={y(intercept)-5} width="10" height="10"/>
          {distinct.map(r=><circle className={s.point} data-zero={r} key={r} cx={x(r)} cy={y(0)} r="5"/>)}
        </>;
      }}
    </CurvePlane>
    <Views names={["Product",cubic?"First two factors":"Cross terms","Expand"]} values={values} change={change}/>
    <div>
      <button type="button" onClick={()=>change(1,a)}>Match roots 1 and 2</button>
      {cubic&&<button type="button" onClick={()=>change(2,0)}>Third root at zero</button>}
      <button type="button" onClick={()=>change(values.length-2,k<0?0:1)}>Reverse sign</button>
    </div>
    {view>0&&<>
      <p>{cubic?"First pair with scale":"Two products before collecting the linear terms"}</p>
      {cubic?<LessonFormula tex={polyText(pair)}/>:<LessonFormula tex={polyText([-k*b,0])+"\\quad\\text{and}\\quad "+polyText([-k*a,0])}/>}
      {view===2&&<>
        <p data-expanded={total.join(",")}><LessonFormula tex={"y="+polyText(total)}/></p>
        <p>x-intercepts {distinct.map(r=>"("+r+", 0)").join(", ")} · y-intercept (0, {intercept})</p>
      </>}
    </>}
  </>;
}

export default function AmPolynomialRootsLab(props:Props){
  const {values,change,model}=props,view=values.at(-1)!;
  function activity(){
    if(model==="amPowerSlots"){
      const {slots,input,outside,report}=powerSlots(values);
      return <>
        <p><LessonFormula tex={input}/></p>
        <div>{["No extra term","Square root","Reciprocal","Fourth power","Subtract 2x³"].map((name,i)=>
          <button type="button" key={name} aria-pressed={view===i} onClick={()=>change(4,i)}>{name}</button>)}</div>
        <Bars caption={outside?"Coefficients of the polynomial part only":"Coefficients after collecting"} row={slots}/>
        <p data-degree="true">{report}</p>
      </>;
    }
    if(model==="amPolyCollect"){
      const {first,second,subtract,signed,total}=collectPolynomials(values);
      return <>
        <p><LessonFormula tex={"P(x)="+polyText(first)}/></p>
        <p><LessonFormula tex={"Q(x)="+polyText(second)}/></p>
        <div>{["Add Q","Subtract Q"].map((name,i)=>
          <button type="button" key={name} aria-pressed={Number(subtract)===i} onClick={()=>change(8,i)}>{name}</button>)}</div>
        <Bars caption={view===2?"Resulting coefficients":"Coefficients of P"} row={view===2?total:first}/>
        <Views names={["Expressions","Line up","Combine"]} values={values} change={change}/>
        {view>0&&<table>
          <caption>Match like powers</caption>
          <thead><tr><th scope="col">Row</th>{["x³","x²","x","1"].map(key=><th key={key} scope="col">{key}</th>)}</tr></thead>
          <tbody>{[first,signed,total].slice(0,view+1).map((row,i)=><tr key={i}>
            <th scope="row">{["P",subtract?"−Q":"+Q","Sum"][i]}</th>
            {row.map((n,j)=><td key={j}>{n}</td>)}
          </tr>)}</tbody>
        </table>}
        {view===2&&<p data-total={total.join(",")}><LessonFormula tex={(subtract?"P-Q":"P+Q")+"="+polyText(total)}/></p>}
      </>;
    }
    if(model==="amFactorProbe"){
      const {coeff,parts,factor,x,value}=factorProbe(values);
      return <>
        <p><LessonFormula tex={"f(x)="+polyText(coeff)}/></p>
        <p>Test <LessonFormula tex={factor}/> at x = {x}</p>
        <Bars row={view?parts:coeff} terms={view>0} caption={view?"Term values at x = "+x:"Coefficients of f"}/>
        <Views names={["Coefficients","Evaluate terms","Add terms"]} values={values} change={change}/>
        <div>
          <button type="button" onClick={()=>change(4,-x)}>Opposite input</button>
          <button type="button" onClick={()=>change(4,0)}>Test zero</button>
        </div>
        {view===2&&<p data-test={value}><LessonFormula tex={"f("+x+")="+value}/>{" · "}
          <LessonFormula tex={factor}/>{value===0?" is a factor.":" is not a factor."}</p>}
      </>;
    }
    return <Product {...props}/>;
  }
  return <div className={s.lab+" "+s.wideAxis}>{activity()}</div>;
}
