import {show,type Chart,type GraphTrial} from "./public-fs-graph";

// Upper-tail cuts rounded to three decimals. The last column is the 1% cut.
const critical=[
  [2.706,3.841,6.635],[4.605,5.991,9.210],[6.251,7.815,11.345],
  [7.779,9.488,13.277],[9.236,11.070,15.086],[10.645,12.592,16.812],
  [12.017,14.067,18.475],[13.362,15.507,20.090],[14.684,16.919,21.666],
  [15.987,18.307,23.209]
];
export function chiCut(df:number,level:10|5|1=5){
  if(!Number.isInteger(df)||df<1||df>critical.length)throw new RangeError("Choose a listed reference row.");
  return critical[df-1][level===10?0:level===5?1:2];
}
export const sum=(data:readonly number[])=>data.reduce((s,x)=>s+x,0);

export function goodness(o:number[],e:number[],fitted=0){
  if(o.length!==e.length||!o.length||o.some(x=>!Number.isInteger(x)||x<0)||
    e.some(x=>!Number.isFinite(x)||x<=0)||Math.abs(sum(o)-sum(e))>1e-7)
    throw new RangeError("Check observed counts and expected totals.");
  const terms=o.map((v,k)=>(v-e[k])**2/e[k]);
  const df=o.length-1-fitted,stat=sum(terms),small=e.some(x=>x<5-1e-10);
  return {o,e,terms,df,stat,small};
}
export function verdict(stat:number,df:number,level:10|5|1=5){
  const c=chiCut(df,level);
  return "χ² = "+show(stat,4)+". df = "+df+". Cut = "+c.toFixed(3)+". "+(stat>=c?"Reject H₀.":"Do not reject H₀.");
}

// A solid cap and a dashed cap distinguish the bars without relying on colour.
export function frequencyPlot(o:number[],e:number[],labels?:string[]):Pick<GraphTrial,"chart"|"table">{
  const {terms}=goodness(o,e);
  const n=o.length,peak=Math.max(...o,...e);
  const step=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,50,60,75,100,120,150,200,250].find(v=>4*v>=peak);
  if(!step||labels&&labels.length!==n)throw new RangeError("Check the frequency scale and row labels.");
  const bands=o.flatMap((v,k)=>[
    {lo:k+.62,hi:k+.97,value:()=>v},
    {lo:k+1.03,hi:k+1.38,value:()=>e[k],second:true}
  ]);
  const chart:Chart={x:Array.from({length:n+2},(_,i)=>i),y:[0,step,2*step,3*step,4*step],
    vertical:"count",horizontal:"i",curves:bands,shades:bands};
  const rows=o.map((v,k)=>[labels?.[k]??String(k+1),String(v),show(e[k],3),show(terms[k],4)]);
  return {chart,table:{caption:"Observed, expected and contribution",head:["Group","O","E","(O−E)²/E"],rows}};
}
export const barKey="Each pair shows observed on the left and expected on the right. Choose Check values for the table.";

// Even degrees of freedom used in the introductory reference-curve experiment.
export function chiTail(stat:number,df:2|4,level:10|5|1=5):Chart{
  const value=(x:number)=>Math.exp(-x/2)*(df===2?.5:x/4);
  const cut=chiCut(df,level);
  return {x:[0,4,8,12,16],y:[0,.1,.2,.3,.4,.5],vertical:"density",horizontal:"x",
    curves:[{lo:0,hi:16,value}],shades:[{lo:cut,hi:16,value}],
    marks:[{x:cut,y:value(cut),second:true},{x:stat,y:value(stat),project:true}]};
}
