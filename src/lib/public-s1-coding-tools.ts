import type {Activity} from "./public-activities";

export type S1CodingModel="s1OriginShift"|"s1ScaleRestore"|"s1ReverseCode"|"s1TwoOrigins"|"s1MomentPair";
export const codeLabel=(x:number)=>String(+x.toFixed(3)).replace("-","−");
export function moments(data:number[]){
  const n=data.length,sum=data.reduce((s,x)=>s+x,0),squares=data.reduce((s,x)=>s+x*x,0);
  const mean=sum/n,variance=data.reduce((s,x)=>s+(x-mean)**2,0)/n;
  return {n,sum,squares,mean,variance,sd:Math.sqrt(variance)};
}
const lists=[[-2,-1,0,1,2],[-2,0,1,2,4],[-1,0,1,2,3]];
export function codingTrial(model:S1CodingModel,[step,k,c,view]:number[]){
  const translate=model==="s1OriginShift",scale=model==="s1ScaleRestore",reverse=model==="s1ReverseCode",
    origins=model==="s1TwoOrigins",pair=model==="s1MomentPair",f=codeLabel;
  const u=lists[k-1].map(x=>translate?x+c:x),a=translate?step:origins||pair?20:c,b=reverse?-step:scale?step:1;
  const x=u.map(z=>a+b*z),U=moments(u),X=moments(x);
  const sample=Array.from({length:origins?step:5},(_,i)=>20+u[i%u.length]);
  const S=moments(sample),sumA=S.sum-20*S.n,sumB=S.sum-(20+c)*S.n;
  const centre=4+k,total=2*centre,small=pair?step:0,large=total-small;
  const target=2*(centre**2+c**2),trial=small**2+large**2,hit=trial===target,ordered=small<=large;
  const verdict=!ordered?"Reverse the pair":hit?"Both totals match":trial>target?"Squares too high":"Squares too low";
  const title=translate?"Add the origin to each reading":scale?"Restore the unit size":
    reverse?"Reverse the order":origins?"Use two origins":"Recover two readings";
  const caption=translate?"Origin · "+a:origins?"Sample size · "+step:pair?"First value · "+step:"Multiplier · "+f(b);
  const report=origins?"Sums "+f(sumA)+" and "+f(sumB)+". Difference "+(sumA-sumB)+". Count "+S.n+".":
    pair?"Pair "+small+", "+large+". Squares "+trial+". "+verdict+".":
    "Total "+f(X.sum)+". Mean "+f(X.mean)+". SD ≈ "+f(X.sd)+". Variance "+f(X.variance)+".";
  const formula=origins?"n=\\frac{"+sumA+"-("+sumB+")}{"+c+"}="+S.n:
    pair?"2uv="+total+"^2-"+trial+"="+2*small*large:
    translate?"\\sum x="+U.n+"("+a+")+("+U.sum+")="+X.sum:
    "\\bar x="+a+"+("+b+")("+U.mean+")="+X.mean;
  const hint=translate?"Every reading receives the same addition. Compare the change in the total with the change in the mean.":
    origins?"Each record contributes the difference between the origins. Divide the total difference by the gap.":
    pair?"The total fixes the second value. Compare the sum of squares with the target and check ascending order.":
    "Each difference is scaled by b. A length uses the absolute multiplier. Variance uses its square.";
  return {translate,scale,reverse,origins,pair,step,k,c,view,u,x,U,X,a,b,sample,S,sumA,sumB,centre,total,small,large,target,trial,
    hit,ordered,verdict,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CodingModel,first:Activity["fields"][number],extra:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[first,["Sample",1,3,1],extra,["View",0,2,1]],guide,result:v=>codingTrial(model,v).report};
}
export const s1CodingLabs:Record<S1CodingModel,Activity>={
  s1OriginShift:lab("Restore the origin","s1OriginShift",["Origin",5,25,1],["Shift codes",-2,2,1],[
    "Read the five codes.","Increase the origin by one.","Identify what changes by one, by five or by zero."
  ]),
  s1ScaleRestore:lab("Decode a positive scale","s1ScaleRestore",["Scale",1,5,1],["Origin",10,20,1],[
    "Match each code to its original value.","Double the multiplier.","Check the mean, SD and variance separately."
  ]),
  s1ReverseCode:lab("Reverse the scale","s1ReverseCode",["Scale magnitude",1,5,1],["Origin",10,20,1],[
    "Find which code becomes the minimum.","Increase the magnitude of the negative scale.","Check that the spread stays non-negative."
  ]),
  s1TwoOrigins:lab("Count by changing origins","s1TwoOrigins",["Count",2,10,1],["Gap",1,6,1],[
    "Follow the same readings under two origins.","Change the count.","Test whether the difference is divisible by the gap."
  ]),
  s1MomentPair:lab("Meet two conditions","s1MomentPair",["First value",0,10,1],["Half target gap",1,5,1],[
    "Keep the sum fixed while moving the first value.","Match the target sum of squares.","Reflect the pair and decide which order is requested."
  ])
};
export const isS1CodingModel=(key:string):key is S1CodingModel=>Object.hasOwn(s1CodingLabs,key);
