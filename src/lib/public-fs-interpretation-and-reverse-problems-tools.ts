import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {cellGuide,independence} from "./public-fs-contingency";
import {barKey,chiCut,chiTail,frequencyPlot,goodness,verdict} from "./public-fs-chi";
export type FSChiReverseModel="fsRateDirection"|"fsScaleTest"|"fsMissingPair"|"fsTailBracket"|"fsInverseCell";
export function reverseTrial(model:FSChiReverseModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsRateDirection"){
    const d=j?-i:i,a=independence([[30-d,120+d],[10+d,40-d]],["A","B"],["Fail","Pass"]);
    return {title:"Compare two failure rates",formula:"\\text{Rate}=\\frac{\\text{failures}}{\\text{batch size}}",
      caption:"Failures · A = "+(30-d)+" · B = "+(10+d),
      guide:"Inspect 150 independent components from A and 50 from B. Hold the total number of failures at 40. Compare failure percentages within each batch before testing at 5%. "+cellGuide,
      hint:"The larger batch may contain more failures but have a smaller proportion failing. A positive discrepancy is an excess over the expected count.",
      report:"A = "+show(100*(30-d)/150,2)+"%. B = "+2*(10+d)+"%. "+a.result,...a.plot};
  }
  if(model==="fsScaleTest"){
    const m=i+1,o=[24,18,18].map(v=>v*m),e=[20*m,20*m,20*m],a=goodness(o,e);
    return {title:"A sequence of sample sizes",formula:"X^2_{\\rm new}=mX^2_{\\rm original}",
      caption:"Multiplier "+m+" · N = "+60*m,
      guide:"The null law predicts three equal probabilities. Each setting represents fresh independent results with proportions 0.4, 0.3 and 0.3. The default level is 5%. "+barKey,
      hint:"Multiplying all counts by m multiplies squared differences by its square and the denominators by m. The final groups and two degrees of freedom stay fixed.",
      report:"Multiplier = "+m+". "+verdict(a.stat,2,j?1:5),...frequencyPlot(o,e)};
  }
  if(model==="fsMissingPair"){
    const d=(i+3)*(j?-1:1),o=[20+d,20-d,20],e=[20,20,20],a=goodness(o,e);
    return {title:"Two signs, one statistic",formula:"X^2=\\frac{(x-20)^2}{10}",
      caption:"First count "+o[0]+" · second "+o[1],
      guide:"Sixty observations are compared with equal probabilities for three groups. The last count is 20. Vary the distance of the first count x from 20 and reverse the sign. "+barKey,
      hint:"The first two counts add to 40. A squared difference loses the sign, so the statistic alone may leave two possible ordered rows.",
      report:"First minus expected = "+d+". "+verdict(a.stat,2),...frequencyPlot(o,e)};
  }
  if(model==="fsTailBracket"){
    const v=4+i,df=j?4:2,cuts=([10,5,1] as const).map(p=>chiCut(df,p));
    const bracket=v<cuts[0]?"p > 0.10":v<cuts[1]?"0.05 < p < 0.10":v<cuts[2]?"0.01 < p < 0.05":"p < 0.01";
    const chart=chiTail(v,df);
    return {title:"Area beyond the statistic",formula:"p=P(\\chi^2_\\nu\\ge x_{\\rm obs})",
      caption:"Statistic = "+v+" · df = "+df,
      guide:"The shaded right tail begins at the observed statistic. A second mark shows the 5% cut. Near the cut the marks may overlap. The curve continues beyond 16. Compare the observed point with upper cuts for 10%, 5% and 1%.",
      hint:"A larger statistic leaves less probability to its right. Use the cuts for the selected degrees of freedom. The table gives an interval for p.",
      report:"Upper cuts = "+cuts.map(c=>c.toFixed(3)).join(", ")+". "+bracket+".",
      chart:{...chart,shades:[{...chart.curves[0],lo:v}]}};
  }
  const d=j?-i:i,a=independence([[20+d,20-d],[30-d,30+d]],["I","II"],["Left","Right"]);
  return {title:"A missing count with margins",formula:"X^2=\\frac{(x-20)^2}{6}",
    caption:"Top left x = "+(20+d),
    guide:"Groups I and II have sizes 40 and 60. Fifty people choose each direction. Explore counts within eight of the expected top left entry. Use the fixed margins to derive the full range. "+cellGuide,
    hint:"Every discrepancy has the same magnitude. Solve the quadratic inequality on both sides of 20 and retain nonnegative integer counts. Use the 5% cut on row 1.",
    report:"Distance = "+Math.abs(d)+". "+a.result,...a.plot};
}
function lab(key:FSChiReverseModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>reverseTrial(key,v).report};
}
export const fsChiReverseLabs:Record<FSChiReverseModel,Activity>={
  fsRateDirection:lab("fsRateDirection","Compare batch rates",[["failure transfer",0,8,1],["Move failures towards A",0,1,1],["View",0,2,1]],[
    "Compare counts and group sizes.","Find both within-batch rates.","Check discrepancy signs before interpreting."
  ]),
  fsScaleTest:lab("fsScaleTest","Scale the independent sample",[["sample index",0,8,1],["Test at 1%",0,1,1],["View",0,2,1]],[
    "Preserve the observed proportions.","Find the first rejection.","Compare it with the stricter level."
  ]),
  fsMissingPair:lab("fsMissingPair","Recover two hidden counts",[["distance index",0,8,1],["Use the smaller first count",0,1,1],["View",0,2,1]],[
    "Use the known total.","Read the two possible signs.","Check whether the first count is above expectation."
  ]),
  fsTailBracket:lab("fsTailBracket","Bracket a tail area",[["statistic index",0,8,1],["Use four degrees of freedom",0,1,1],["View",0,2,1]],[
    "Locate the statistic.","Compare the three upper cuts.","Find the bracket for the p-value."
  ]),
  fsInverseCell:lab("fsInverseCell","Solve for a missing table entry",[["distance",0,8,1],["Move below expectation",0,1,1],["View",0,2,1]],[
    "Recover every entry from the first.","Compare both directions.","Find the two rejection intervals."
  ])
};
export const isFSChiReverseModel=(key:string):key is FSChiReverseModel=>Object.hasOwn(fsChiReverseLabs,key);
