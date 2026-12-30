import type {Activity} from "./public-activities";
import {bandText,display,quotient,signBands,sketch,valuePairs,type Curve,type Point,type RationalSketch} from "./public-fp1-rational";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalSquaredModel="fp1RatSquareSlice"|"fp1RatSquareRegion"|"fp1RatSquarePole"|"fp1RatSquareTail"|"fp1RatSquareHoles";
function relation(f:Curve,i:number,zeros:number[],excluded:number[],features:Omit<RationalSketch,"kind"|"at">,single=false){
  const top:Curve=x=>{
    const v=f(x);
    return v===null||v<0?null:Math.sqrt(v);
  };
  const bottom:Curve=x=>{
    const y=top(x);return y===null?null:-y;
  };
  const count=(x:number)=>top(x)===null?0:top(x)===0||single?1:2;
  const bands=signBands(f,zeros,excluded,true),y=top(i),points:Point[]=zeros.map(z=>[z,0]);
  if(!single&&y!==null&&y>0)points.push([i,-y]);
  const description=y===null?"No real point.":count(i)===1?"y = "+display(y)+".":"y = ±"+display(y)+".";
  return {panel:sketch(top,{...features,probe:i,points,second:single?undefined:bottom,bands}),
    caption:"x = "+i+" · real points "+count(i),
    report:"x = "+i+". Radicand = "+display(f(i))+". "+description+" Domain: "+bandText(bands)+".",
    table:valuePairs("Test vertical lines, rounding to four decimal places",[-3,-2,-1,0,1,2,3],f,count,"f(x)","Points")};
}
export function squaredTrial(model:FP1RationalSquaredModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const guide="The number line marks allowed inputs. Read rounded values to four decimal places. ";
  if(model==="fp1RatSquareSlice"){
    return {title:"One input, how many heights?",formula:j?"y=\\sqrt{x+2}":"y^2=x+2",
      guide:guide+"Move the vertical line across the meeting point. Compare the full curve with the graph of the square root alone.",
      hint:"Squaring loses the sign of the height. The principal square root deliberately chooses the non-negative value.",
      bridge:j?"y\\ge0,\\quad x\\ge-2":"y=\\pm\\sqrt{x+2},\\quad x\\ge-2",
      ...relation(x=>x+2,i,[-2],[],{},!!j)};
  }
  if(model==="fp1RatSquareRegion"){
    return {title:"Inside or outside the zeros?",formula:"y^2="+(j?"x^2-4":"4-x^2"),
      guide:guide+"Both zeros stay on the graph after the sign reversal. Compare the two regions. The axes have different display scales.",
      hint:"Solve the non-negativity condition before drawing either branch. At a zero the two signs give just one point.",
      bridge:j?"x\\le-2\\ \\text{or}\\ x\\ge2":"-2\\le x\\le2",
      ...relation(x=>j?x*x-4:4-x*x,i,[-2,2],[],{})};
  }
  if(model==="fp1RatSquarePole"){
    return {title:"A one-sided approach",formula:"y^2="+(j?"-":"")+"\\frac{x+2}{x-1}",
      guide:guide+"The long vertical dashes mark the pole. Probe either side of one. The two real branches can approach that line from only one side.",
      hint:"A negative radicand supplies no real point, however large its magnitude. The value at negative two is zero, but one is excluded.",
      bridge:j?"-2\\le x<1":"x\\le-2\\ \\text{or}\\ x>1",
      ...relation(x=>quotient((j?-1:1)*(x+2),x-1),i,[-2],[1],{poles:[1]})};
  }
  if(model==="fp1RatSquareTail"){
    return {title:"One limit or two?",formula:"y^2=\\frac{"+(j?"4":"4x^2")+"}{x^2+1}",
      guide:guide+"Check the distant heights against the dashed limiting lines. After changing the numerator the two limiting lines coincide.",
      hint:"First take the limit of the fraction. For a positive limit the upper and lower branches approach opposite square roots. Both roots of zero coincide.",
      bridge:j?"y\\to0\\quad (\\lvert x\\rvert\\to\\infty)":"y\\to\\pm2\\quad (\\lvert x\\rvert\\to\\infty)",
      ...relation(x=>4*(j?1:x*x)/(x*x+1),i,j?[]:[0],[],{yStep:.5,asymptote:()=>j?0:2,compare:j?undefined:()=>-2})};
  }
  return {title:"A gap on each branch",formula:j?"y^2=x+2":"y^2=\\frac{x^2-4}{x-2}",
    guide:guide+"Open circles are excluded points. First read the two limiting heights at two. Switch to the extended formula, which permits this input.",
    hint:"Cancellation simplifies the expression away from the lost input. A positive limiting radicand means the omission affects two distinct heights.",
    bridge:j?"x\\ge-2":"x\\ge-2,\\quad x\\ne2",
    ...relation(x=>j?x+2:quotient(x*x-4,x-2),i,[-2],j?[]:[2],{holes:j?[]:[[2,2],[2,-2]]})};
}
function lab(key:FP1RationalSquaredModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>squaredTrial(key,v).report};
}
export const fp1RationalSquaredLabs:Record<FP1RationalSquaredModel,Activity>={
  fp1RatSquareSlice:lab("fp1RatSquareSlice","Count real heights",[["input",-4,4,1],["Keep only the principal root",0,1,1],["View",0,2,1]],[
    "Probe a negative radicand.","Stop where the two roots meet.","Compare a complete relation with just the upper branch."
  ]),
  fp1RatSquareRegion:lab("fp1RatSquareRegion","Choose the real intervals",[["input",-4,4,1],["Reverse the sign",0,1,1],["View",0,2,1]],[
    "Identify both zeros.","Trace the allowed intervals on the number line.","Reverse the sign and check the endpoints again."
  ]),
  fp1RatSquarePole:lab("fp1RatSquarePole","Approach a pole from one side",[["input",-4,4,1],["Negate the fraction",0,1,1],["View",0,2,1]],[
    "Compare the signs of the two factors.","Find which side permits unbounded heights.","Negate the quotient and repeat."
  ]),
  fp1RatSquareTail:lab("fp1RatSquareTail","Split a limiting height",[["input",-5,5,1],["Replace the squared factor by one",0,1,1],["View",0,2,1]],[
    "Find the height at the origin.","Compare the branches at the edge of the graph.","Predict the limiting lines after the change."
  ]),
  fp1RatSquareHoles:lab("fp1RatSquareHoles","Count the missing points",[["input",-4,4,1],["Fill the cancelled input",0,1,1],["View",0,2,1]],[
    "Factor before taking roots.","Probe the cancelled input.","Compare the two curves after restoring the missing heights."
  ])
};
export const isFP1RationalSquaredModel=(key:string):key is FP1RationalSquaredModel=>Object.hasOwn(fp1RationalSquaredLabs,key);
