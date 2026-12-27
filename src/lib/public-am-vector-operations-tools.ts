import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {unitText,type XY} from "./public-am-vector-notation-tools";

import {rootLabel} from "./public-am-unit-vectors-tools";

export type AmVectorOperationsModel="amMeasureTrip"|"amHeadToTail"|"amTakeAwayVector"|"amSignedScale"|"amResultantTarget";
const f=(title:string,n=5):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const axis:Limit=["Drag vertically",0,1,1];
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");
const first=[f("First x",3),f("First y",3)],second=[f("Second x",3),f("Second y",3)];
const multiple=(k:number,[x,y]:XY):XY=>[k*x,k*y];
export function vectorSum(u:XY,v:XY):XY{return [u[0]+v[0],u[1]+v[1]];}
export function vectorWork(model:AmVectorOperationsModel,v:number[]){
  const [x,y,c,d,m,n]=v,view=v.at(-1)!;
  let u:XY=[x,y],w:XY=[c,d],control=2+v.at(-2)!,title="a = "+unitText(u)+",   b = "+unitText(w);
  let explain="Move the second tail to the first head. Compare the joining arrow with the sum of the horizontal and vertical changes.";
  if(model==="amMeasureTrip"){
    u=[x,0];w=c?[0,y]:[y,0];control=1;
    title="First "+unitText(u)+"    then "+unitText(w);
    explain="Distance adds the lengths of the legs. Displacement joins the start and finish, even when the route doubles back.";
  }else if(model==="amTakeAwayVector"){
    w=multiple(-1,w);
    explain="The arrow from the head of b to the head of a has components a − b. Compare it with the journey a followed by −b.";
  }else if(model==="amSignedScale"){
    u=[x,y];w=multiple(c/2,u);control=2;
    title="a = "+unitText(u)+",   k = "+ratio(c,2);
    explain="Use the sign of k for the direction and its absolute value for the change in length. At zero the scaled arrow has no direction.";
  }else if(model==="amResultantTarget"){
    u=multiple(m,u);w=multiple(n,w);control=v[6]?5:4;
    explain="Scale the two arrows before joining them. Try to cancel one component, then find the length of the resultant.";
  }
  const scale=model==="amSignedScale",trip=model==="amMeasureTrip",diff=model==="amTakeAwayVector";
  const swapped=model==="amHeadToTail"&&!!m;
  const start:XY=diff&&m?[c,d]:[0,0];
  const mid=swapped?w:u;
  const total=scale?w:vectorSum(u,w);
  const tip=diff&&m?u:total;
  const square=total[0]**2+total[1]**2;
  const length=Number.isInteger(square)?rootLabel(square):rootLabel(4*square)+"/2";
  const stride=Math.max(1,Math.ceil(Math.max(...[...mid,...start,...tip,...total].map(Math.abs))/5));
  const prefix=trip?"Distance "+(Math.abs(x)+Math.abs(y))+" · displacement ":scale?"ka = ":diff?"a − b = ":
    model==="amResultantTarget"?unitText([m,n]).replace("i","a").replace("j","b")+" = ":"a + b = ";
  const report=prefix+unitText(total)+" · length "+length;
  return {title,start,mid,tip,total,square,stride,view,control,swapped,scale,diff,explain,report};
}

export const amVectorOperationsLabs:Record<AmVectorOperationsModel,Activity>={
  amMeasureTrip:{
    title:"Distance or displacement?",fields:[f("First horizontal move"),f("Second move"),["Second leg vertical",0,1,1],view],
    guide:["Use the scale for the second leg. Change its direction to make the journey turn a corner.",
      "Use the same line for both legs and return to the start. What happens to the two measures?",
      "Compare the total distance with the length of the displacement."],
    result:v=>vectorWork("amMeasureTrip",v).report
  },
  amHeadToTail:{
    title:"Move the second tail",fields:[...first,...second,["Swap order",0,1,1],axis,view],
    guide:["The two legs meet at the corner. Drag a component of b to change the finish.",
      "Swap the order and watch the corner move. Predict what happens to the joining arrow.",
      "Try to close the journey with the second leg."],
    result:v=>vectorWork("amHeadToTail",v).report
  },
  amTakeAwayVector:{
    title:"Subtract by joining the tips",fields:[...first,...second,["Join heads",0,1,1],axis,view],
    guide:["Build a followed by the reverse of b. Trace the dashed arrow.",
      "Join the two heads instead. From which head should you start to get a − b?",
      "Drag a component of b and compare the two constructions again."],
    result:v=>vectorWork("amTakeAwayVector",v).report
  },
  amSignedScale:{
    title:"Test positive and negative multiples",fields:[f("Original x",4),f("Original y",4),f("Twice the multiplier",6),view],
    guide:["Drag over half steps. The control shows twice the multiplier so that odd settings give halves.",
      "Compare the scaled arrow with the thick original at opposite multipliers.",
      "Predict the length when k is zero, then when its magnitude is below 1."],
    result:v=>vectorWork("amSignedScale",v).report
  },
  amResultantTarget:{
    title:"Aim for a given resultant",fields:[...first,...second,f("Multiplier of a",3),f("Multiplier of b",3),["Drag second multiplier",0,1,1],view],
    guide:["Set a and b, then choose an integer multiplier for each. Predict where the two legs will finish.",
      "Change the selected multiplier to make a horizontal or vertical resultant.",
      "Use both component equations to test a target. Can you reach it in two ways?"],
    result:v=>vectorWork("amResultantTarget",v).report
  }
};
export const isAmVectorOperationsModel=(key:string):key is AmVectorOperationsModel=>Object.hasOwn(amVectorOperationsLabs,key);
