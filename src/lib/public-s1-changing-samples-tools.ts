import type {Activity} from "./public-activities";
import {choose} from "./public-s1-distinct-arrangements-tools";
import {probabilityLabel as p} from "./public-s1-sample-spaces-tools";

export type S1ChangingSamplesModel="s1OrderedDraws"|"s1SelectThree"|"s1TransferBack"|"s1ColourReturn"|"s1SecondRed";
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
export function changingSamplesTrial(model:S1ChangingSamplesModel,[step,k,c,view]:number[]){
  const pair=model==="s1OrderedDraws",subset=model==="s1SelectThree",transfer=model==="s1TransferBack",
    selective=model==="s1ColourReturn",stop=model==="s1SecondRed";
  const r=step,b=transfer?5-r:k,n=r+b;
  const pairCounts=[r*(r-1),r*b,b*r,b*(b-1)],pairTotal=n*(n-1);
  const rule=pair?c:0,events=["RR","RB","BR","BB","Different","Same","At least one red"];
  const match=[[0],[1],[2],[3],[1,2],[0,3],[0,1,2]][rule],fav=sum(match.map(i=>pairCounts[i]));
  const target=subset?c:0;
  const ways=[0,1,2,3].map(i=>choose(r,i)*choose(b,3-i)),sets=choose(n,3);
  const held=transfer?k:2,firstRed=transfer&&c===0;
  const onward=held+Number(firstRed);
  const paths=[r*(held+1),r*(4-held),b*held,b*(5-held)];
  const back=paths[0]+paths[2],restored=paths[0]+paths[3];
  const returnRule=selective?c:0,redBack=returnRule===1||returnRule===3,blueBack=returnRule>1;
  const afterR=n-1+Number(redBack),afterB=n-1+Number(blueBack);
  const countR=r-1+Number(redBack);
  const den=n*afterR*afterB;
  const weighted=[r*countR*afterB,r*b*afterB,b*r*afterR,b*(afterB-r)*afterR];
  const second=weighted[0]+weighted[2],different=weighted[1]+weighted[2];
  const policy=["Return neither","Return red only","Return blue only","Return either colour"][returnRule];
  const at=stop?c:2,positions=choose(n,r);
  const endings=Array.from({length:6},(_,i)=>i>b?0:(i+1)*choose(n-i-2,r-2));
  const exact=endings[at-2],by=sum(endings.slice(0,at-1));
  const title=pair?"Draw two without replacement":subset?"Choose three as a set":
    transfer?"Transfer one, then return one":selective?"Let the first colour decide":"Stop on the second red";
  const caption=transfer?"Red in A · "+r:"Red tokens · "+r;
  const report=pair?events[rule]+". Count "+fav+" of "+pairTotal+". Probability "+p(fav,pairTotal)+".":
    subset?"Exactly "+target+" red. Sets "+ways[target]+" of "+sets+". Probability "+p(ways[target],sets)+".":
    transfer?"Return red "+p(back,25)+". Restore counts "+p(restored,25)+". Return same token 1/5.":
    selective?policy+". Red second "+p(second,den)+". Different "+p(different,den)+".":
    "Stop at "+at+" · "+p(exact,positions)+". By then "+p(by,positions)+".";
  const formula=pair?"P=\\frac{"+match.map(i=>pairCounts[i]).join("+")+"}{"+n+"\\times"+(n-1)+"}":
    subset?"P=\\frac{\\binom{"+r+"}{"+target+"}\\binom{"+b+"}{"+(3-target)+"}}{\\binom{"+n+"}{3}}":
    transfer?"P(\\text{return red})=\\frac{"+paths[0]+"+"+paths[2]+"}{25}":
    selective?"P(R_2)=\\frac{"+r+"}{"+n+"}\\frac{"+countR+"}{"+afterR+"}+\\frac{"+b+"}{"+n+"}\\frac{"+r+"}{"+afterB+"}":
    "P(T="+at+")=\\frac{"+exact+"}{"+positions+"}";
  const hint=pair?"The first choice removes one token. Each ordered pair of different tokens is equally likely. Include both colour orders when either is allowed.":
    subset?"Choose the red and blue subsets separately. Multiply the counts, then divide by all three-token subsets. An impossible selection has count zero.":
    transfer?"After the transfer B contains five tokens. One is the actual arrival. Returning any token of the transferred colour restores the colour counts, but only one choice restores every identity.":
    selective?"Write the second denominator on each branch before multiplying. The two routes to a second red are RR and BR.":
    "Mark the positions of all red tokens in a random ordering. To stop at t, choose one earlier red position, put a red at t and place all remaining reds later. These later positions count orders, not extra draws.";
  return {pair,subset,transfer,selective,stop,step,k,c,view,r,b,n,pairCounts,pairTotal,events,rule,match,fav,target,ways,sets,held,firstRed,
    onward,paths,back,restored,redBack,blueBack,afterR,afterB,countR,den,weighted,second,different,policy,at,positions,endings,exact,by,title,caption,report,formula,hint};
}
function lab(title:string,model:S1ChangingSamplesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>changingSamplesTrial(model,v).report};
}
export const s1ChangingSamplesLabs:Record<S1ChangingSamplesModel,Activity>={
  s1OrderedDraws:lab("Update the ordered pairs","s1OrderedDraws",[["Red",1,6,1],["Blue",1,6,1],["Event",0,6,1]],[
    "Remove a red and count possible second reds.","Compare the two possible orders for different colours.","Try a bag containing only one red."
  ]),
  s1SelectThree:lab("Build an unordered sample","s1SelectThree",[["Red",1,6,1],["Blue",2,6,1],["Chosen reds",0,3,1]],[
    "Take three distinct tokens in one selection.","Vary the required number of reds.","Check that the four counts sum to all possible sets."
  ]),
  s1TransferBack:lab("Follow a transferred token","s1TransferBack",[["Red in A",1,4,1],["Red in B",0,4,1],["First blue",0,1,1]],[
    "Start with five tokens in A and four in B.","Compare the two possible transfers before returning one token from B.","Distinguish returning the same colour from returning the exact token."
  ]),
  s1ColourReturn:lab("Use different replacement rules","s1ColourReturn",[["Red",1,6,1],["Blue",1,6,1],["Return rule",0,3,1]],[
    "Read the contents left after each possible first draw.","Return just one colour and check the two denominators.","Compare with returning both colours or neither."
  ]),
  s1SecondRed:lab("Find the last draw","s1SecondRed",[["Red",2,6,1],["Blue",1,5,1],["Stop position",2,7,1]],[
    "Mark the first two red positions in a shuffled order.","Compare stopping exactly at a position with stopping by then.","Change the number of blue tokens to locate the latest possible stop."
  ])
};
export const isS1ChangingSamplesModel=(key:string):key is S1ChangingSamplesModel=>Object.hasOwn(s1ChangingSamplesLabs,key);
