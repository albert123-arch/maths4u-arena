import type { FactorModel, Model } from "./public-lesson";
import type { Limit } from "./public-number-tools";

export const divisors=(n:number)=>Array.from({length:n},(_,i)=>i+1).filter(k=>n%k===0);
export const commonDivisors=(a:number,b:number)=>divisors(Math.min(a,b)).filter(n=>a%n===0&&b%n===0);
export const firstMeeting=(a:number,b:number)=>a*b/commonDivisors(a,b).at(-1)!;
export const isFactorModel=(model:Model):model is FactorModel=>Object.hasOwn(factorLabs,model);
export const factorLabs:Record<FactorModel,{title:string; fields:Limit[]; guide:[string,string,string]}>={
  track:{title:"Jump along the track",fields:[["Jump size",1,20,1],["Jumps",-15,15,1]],
    guide:["Where will the next jump land?","Tap a landing or change the jump size. Slide Jumps below zero to explore backwards jumps.","How can division tell you whether a number belongs to this track?"]},
  cycles:{title:"Two rhythms",fields:[["Period A",1,30,1],["Period B",1,30,1],["Time",0,240,1]],
    guide:["At which positive time do both signals fire?","Tap a time, or slide Time to follow later beats. Try a pair where one period divides the other.","Why do the coincidences continue at regular intervals?"]},
  array:{title:"Tile rectangles",fields:[["Tiles",1,144,1],["Row length",1,24,1]],
    guide:["Can you make a rectangle without gaps?","Tap a column or vary the row length. Find two arrangements that are rotations.","When can you stop looking for new pairs?"]},
  common:{title:"Factor cards",fields:[["Number A",1,120,1],["Number B",1,120,1],["Test factor",1,120,1]],
    guide:["Which numbers divide both rows exactly?","Select a factor card to test it in both rows. Look for the largest shared card.","How do you know there is no larger shared factor?"]},
  cuts:{title:"Cut two strips",fields:[["Strip A",1,120,1],["Strip B",1,120,1],["Cut length",1,120,1]],
    guide:["Can both strips be used in full?","Drag the cut marker. Look for a length that leaves no offcut on either strip.","How many individual cuts give the required pieces?"]},
  kits:{title:"Pack equal groups",fields:[["Stock A",1,120,1],["Stock B",1,120,1],["Groups",1,120,1]],
    guide:["How many groups can you fill without leftovers?","Tap a box to set the group count. The two entries in each box show its shares of A and B. Check both stocks.","Why must a valid group count divide both totals?"]},
  mystery:{title:"Hidden partners",fields:[["Integer A",1,120,1],["Integer B",1,120,1]],
    guide:["Which two integers might produce both targets?","Change the two integers independently. Compare each result with the fixed targets.","Is the product test enough? Explain why checking the HCF also matters."]}
};
export function factorResult(model:FactorModel,[a,b,k]:number[],seed:number[]){
  if(model==="track")return b+" × "+a+" = "+a*b+" · One step to the right gives "+a*(b+1);
  if(model==="array")return Math.floor(a/b)+" complete rows · "+a%b+" left over. Factors of "+a+" · "+divisors(a).join(", ");
  const d=commonDivisors(a,b),h=d.at(-1)!,m=a*b/h;
  switch(model){
    case "cycles":return "First shared positive time "+m+" · Next "+2*m+" and "+3*m+". "+(k===0?"Time zero is the shared start.":k%m===0?"Both fire here.":"The cursor is outside a shared beat.");
    case "common":return "Shared factors · "+d.join(", ")+". HCF "+h+". "+(h%k===0?k+" divides both.":k+" does not divide both.");
    case "cuts":return "Remainders "+a%k+" and "+b%k+". Longest exact cut length "+h+" · "+(a/h+b/h)+" pieces in total at this length.";
    case "kits":return "Per group · "+Math.floor(a/k)+" of A and "+Math.floor(b/k)+" of B. Left over · "+a%k+" and "+b%k+". Greatest exact group count "+h+".";
    case "mystery":return "HCF "+h+" · LCM "+m+". "+(h===seed[2]&&m===seed[3]?"Both targets met.":h===seed[2]?"The HCF fits. Change the LCM.":m===seed[3]?"The LCM fits. Change the HCF.":"Try another pair.");
  }
}
