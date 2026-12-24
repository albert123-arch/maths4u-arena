import type {Activity} from "./public-activities";

export function lengthCheck([a,b,c,d,x]:number[]){
  const top=a*x+b,bottom=c*x+d;
  return {top,bottom,gap:top-bottom,equal:top===bottom};
}
export function angleCheck([x,n,k,right]:number[]){
  const total=right?90:180,other=n*x+k;
  return {total,other,remaining:total-x,gap:total-x-other};
}
export type FormEquationsModel="s8MatchSides"|"s8AnglePair"|"s8Age";
export const formEquationsLabs:Record<FormEquationsModel,Activity>={
  s8MatchSides:{title:"Make two marked sides fit",
    fields:[["Top x coefficient",1,6,1],["Top extra",0,35,1],["Bottom x coefficient",1,6,1],["Bottom extra",0,35,1],["Trial x",1,25,.5],["Show lengths",0,1,1]],
    guide:["The ticks require equal widths. Try a value of x. The two free ends meet the same vertical guide only when the widths agree.",
      "Read both rules. Make an equation, remove the same multiple of x on both sides and solve. Set the trial value to check.",
      "Make the two coefficients equal and compare the constants. Can both sides agree for every x? Can they fail for every x?"],
    result:v=>{const r=lengthCheck(v);return "Top "+r.top+" · bottom "+r.bottom+" · difference "+Math.abs(r.gap);}},
  s8AnglePair:{title:"Fill the required turn",
    fields:[["First angle x",1,89,1],["Multiplier",1,6,1],["Extra degrees",0,60,1],["Use a right angle",0,1,1],["Show comparison",0,1,1]],
    guide:["The ray makes an angle x with the right-hand side. The remaining turn to the other boundary is the required second angle.",
      "Change x until the proposed second angle matches the available space. Check with an equation using a total of 180° or 90°.",
      "Switch the total. Which relationship stays fixed? Test if an exact whole-number solution still exists."],
    result:v=>{const r=angleCheck(v);return "Available "+r.remaining+"° · proposed "+r.other+"° · total "+(v[0]+r.other)+"°";}},
  s8Age:{title:"Move two ages together",
    fields:[["Younger now",1,45,1],["Age difference",1,45,1],["Years later",0,20,1],["Show totals",0,1,1]],
    guide:["The second age exceeds the first by a fixed number of years. Identify the amount added to each age.",
      "Move forward one year. Compare the change in their total with the change in their difference.",
      "Write a rule for the total in terms of the younger age now. Why does adding the time just once give the wrong total?"],
    result:([x,d,t])=>"Then "+(x+t)+" and "+(x+d+t)+" · total "+(2*x+d+2*t)+" · gap "+d}
};
export const isFormEquationsModel=(m:string):m is FormEquationsModel=>Object.hasOwn(formEquationsLabs,m);
