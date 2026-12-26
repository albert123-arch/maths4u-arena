import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmCubicGraphsModel="amCubicAxes"|"amCubicScale"|"amCubicRoots"|"amCubicFold";
const root=(name:string):Limit=>[name,-4,4,0.5];
const fields:Limit[]=[root("First root"),root("Second root"),root("Third root"),
  ["Scale magnitude",1,4,1],["Reverse sign",0,1,1],root("Test x"),["View",0,2,1]];
const options={
  amCubicAxes:["Sketch","Label axes","Test signs"],
  amCubicScale:["Sketch","Compare with k = 1","Test signs"],
  amCubicRoots:["Sketch","Count factors","Near the roots"],
  amCubicFold:["Original","Reflect","Modulus only","Compare y = 2"]
};

export function cubicData(model:AmCubicGraphsModel,values:number[]){
  const [a,b,c,size,reverse,t,view]=values,k=reverse?-size:size,roots=[a,b,c].sort((l,r)=>l-r);
  const factor=(x:number)=>x===0?"x":"(x"+(x<0?"+":"-")+Math.abs(x)+")";
  const formula=(k===1?"":k===-1?"-":String(k))+roots.map(factor).join("");
  const base=(x:number)=>(x-a)*(x-b)*(x-c),f=(x:number)=>k*base(x);
  const slope=(x:number)=>k*((x-a)*(x-b)+(x-a)*(x-c)+(x-b)*(x-c));
  const centre=(a+b+c)/3,spread=Math.sqrt(a*a+b*b+c*c-a*b-b*c-c*a)/3;
  const turning=[centre-spread,centre+spread];
  const fold=model==="amCubicFold"&&view!==0,comparison=model==="amCubicScale"&&view===1;
  const zoom=model==="amCubicRoots"&&view===2;
  const contacts=Array.from(new Set(roots)).map(x=>{
    const count=roots.filter(r=>r===x).length;
    const behaviour=fold?["Corner","Smooth touch","Flat minimum"]:["Crosses","Touches","Flat crossing"];
    return {x,count,action:behaviour[count-1]};
  });
  const ys=turning.map(f);
  if(!zoom)ys.push(f(0),f(t));
  if(view===3)ys.push(2);
  const heights=fold?ys.map(Math.abs):ys;
  if(comparison)heights.push(...ys.map(y=>y/k));
  if(fold&&view===1)heights.push(...ys);
  const span=Math.max(0.2,...heights.map(Math.abs));
  const low=Math.min(0,...heights)-0.18*span,high=Math.max(0,...heights)+0.18*span;
  const value=(x:number)=>fold?Math.abs(f(x)):f(x);
  const ends=fold?"Both ends rise.":k>0?"Left end down, right end up.":"Left end up, right end down.";
  const report="x-intercepts at "+contacts.map(p=>p.x).join(", ")+". y-intercept "+value(0)+". "+ends;
  return {a,b,c,roots,k,t,view,formula,base,f,slope,turning,contacts,fold,comparison,zoom,
    low,high,value,ends,report,options:options[model]};
}

// On each interval the reflected graph is either f or −f. Its endpoint
// values and tangents specify the exact cubic Bézier, including flat roots.
export function cubicPieces(d:ReturnType<typeof cubicData>,lo:number,hi:number,fold:boolean){
  const cuts=[lo,...d.contacts.map(p=>p.x).filter(x=>x>lo&&x<hi),hi];
  return cuts.slice(1).map((r,i)=>{
    const l=cuts[i],h=(r-l)/3,sign=fold&&d.f((l+r)/2)<0?-1:1;
    return {l,r,start:sign*d.f(l),end:sign*d.f(r),left:sign*(d.f(l)+h*d.slope(l)),
      right:sign*(d.f(r)-h*d.slope(r))};
  });
}

export const amCubicGraphsLabs:Record<AmCubicGraphsModel,Activity>={
  amCubicAxes:{
    title:"From factors to labelled axes",fields,
    guide:["Predict each x-intercept from the factors. Find the y-intercept by putting x equal to zero.",
      "Label axes, then test signs. Move the test point across a root and watch which factors change sign.",
      "Can both axes meet the curve at the same point? Set one root to zero and check."],
    result:v=>cubicData("amCubicAxes",v).report
  },
  amCubicScale:{
    title:"Stretch a cubic through a given point",fields,
    guide:["Which points stay fixed as the multiplier k changes?",
      "Compare with k = 1. Double the scale, then reverse the sign. Read the heights at the same test x.",
      "At which inputs can you recover k by dividing the two heights? Why must you exclude every root?"],
    result:v=>cubicData("amCubicScale",v).report
  },
  amCubicRoots:{
    title:"Merge two roots, then three",fields,
    guide:["Predict whether the curve crosses the axis when two of its three roots agree.",
      "Match the second root to the first. Now match the third too. Use Near the roots to inspect the shape.",
      "How can a curve cross the axis at a point where it is horizontal? Use signs on each side to explain."],
    result:v=>cubicData("amCubicRoots",v).report
  },
  amCubicFold:{
    title:"Fold the negative arcs upwards",fields:[...fields.slice(0,-1),["View",0,3,1]],
    guide:["Find a point below the x-axis. Predict where it will go when you take the modulus.",
      "Reflect, then show the modulus only. Reverse the sign of the original cubic. Compare both results.",
      "Which intercepts change? Compare the shape at a simple root with that at a double root."],
    result:v=>cubicData("amCubicFold",v).report
  }
};
export const isAmCubicGraphsModel=(key:string):key is AmCubicGraphsModel=>Object.hasOwn(amCubicGraphsLabs,key);
