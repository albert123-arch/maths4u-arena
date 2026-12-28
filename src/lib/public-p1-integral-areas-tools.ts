import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1IntegralAreasModel="p1StripBracket"|"p1AxisPieces"|"p1BoundedSlice"|"p1SwapOrder"|"p1HorizontalArea";
type Poly=number[];
type Region={first:Poly;second:Poly;low:number;high:number;cuts:number[]};
const region=(first:Poly,low:number,high:number,cuts:number[]=[],second:Poly=[0]):Region=>({first,second,low,high,cuts});
// The coefficient of degree i is at index i. Each cut is an interior equality.
const sets:Record<P1IntegralAreasModel,Region[]>={
  p1StripBracket:[region([0,0,1],0,2),region([1,1],0,3),region([4,0,-1],0,2),region([0,0,0,1],0,2),region([6,-2],0,3)],
  p1AxisPieces:[region([-1,1],0,4,[1]),region([-4,0,1],-3,3,[-2,2]),region([0,3,-1],-1,5,[0,3]),
    region([0,-1,0,1],-2,2,[-1,0,1]),region([1,-2,1],0,3,[1]),region([-1,0,-1],0,2),region([-4,0,1],-2,2)],
  p1BoundedSlice:[region([0,4,-1],0,3,[],[0,1]),region([2,1],-1,2,[],[0,0,1]),
    region([8,0,-1],-2,2,[],[0,0,1]),region([4],-2,2,[],[0,0,1]),region([0,2],0,2,[],[0,0,1]),region([0,2],0,1,[],[0,0,1])],
  p1SwapOrder:[region([0,0,0,1],-2,2,[0],[0,4]),region([0,0,1],-2,3,[-1,2],[2,1]),
    region([0,0,0,1],-2,2,[-1,0,1],[0,1]),region([0,2],-1,3,[0,2],[0,0,1]),
    region([1,-2,1],-1,3,[1],[0]),region([0,4],-2,0,[],[0,0,0,1])],
  p1HorizontalArea:[region([0,2],0,2,[],[0,0,1]),region([4],0,2,[],[0,0,1]),
    region([0,3],0,3,[],[0,0,1]),region([2,1],-1,2,[],[0,0,1]),region([0,0,1],0,3),region([0,2],0,4),region([0,3],1,2,[],[0,0,1])]
};
export const areaLabel=(n:number)=>decimal(+n.toFixed(5));
const f=areaLabel;
const evalPoly=(terms:Poly,z:number)=>terms.reduce((s,c,i)=>s+c*z**i,0);
const integrate=(terms:Poly,z:number)=>terms.reduce((s,c,i)=>s+c*z**(i+1)/(i+1),0);
function label(p:Poly,symbol:string,shift:number){
  let out="";
  for(let i=p.length-1;i>=0;i--){
    const n=p[i]+(i===0?shift:0);
    if(n===0)continue;
    out+=(n<0?"−":out?"+":"")+(Math.abs(n)===1&&i?"":Math.abs(n))+(i?symbol:"")+["","","²","³"][i];
  }
  return out||"0";
}
export function areaTrial(model:P1IntegralAreasModel,v:number[]){
  const [step,k,c,view]=v;
  const strips=model==="p1StripBracket",axis=model==="p1AxisPieces",between=model==="p1BoundedSlice",
    swap=model==="p1SwapOrder",side=model==="p1HorizontalArea";
  const {low,high,cuts,first,second}=sets[model][k-1],shift=between?c:0;
  const a=(z:number)=>evalPoly(first,z)+shift,b=(z:number)=>evalPoly(second,z)+shift;
  const F=(z:number)=>integrate(first,z)-integrate(second,z);
  const point=strips?high:low+(high-low)*step/12;
  const end=axis||side?point:high;
  const breaks=[low,...cuts.filter(z=>z<end),end];
  const pieces=breaks.slice(1).map((r,i)=>({l:breaks[i],r,signed:F(r)-F(breaks[i])}));
  const signed=F(end)-F(low),area=pieces.reduce((s,p)=>s+Math.abs(p.signed),0);
  const gap=a(point)-b(point),dx=(high-low)/(strips?step:1);
  const boxes=strips?Array.from({length:step},(_,i)=>{
    const l=low+dx*i,r=l+dx;
    return {l,r,small:Math.min(a(l),a(r)),large:Math.max(a(l),a(r)),middle:a((l+r)/2)};
  }):[];
  const sum=(key:"small"|"large"|"middle")=>boxes.reduce((s,p)=>s+p[key]*dx,0);
  const lower=sum("small"),upper=sum("large"),mid=sum("middle");
  const mode=strips?["Lower","Upper","Midpoint"][c]:"";
  const sym=side?"y":"x",out=side?"x":"y";
  const title=out+" = "+label(first,sym,shift)+(strips||axis?"":" and "+out+" = "+label(second,sym,shift));
  const caption=strips?step+(step===1?" strip":" strips"):"Probe "+sym+" = "+f(point);
  const formula=strips?"\\Delta x=\\frac{b-a}{n},\\quad S=\\sum_{i=1}^n h_i\\Delta x":
    side?"A=\\int (x_{\\rm right}-x_{\\rm left})\\,dy":
    axis?"A=\\int_a^b |f(x)|\\,dx":"A=\\int_a^b |f(x)-g(x)|\\,dx";
  const report=strips?"Lower "+f(lower)+". Upper "+f(upper)+". Midpoint "+f(mid)+". Integral "+f(area)+".":
    "Signed "+f(signed)+". Area "+f(area)+". "+(side?"Width ":"First minus second ")+f(gap)+".";
  const hint=strips?"Use the lower and upper rectangles to bracket the area. Compare their gap with a finer partition.":
    between?"The marked strip runs between the two curves. Move both graphs by the same amount and compare the strip height.":
    axis?"Follow the integral from the left endpoint to the probe. Compare the signed total with the sum of positive areas.":
    swap?"First minus second can change sign. Check the order in every interval before adding its geometric area.":
    "Move the horizontal strip upwards. The shaded region ends at the probe. Its width is the right boundary minus the left.";
  return {step,k,c,view,strips,axis,between,swap,side,low,high,cuts,a,b,F,point,end,pieces,signed,area,gap,
    boxes,lower,upper,mid,mode,sym,title,caption,formula,report,hint};
}
function lab(title:string,model:P1IntegralAreasModel,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  const strip=model==="p1StripBracket";
  return {title,fields:[strip?["Strips",1,16,1]:["Probe in twelfths",0,12,1],["Case",1,sets[model].length,1],option,["View",0,2,1]],
    guide,result:v=>areaTrial(model,v).report};
}
export const p1IntegralAreasLabs:Record<P1IntegralAreasModel,Activity>={
  p1StripBracket:lab("Trap the area with rectangles","p1StripBracket",["Height choice",0,2,1],[
    "Use one strip and compare lower and upper heights.","Increase the number of strips.","Switch to midpoint heights and compare with the exact integral."
  ]),
  p1AxisPieces:lab("Separate positive and negative contributions","p1AxisPieces",["Show pieces",0,1,1],[
    "Sweep the endpoint across a zero.","Track the two totals.","Check what happens at a repeated zero."
  ]),
  p1BoundedSlice:lab("Move two boundaries together","p1BoundedSlice",["Vertical shift",-3,3,1],[
    "Check the bounding inputs and any intersections.","Measure a vertical gap.","Shift both graphs and test whether the area changes."
  ]),
  p1SwapOrder:lab("Locate every swap in order","p1SwapOrder",["Show pieces",0,1,1],[
    "Trace the two graphs from left to right.","Check their order between successive intersections.","Compare a signed sum with the total area."
  ]),
  p1HorizontalArea:lab("Cut the region horizontally","p1HorizontalArea",["Show widths",0,1,1],[
    "Read the equations as x in terms of y.","Move the upper bound to measure a horizontal strip.","Accumulate the widths and compare the partial area."
  ])
};
export const isP1IntegralAreasModel=(key:string):key is P1IntegralAreasModel=>Object.hasOwn(p1IntegralAreasLabs,key);
