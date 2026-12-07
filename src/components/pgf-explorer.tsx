"use client";
import {useId,useState,type ReactNode}from"react";
import katex from"katex";
import {Button,Input}from"./controls";
import{weightsDistribution,pgfTex,distributionMoments,transformDistribution,convolutionModel,repeatedGeometric,fractionTex,probabilityValue,displayDecimal,type ProbabilityPoint}from"@/lib/pgf-exploration-model";
import styles from"./pgf-explorer.module.css";
export type PgfExploration="pgf-builder"|"pgf-convolution"|"pgf-transform"|"pgf-series";
function Formula({tex}:{tex:string}){return <div className="math-content"><span dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:true,throwOnError:true,trust:false,strict:"ignore",maxSize:20,maxExpand:1000})}}/></div>;}
function ProbabilityBars({points,id,label}:{points:ProbabilityPoint[];id:string;label:string}){
 const visible=points.filter(v=>v.p.n>0),low=Math.min(...visible.map(v=>v.x)),high=Math.max(...visible.map(v=>v.x)),range=Math.max(1,high-low),xx=(x:number)=>60+(high===low?140:(x-low)*280/range),top=Math.min(1,Math.ceil(Math.max(...visible.map(v=>probabilityValue(v.p)))*10)/10);
 return <svg viewBox="0 0 400 220" role="img" aria-labelledby={id+"-title "+id+"-desc"} className={styles.chart}>
  <title id={id+"-title"}>{label}</title><desc id={id+"-desc"}>{visible.map(v=>"Outcome "+v.x+": probability "+v.p.n+"/"+v.p.d).join("; ")}</desc>
  <path d="M40,40 V175 H370" fill="none" stroke="currentColor"/>
  {[0,top/2,top].map((p,i)=><g key={i}><path d={"M40,"+(175-120*p/top)+" H370"} fill="none" stroke="var(--c-border)"/><text x="32" y={179-120*p/top} textAnchor="end">{Number(p.toPrecision(2))}</text></g>)}
  {visible.map(v=>{const h=120*probabilityValue(v.p)/top;return <g key={v.x}><rect x={xx(v.x)-18} y={175-h} width="36" height={h} rx="3" fill="#087f85"/><text x={xx(v.x)} y={169-h} textAnchor="middle">{displayDecimal(v.p)}</text><text x={xx(v.x)} y="194" textAnchor="middle">{String(v.x).replace("-","−")}</text></g>;})}
  <text x="200" y="216" textAnchor="middle">Outcome</text>
 </svg>;
}
export default function PgfExplorer({exploration,moments=false}:{exploration:PgfExploration;moments?:boolean}){
 const id="pgf-"+useId(),[weights,setWeights]=useState(["2","3","5"]),[a,setA]=useState("2"),[b,setB]=useState("-1"),[total,setTotal]=useState("2"),[p,setP]=useState("0.4"),[n,setN]=useState("3"),[r,setR]=useState("5");
 const title=exploration==="pgf-builder"?(moments?"Explore: mean and variance":"Explore: coefficients as probabilities"):exploration==="pgf-convolution"?"Explore: pairs with the same total":exploration==="pgf-transform"?"Explore: move outcomes, keep probabilities":"Explore: repeated geometric counts";
 const input=(label:string,key:string,value:string,change:(value:string)=>void,min:number,max:number,step=1)=><label key={key} htmlFor={id+"-"+key}>{label}<Input id={id+"-"+key} type="number" min={min} max={max} step={step} value={value} onChange={event=>change(event.target.value)} /></label>;
 let error="";
 let builder:ReturnType<typeof weightsDistribution>|undefined;
 let convolution:ReturnType<typeof convolutionModel>|undefined;
 let transformed:ReturnType<typeof transformDistribution>|undefined;
 let series:ReturnType<typeof repeatedGeometric>|undefined;
 try {
  if(exploration==="pgf-builder") builder=weightsDistribution(weights);
  else if(exploration==="pgf-convolution") convolution=convolutionModel(total);
  else if(exploration==="pgf-transform") transformed=transformDistribution(weightsDistribution(weights),a,b);
  else series=repeatedGeometric(p,n,r);
 } catch(caught) {error=caught instanceof Error?caught.message:"Check the input values.";}
 let result:ReactNode;
 if(!error){
  if(exploration==="pgf-builder"){
   const d=builder!,m=distributionMoments(d);result=<><ProbabilityBars points={d} id={id+"-base"} label="Distribution encoded by the weights"/><Formula tex={"G_X(t)="+pgfTex(d)+",\\qquad G_X(1)=1"}/>{moments&&<><Formula tex={"G'_X(1)="+fractionTex(m.mean)+",\\qquad G''_X(1)="+fractionTex(m.second)}/><Formula tex={"\\operatorname{Var}(X)="+fractionTex(m.second)+"+"+fractionTex(m.mean)+"-\\left("+fractionTex(m.mean)+"\\right)^2="+fractionTex(m.variance)}/></>}<table><thead><tr><th scope="col">Outcome</th><th scope="col">Probability</th></tr></thead><tbody>{d.map(v=><tr key={v.x}><th scope="row">{v.x}</th><td><Formula tex={fractionTex(v.p)}/></td></tr>)}</tbody></table></>;
  }else if(exploration==="pgf-convolution"){
   const m=convolution!;result=<><div className={styles.tableWrap}><table><thead><tr><th scope="col">X</th><th scope="col">Y = 0</th><th scope="col">Y = 1</th></tr></thead><tbody>{[0,1,2].map(x=><tr key={x}><th scope="row">{x}</th>{m.pairs.filter(pair=>pair.x===x).map(pair=><td key={pair.y} className={pair.included?styles.hit:undefined}><Formula tex={"\\begin{gathered}"+fractionTex(pair.px)+"\\times"+fractionTex(pair.py)+"\\\\="+fractionTex(pair.p)+"\\end{gathered}"}/>{pair.included&&<span className={styles.included}>Included</span>}</td>)}</tr>)}</tbody></table></div><Formula tex={"P(X+Y="+m.total+")="+m.pairs.filter(pair=>pair.included).map(pair=>fractionTex(pair.p)).join("+")+"="+fractionTex(m.answer)}/></>;
  }else if(exploration==="pgf-transform"){
   const d=weightsDistribution(weights),m=transformed!;result=<><Formula tex={"G_X(t)="+pgfTex(d)}/><ProbabilityBars points={m.points} id={id+"-transform"} label="Distribution after the linear transformation"/><Formula tex={"G_Y(t)=t^{"+m.b+"}G_X(t^{"+m.a+"})="+pgfTex(m.points)}/>{m.a===0&&<p>Every original outcome becomes {m.b}. Combine all their probabilities into one mass of 1.</p>}{m.negative&&<p>There are negative powers. Read their coefficients; evaluating the generating function at zero is not valid.</p>}</>;
  }else{
   const m=series!;result=<><Formula tex={m.q.n===BigInt(0)?"G_S(t)=t^{"+m.n+"}":"G_S(t)=\\left(\\frac{"+fractionTex(m.p)+"t}{1-"+fractionTex(m.q)+"t}\\right)^{"+m.n+"}"}/>{m.k<0?<p>The total {m.r} is below the minimum possible value {m.n}.</p>:m.q.n===BigInt(0)?<p>When p = 1, each trial count equals 1, so the sum must equal {m.n}.</p>:<><p>Remove the leading factor shown in the numerator. The remaining coefficient has degree {m.k}.</p><Formula tex={"P(S="+m.r+")="+"\\left("+fractionTex(m.p)+"\\right)^{"+m.n+"}\\binom{"+(m.r-1)+"}{"+(m.n-1)+"}"+"\\left("+fractionTex(m.q)+"\\right)^{"+m.k+"}"}/></>}<Formula tex={"P(S="+m.r+")="+fractionTex(m.answer)+"\\;\\approx\\;"+displayDecimal(m.answer)}/></>;
  }
 }
 function reset(){setWeights(["2","3","5"]);setA("2");setB("-1");setTotal("2");setP("0.4");setN("3");setR("5");}
 return <section className={"card "+styles.explorer} aria-labelledby={id+"-heading"} data-pgf-exploration={exploration}>
  <h3 id={id+"-heading"}>{title}</h3>
  {exploration==="pgf-builder"||exploration==="pgf-transform"?<><p>Use whole-number weights from 0 to 100. Dividing by their total gives the probabilities at 0, 1 and 2.</p><div className={styles.weights}>{weights.map((value,index)=>input("Weight at "+index,"w"+index,value,value=>setWeights(current=>current.map((v,i)=>i===index?value:v)),0,100))}</div></>:null}
  {exploration==="pgf-convolution"&&<><p>Independent X has probabilities 0.2, 0.3 and 0.5 at 0, 1 and 2. Independent Y has probabilities 0.6 and 0.4 at 0 and 1. Highlight every pair giving the selected total.</p><label htmlFor={id+"-total"}>Selected total<select id={id+"-total"} value={total} onChange={e=>setTotal(e.target.value)}>{[0,1,2,3].map(v=><option key={v}>{v}</option>)}</select></label></>}
  {exploration==="pgf-transform"&&<><p>Change the whole numbers in Y = aX + b, from −4 to 4.</p><div className={styles.controls}>{input("Multiplier a","a",a,setA,-4,4)}{input("Shift b","b",b,setB,-4,4)}</div></>}
  {exploration==="pgf-series"&&<><p>Add n independent geometric trial counts, each including the first success. Change p, n and the requested total r.</p><div className={styles.controls}>{input("Success probability p","p",p,setP,.05,1,.05)}{input("Number of copies n","n",n,setN,1,6)}{input("Requested total r","r",r,setR,0,18)}</div></>}
  {error?<p role="alert">{error}</p>:<div className={styles.result} role="status" aria-live="polite">{result}</div>}
  <Button variant="outline" onClick={reset}>Reset example</Button>
 </section>;
}
