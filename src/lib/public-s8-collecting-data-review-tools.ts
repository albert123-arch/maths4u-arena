import type {Activity} from "./public-activities";

export type SampleReviewModel="s8ShotTrial"|"s8Squads";
export const shots=[[9,6],[7,6],[8,4],[5,6],[7,4],[6,4]];
export function shotTrial([n,order]:number[]){
  const rows=shots.map(([near,far],i)=>({near,far,id:i+1})).filter(t=>t.id<=n&&(order===0||t.id%2===order%2));
  const sum=(key:"near"|"far")=>rows.reduce((s,t)=>s+t[key],0);
  return {rows,near:sum("near"),far:sum("far"),attempts:10*rows.length};
}
export function squads([a,b]:number[]){
  // Ten blocks of ten shots at each line. The two groups have different success rates.
  const near=8*a+4*(10-a),far=7*b+3*(10-b);
  return {near,far,difference:near-far};
}
export const sampleReviewLabs:Record<SampleReviewModel,Activity>={
  s8ShotTrial:{
    title:"A paired shooting trial",fields:[["Players recorded",2,6,1],["Order · 0 all, 1 near first, 2 far first",0,2,1]],
    guide:["Each player takes ten shots at 2 m and ten at 4 m. Odd player numbers start near. Predict which line will have the higher total.",
      "Add the players one at a time. Separate the two starting orders. Compare attempts as well as baskets.",
      "Which claim is supported about these players? What else would you need to generalise to a whole school?"],
    result:v=>{
      const {attempts,near,far}=shotTrial(v);
      return "Near "+near+" of "+attempts+" · far "+far+" of "+attempts+" · "+(near===far?"level":(near>far?"near":"far")+" ahead by "+Math.abs(near-far));
    }
  },
  s8Squads:{
    title:"Change who takes the shots",fields:[["Regulars at 2 m",0,10,1],["Regulars at 4 m",0,10,1]],
    guide:["At each distance ten players take ten shots each. How could changing the group affect the result?",
      "Each regular scores 8 near and 7 far. Each beginner scores 4 near and 3 far. Change the numbers of regulars in the two groups.",
      "Try to make the far total higher. Then match the group sizes. Which design gives a fairer comparison?"],
    result:v=>{
      const {near,far,difference}=squads(v);
      return near+"% near · "+far+"% far · "+(difference>0?"near":"far")+" higher by "+Math.abs(difference)+" percentage points";
    }
  }
};
export const isSampleReviewModel=(m:string):m is SampleReviewModel=>Object.hasOwn(sampleReviewLabs,m);
