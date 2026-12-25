import type {Activity} from "./public-activities";

export type InterpretResults9Model="s9PointCloud"|"s9TripGraph"|"s9PictureScale"|"s9SpringLine"|"s9ResultProfiles"|"s9ClassWidths";
export const trendSets9=[
  [2,3,4,5,6,7,8,9],
  [1,7,5,2,9,4,10,6],
  [10,8,9,6,5,4,3,1],
  [10,5,7,3,8,1,6,2],
  [4,9,1,6,5,2,8,5]
];
const trends9=["Perfect positive","Positive with scatter","Strong negative","Negative with scatter","No clear linear trend"];
export const tripPoints9=[[0,0],[20,6],[40,6],[70,12],[100,0]];
export function trip9([minute]:number[]){
  const i=tripPoints9.findIndex(([t])=>t>minute);
  const [from,d]=tripPoints9[i<0?3:i-1],[to,end]=tripPoints9[i<0?4:i];
  const distance=Number((d+(end-d)*(minute-from)/(to-from)).toFixed(2));
  return {distance,travelled:minute<=70?distance:24-distance};
}
export const springReadings9=[5,5,8,11,11,14,15,19];
export function lineCounts9([slope,intercept,x]:number[]){
  const gaps=springReadings9.map((y,i)=>y-slope*(i+1)-intercept);
  return {above:gaps.filter(n=>n>0).length,below:gaps.filter(n=>n<0).length,prediction:slope*x+intercept};
}
export const profiles9=[[0,0,1,4,6,4,1,0,0],[1,2,2,2,2,2,2,2,1],[0,0,0,0,1,4,6,4,1]];
export function profile9(index:number){
  const row=profiles9[index-1],scores=row.flatMap((c,i)=>Array<number>(c).fill(i));
  return {row,mean:scores.reduce((a,b)=>a+b,0)/scores.length,range:scores[scores.length-1]-scores[0]};
}
export function widths9([tail]:number[]){
  const counts=[8,12,tail],widths=[2,2,4],density=counts.map((c,i)=>c/widths[i]);
  return {counts,widths,density};
}
export const interpretResults9Labs:Record<InterpretResults9Model,Activity>={
  s9PointCloud:{
    title:"Compare paired observations",
    fields:[["Pattern",1,5,1],["Selected x",1,8,1],["Points plotted",1,8,1],["Show description",0,1,1]],
    guide:["Each pair belongs to a single observation. The x-values run from 1 to 8. Plot a few at a time.",
      "Describe the overall direction, then how tightly the points cluster around an imaginary straight line. Compare all five sets.",
      "Does a pattern prove that changing x will cause y to change? Offer a third variable that might affect both."],
    result:v=>{const row=trendSets9[v[0]-1];return "Pair ("+v[1]+", "+row[v[1]-1]+") · all eight · "+trends9[v[0]-1]}
  },
  s9TripGraph:{
    title:"Follow a rider along one road",
    fields:[["Elapsed minutes",0,100,1],["Display total travelled",0,1,1]],
    guide:["The rider travels along a straight road from the depot, pauses and returns by the same road. Follow the marked time.",
      "Compare a level stretch with a falling stretch. Why can the distance from the depot decrease while the total travelled increases?",
      "Compare speeds using the changes in distance and time. On the return use the size of the change."],
    result:v=>{const r=trip9(v);return r.distance+" km from depot · "+r.travelled+" km travelled"}
  },
  s9PictureScale:{
    title:"Check the size of a symbol",
    fields:[["First count",1,50,1],["Second count",1,50,1],["Scale by area",0,1,1]],
    guide:["Compare two circular symbols. First let the diameter represent the count. Predict the ratio of their areas.",
      "Switch to area scaling. The counts have stayed the same. Which version gives a fair impression if you judge the amount of ink?",
      "For a count ratio of four, predict the diameter ratio required for accurate areas."],
    result:([a,b,c])=>"Second area ÷ first ≈ "+Number(((b/a)**(c?1:2)).toFixed(3))
  },
  s9SpringLine:{
    title:"Fit a line to the readings",
    fields:[["Slope",0,2.5,.5],["Intercept",0,5,.5],["Predict at x",0,10,.5],["Show prediction",0,1,1]],
    guide:["The points show total spring length in cm against load in N. Fit a line through the middle of the points.",
      "Try different slopes and intercepts. Compare how far the points lie above and below the line. Equal counts alone need not give a good fit.",
      "Predict inside the measured range and beyond it. Why would you be cautious about large loads?"],
    result:v=>{const r=lineCounts9(v);return r.prediction+" cm · "+r.above+" above · "+r.below+" below"}
  },
  s9ResultProfiles:{
    title:"Separate centre and spread",
    fields:[["First group",1,3,1],["Second group",1,3,1],["Read score",0,8,1],["Show summaries",0,1,1]],
    guide:["Each group has 16 scores from 0 to 8. Follow the vertices of each frequency polygon to read the counts.",
      "Compare A with B, then A with C. Which pair has an equal centre? Which has an equal spread?",
      "Check your interpretation with the frequencies and summaries. A tall peak alone does not imply a high mean."],
    result:([a,b])=>[a,b].map(i=>{const r=profile9(i);return "Mean "+r.mean+" · range "+r.range}).join(" / ")
  },
  s9ClassWidths:{
    title:"Compare unequal time intervals",
    fields:[["Last frequency",4,24,1],["Use frequency per minute",0,1,1],["Selected interval",1,3,1]],
    guide:["The widths are 2, 2 and 4 minutes. If a height represents the frequency directly, the wide interval receives too much area.",
      "Switch to frequency per minute. Check that multiplying height by interval width gives the correct frequency.",
      "Change the final frequency until the last two bars have equal height. Must the counts also be equal?"],
    result:v=>{const r=widths9(v),i=v[2]-1;return r.counts[i]+" observations · "+r.density[i]+" per minute"}
  }
};
export const isInterpretResults9Model=(m:string):m is InterpretResults9Model=>Object.hasOwn(interpretResults9Labs,m);
