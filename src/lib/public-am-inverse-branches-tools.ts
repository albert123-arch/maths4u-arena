import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {polyText} from "./public-completing-tools";
import {inBand,bandText,type Band} from "./public-am-function-ranges-tools";

export type AmInverseBranchesModel="amChooseRoot"|"amVertexInverse"|"amBoundInverse"|"amUndoRadical"|"amCheckBranch";
const num=(t:number)=>String(t).replace("-","−");
const shift=(t:number)=>!t?"":(t<0?" − ":" + ")+Math.abs(t);
function interval(a:number,b:number,near:boolean,far:boolean):Band{
  return a<b?{lo:a,hi:b,left:near,right:far}:{lo:b,hi:a,left:far,right:near};
}
function rootText(h:number,side:number,inside:string){
  return (h?num(h)+(side<0?" − ":" + "):side<0?"−":"")+"√("+inside+")";
}

// u measures the non-negative distance from the vertex. The sign of the branch
// and the direction of opening are independent, including on a bounded interval.
export function branchTrial(model:AmInverseBranchesModel,v:number[]){
  const basic=model==="amChooseRoot",bounded=model==="amBoundInverse";
  const radical=model==="amUndoRadical",challenge=model==="amCheckBranch";
  const h=v[0],k=basic?0:v[1],s=v[basic?1:2]?-1:1,t=!basic&&v[3]?-1:1;
  const wrong=challenge&&!!v[4],trial=wrong?-s:s,near=bounded?v[4]:0,far=bounded?2:Infinity;
  const left=!bounded||v[5]%2===0,right=bounded&&v[5]<2;
  const first=interval(h+s*near,h+s*far,left,right);
  const second=interval(k+t*near**2,k+t*far**2,left,right);
  const domain=radical?second:first,range=radical?first:second;
  const probe=v.at(-3)!,plot=v.at(-2)!,view=v.at(-1)!;
  const x=radical?h+probe:challenge?k+t*probe**2:probe;
  const valid=inBand(range,x);
  const square=t*(x-k);
  const u=radical?Math.abs(probe):Math.sqrt(Math.max(0,square));
  const a=h+s*u,b=k+t*u*u;
  const y=valid?(radical?b:h+trial*u):null;
  const value=y===null?"excluded":Number.isInteger(y)?num(y):rootText(h,trial,num(square));
  const inner=t===1?"x"+shift(-k):(k?num(k)+" − x":"−x");
  const root=rootText(h,s,inner);
  const form=(t<0?"−":"")+(h?"(x"+shift(-h)+")²":"x²")+shift(k);
  const expanded=polyText([t,-2*h*t,t*h*h+k]);
  const rule=radical?root:model==="amVertexInverse"?expanded:form;
  const inverse=radical?form:rootText(h,trial,inner);
  const originalInputs=bandText(domain,"x"),inverseInputs=bandText(range,"x");
  const name=challenge?"g":"f⁻¹";
  const header="f(x) = "+rule;
  const detail=name+"(x) = "+inverse;
  const note=name+"("+num(x)+") "+(valid?"= ":"· ")+value;
  const roundTrip=challenge?"g(f("+num(a)+")) = "+num(y!):"";
  const result=challenge?(wrong?probe?"Wrong branch":"Only the vertex agrees":"Branch confirmed"):
    valid?"Allowed inverse input":"Outside the inverse domain";
  const explain=challenge?wrong?
    "At the vertex the signs give the same value. At any positive distance g returns a value outside the original domain. Then f cannot be applied to it.":
    "The candidate returns to the selected branch. Taking the non-negative square root gives the distance from the vertex. The sign puts it back on the correct side.":
    bounded?"Read the endpoints on the original curve. After the coordinates swap, an open circle stays open. On a decreasing interval the smaller output comes from the larger input.":
    radical?"Isolate the square root before squaring. Its value must be non-negative. The original range restricts the input to the new quadratic.":
    "Write the rule as "+form+". Taking a square root gives the distance from "+num(h)+". "+(s>0?"Add":"Subtract")+" that distance to stay on the original branch.";
  const report=header+". "+originalInputs+". "+detail+". "+(challenge?"Candidate":"Inverse")+" inputs "+inverseInputs+". "+note+". "+
    (challenge?roundTrip+". ":"")+result+".";
  return {basic,bounded,radical,challenge,wrong,trial,h,k,s,t,near,left,right,domain,range,x,y,a,b,u,valid,probe,plot,view,
    rule,inverse,form,originalInputs,inverseInputs,header,detail,note,roundTrip,result,explain,report};
}
export function branchProbe(d:ReturnType<typeof branchTrial>,x:number){
  const z=Math.round((x-220)/22);
  if(d.radical)return Math.max(-2,Math.min(2,z-d.h));
  if(d.challenge)return Math.min(2,Math.round(Math.sqrt(Math.max(0,d.t*(z-d.k)))));
  return Math.max(-5,Math.min(5,z));
}
const field=(name:string,lo:number,hi:number):Limit=>[name,lo,hi,1];
const side=field("Left branch",0,1),down=field("Opens down",0,1),probe=field("Inverse input",-5,5);
const controls=[field("Graph card",0,2),field("View",0,2)];
const vertex=(n:number)=>[field("Vertex x",-n,n),field("Vertex y",-n,n),side,down];
export const amInverseBranchesLabs:Record<AmInverseBranchesModel,Activity>={
  amChooseRoot:{
    title:"Choose which root returns",fields:[field("Vertex x",-2,2),side,probe,...controls],
    guide:["Read the solid branch. Drag across the graph to set a proposed inverse input.",
      "Compare the original point with the point on the dashed inverse. Read the sign of the horizontal distance from the vertex.",
      "Switch to the other branch. Which inverse input gives the same answer on both branches?"],
    result:v=>branchTrial("amChooseRoot",v).report
  },
  amVertexInverse:{
    title:"Complete the square first",fields:[...vertex(2),probe,...controls],
    guide:["Use the expanded rule to predict the turning point. Read its coordinates on the solid graph.",
      "Use Explain to check the completed square. Drag to a permitted height and recover the original input.",
      "Reverse the opening and the side separately. Which controls the sign outside the root?"],
    result:v=>branchTrial("amVertexInverse",v).report
  },
  amBoundInverse:{
    title:"Exchange the endpoint conditions",fields:[...vertex(1),field("Nearest distance",0,1),field("Endpoint card",0,3),probe,...controls],
    guide:["Observe the open and closed ends of the solid branch. Predict the domain of the inverse.",
      "Drag to an endpoint value. Compare the two circles when you change the endpoint card.",
      "Try a decreasing branch. Decide which original endpoint supplies the lower limit for the inverse."],
    result:v=>branchTrial("amBoundInverse",v).report
  },
  amUndoRadical:{
    title:"Reverse a square-root rule",fields:[field("Outside shift",-2,2),field("Inside boundary",-2,2),field("Subtract root",0,1),
      field("Reverse radicand",0,1),field("Offset from outside shift",-2,2),...controls],
    guide:["Identify the smallest or largest possible output before squaring.",
      "The solid curve is a square-root function. Its inverse can use just one side of the dashed quadratic.",
      "Drag across the graph near the boundary. The input offset is limited to two units in each direction."],
    result:v=>branchTrial("amUndoRadical",v).report
  },
  amCheckBranch:{
    title:"Catch the wrong branch",fields:[...vertex(2),field("Opposite sign",0,1),field("Distance",0,2),...controls],
    guide:["Start at the vertex. Check whether the dashed candidate g brings the image back to the input.",
      "Drag to another image, up to four units from the turning height. Test both signs.",
      "Compare the returned value with the original domain. Explain why one correct point at the vertex cannot settle the choice."],
    result:v=>branchTrial("amCheckBranch",v).report
  }
};
export const isAmInverseBranchesModel=(key:string):key is AmInverseBranchesModel=>Object.hasOwn(amInverseBranchesLabs,key);
