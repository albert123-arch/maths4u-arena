import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {frac} from "./public-lines-tools";
import {signedSurd} from "./public-am-line-systems-tools";
import {polyText} from "./public-am-polynomial-roots-tools";

export type AmProductSystemsModel="amPairSum"|"amPairSquares"|"amPairDivision"|"amPairRatios"|"amPairTerms";
const field=(label:string,max:number,min=-max):Limit=>[label,min,max,1];
const sum=field("Sum",12),product=field("Product",24),view=field("View",2,0);
const signs=(n:number)=>n<0?[]:n===0?[0]:[-1,1];
const square=(n:number)=>"("+n+")^2";
type Pair={x:number;y:number;X:string;Y:string};

function pairFromSquares(n:number,p:number){
  const u=n+2*p,v=n-2*p;
  const points:Pair[]=[];
  for(const a of signs(u))for(const b of signs(v)){
    // Recover coordinates from the independently signed sum and difference.
    const S=a*Math.sqrt(u),T=b*Math.sqrt(v);
    const exact=(s:number)=>{
      if(Number.isInteger(S)&&Number.isInteger(T))return frac(S+s*T,2);
      if(u===v)return signedSurd(0,a+s*b,u,2);
      if(!u)return signedSurd(0,s*b,v,2);
      if(!v)return signedSurd(0,a,u,2);
      return "\\frac{"+signedSurd(0,a,u,1)+(s*b>0?"+":"")+signedSurd(0,s*b,v,1)+"}{2}";
    };
    points.push({x:(S+T)/2,y:(S-T)/2,X:exact(1),Y:exact(-1)});
  }
  return points.sort((a,b)=>a.x-b.x||a.y-b.y);
}

// All ratio and sum systems below reduce to x+y=s, xy=num/den with den positive.
function pairFromSum(s:number,num:number,den=1){
  const D=(s*s*den-4*num)*den;
  return signs(D).map(sign=>{
    const delta=sign*Math.sqrt(D)/den;
    return {x:(s+delta)/2,y:(s-delta)/2,X:signedSurd(s*den,sign,D,2*den),Y:signedSurd(s*den,-sign,D,2*den)};
  });
}

export function productSystem(model:AmProductSystemsModel,values:number[]){
  const circle=model==="amPairSquares",ratio=model==="amPairRatios",terms=model==="amPairTerms";
  const chain=terms||model==="amPairDivision",swap=chain&&!terms&&!!values[2];
  const [n,p]=values,s=ratio?values[2]:n,mode=values.at(-1)!;
  const a=n,b=p,gap=terms?values[2]:1;
  const lines:string[]=[],work:string[]=[],slopes:number[]=[];
  let points:Pair[]=[],infinite=false,reason="";
  if(chain){
    const variable=terms?"r":swap?"x":"y",other=terms?"a":swap?"y":"x";
    const mult=variable+(gap===2?"^2":"");
    lines.push((terms?"ar":"xy")+"="+n,(terms?"ar^{"+(gap+1)+"}":swap?"x^2y":"xy^2")+"="+p);
    work.push("("+n+")"+mult+"="+p);
    if(n===0){
      infinite=p===0;
      reason=infinite?"Either factor can be zero. The other can be any real number.":"A zero product stays zero after another multiplication.";
    }else if(p===0){
      reason="The first product is non-zero. Both factors must stay non-zero.";
    }else{
      work.push(mult+"="+frac(p,n));
      if(gap===2&&n*p<0)reason="A real square cannot be negative.";
      else{
        work.push(other+"=\\frac{"+n+"}{"+variable+"}");
        reason=gap===2?"Check both signs of the multiplier.":"Recover the other factor from the first product.";
        for(const sign of gap===2?[-1,1]:[1]){
          const w=gap===2?sign*Math.sqrt(p/n):p/n,u=n/w;
          const W=gap===2?signedSurd(0,sign,n*p,Math.abs(n)):frac(p,n);
          const U=gap===2?signedSurd(0,sign*n,n*p,Math.abs(p)):frac(n*n,p);
          points.push(swap?{x:w,y:u,X:W,Y:U}:{x:u,y:w,X:U,Y:W});
        }
      }
    }
  }else if(circle){
    const u=n+2*p,v=n-2*p;
    lines.push("x^2+y^2="+n,"xy="+p);
    work.push("(x+y)^2="+u,"(x-y)^2="+v);
    points=pairFromSquares(n,p);
    reason=points.length?"Choose every possible sign for the sum and the difference. A zero has just one value.":"One required square is negative.";
  }else if(ratio){
    const D=b*b-4*a*a;
    lines.push("x+y="+s,"\\frac{x}{y}+\\frac{y}{x}="+frac(b,a));
    work.push("t=\\frac{x}{y},\\quad xy\\ne0",polyText([a,-b,a]).replaceAll("x","t")+"=0");
    for(const sign of signs(D))slopes.push((b+sign*Math.sqrt(D))/(2*a));
    // Multiplying through by xy introduces the origin, which is never admissible.
    if(!s){
      infinite=b===-2*a;
      reason=infinite?"Every pair with x = −y and x non-zero works.":"A zero sum forces the ratio to be −1. The origin is excluded.";
    }else if(b===-2*a){
      reason="The ratio −1 requires a zero sum.";
    }else if(D<0){
      reason="The quadratic in t has no real roots.";
    }else{
      const c=b+2*a;
      points=pairFromSum(s,Math.sign(c)*a*s*s,Math.abs(c));
      work.push("y=\\frac{"+s+"}{t+1},\\quad x=ty");
      reason="The open circle marks the excluded origin. Check both denominators.";
    }
  }else{
    lines.push("x+y="+s,"xy="+p);
    work.push(polyText([1,-s,p])+"=0","D="+square(s)+"-4("+p+")="+(s*s-4*p));
    points=pairFromSum(s,p);
    reason=!points.length?"The discriminant is negative.":p===0?"The two axes together represent a zero product.":"For each root x, subtract x from the sum to find y.";
  }
  const report=(infinite?"Infinitely many pairs.":points.length===0?"No real pairs.":points.length===1?"One real pair.":points.length+" real pairs.")+" "+reason;
  return {model,circle,ratio,terms,chain,swap,n,p,s,mode,gap,lines,work,slopes,points,infinite,report};
}

export const amProductSystemsLabs:Record<AmProductSystemsModel,Activity>={
  amPairSum:{
    title:"Move a line across a product curve",fields:[sum,product,view],
    guide:["Predict each sign from the sum and product. How many points should the two graphs share?",
      "Change the sum. Locate contact and compare the discriminants either side of it.",
      "Make the product zero. Why must you include the vertical axis?"],
    result:v=>productSystem("amPairSum",v).report
  },
  amPairSquares:{
    title:"Choose signs independently",fields:[field("Sum of squares",50,0),product,view],
    guide:["Compute the squares of the sum and difference before displaying the pairs.",
      "Reverse the sign of the product. Which coordinate reflection moves the old points onto the new ones?",
      "When do four solutions collapse into two? Can just one pair remain?"],
    result:v=>productSystem("amPairSquares",v).report
  },
  amPairDivision:{
    title:"Decide when cancellation is safe",fields:[field("First product",12),field("Second product",36),field("Square x instead",1,0),view],
    guide:["Read the chain. Identify which factor takes the first product to the second.",
      "Swap the squared variable, then compare the recovered pairs. Set each product to zero in turn.",
      "What makes division safe? Explain why two zero products allow infinitely many pairs."],
    result:v=>productSystem("amPairDivision",v).report
  },
  amPairRatios:{
    title:"Keep the origin out of a ratio",fields:[field("Denominator",6,1),field("Numerator",15),sum,view],
    guide:["Let t be x divided by y. Predict the number of possible ratios before showing the quadratic.",
      "Set the sum to zero. Try reciprocal sums of 2 and −2. Inspect the open circle at the origin.",
      "Why can a whole line of points work while its origin remains forbidden?"],
    result:v=>productSystem("amPairRatios",v).report
  },
  amPairTerms:{
    title:"Recover a geometric multiplier",fields:[field("Second term",12),field("Later term",36),field("Steps between terms",2,1),view],
    guide:["Read the two given terms and count the multiplications between them.",
      "Switch from the third to the fourth term. Change the sign of the later term and compare.",
      "When do two different progressions give the same observations? Check both starting values."],
    result:v=>productSystem("amPairTerms",v).report
  }
};
export const isAmProductSystemsModel=(key:string):key is AmProductSystemsModel=>Object.hasOwn(amProductSystemsLabs,key);
