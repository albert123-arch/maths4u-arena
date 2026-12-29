import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {cellGuide,independence,transpose} from "./public-fs-contingency";
export type FSChiIndependenceModel="fsMarginGrid"|"fsRowProducts"|"fsTwoByTwo"|"fsRotateTable"|"fsChoiceTest";
export function independenceTrial(model:FSChiIndependenceModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsMarginGrid"){
    const d=j?-i:i,a=independence([[42+d,18-d],[28-d,12+d]],["AM","PM"],["Tea","Juice"]);
    return {title:"Two linked classifications",formula:"E_{ij}=R_iC_j/N",
      caption:"AM tea = "+a.o[0][0]+" · N = 100",
      guide:"A survey records a visit time and one drink for each of 100 different visitors. Move counts while keeping both time totals and both drink totals fixed. "+cellGuide,
      hint:"The morning group has 60 visitors and 70 visitors choose tea. Under independence the morning tea expectation is 42. All four contributions enter the 5% test.",
      report:"AM tea expected = "+a.e[0][0]+". Contribution = "+show(a.terms[0][0])+". "+a.result,...a.plot};
  }
  if(model==="fsRowProducts"){
    const v=j?[0,i,-i]:[i,-i,0],a=independence([[12+v[0],18+v[1],30+v[2]],[18-v[0],27-v[1],45-v[2]]],["A","B"],["Red","Blue","Gold"]);
    return {title:"The same count transfer",formula:"C_{ij}=\\frac{(O_{ij}-E_{ij})^2}{E_{ij}}",
      caption:"Shift "+i+" · "+(j?"Blue and Gold":"Red and Blue"),
      guide:"Each visitor chooses a colour at one of two stalls. The row totals are 60 and 90. The three colour totals are 30, 45 and 75. Compare the effect of moving the same number in two pairs of columns. "+cellGuide,
      hint:"A given departure contributes more where its expectation is smaller. Check the four changed cells against the row 2 critical value at 5%.",
      report:"A blue expected = "+a.e[0][1]+". "+a.result,...a.plot};
  }
  if(model==="fsTwoByTwo"){
    const d=i+1,a=independence([[20+d,20-d],[20-d,20+d]].map(row=>row.map(v=>v*(1+j))),["East","West"],["Bus","Walk"]);
    return {title:"Travel mode and gate",formula:"\\nu=(2-1)(2-1)=1",
      caption:"N = "+a.n+" · East bus = "+a.o[0][0],
      guide:"Independent visitors report one gate and one mode of arrival. Compare the first sample with a larger independent sample having identical proportions. Use 5%. "+cellGuide,
      hint:"Each row and column has half the total. The four contributions are equal. Use the ordinary Pearson statistic with no continuity adjustment.",
      report:"Each contribution = "+show(a.terms[0][0])+". "+a.result,...a.plot};
  }
  if(model==="fsRotateTable"){
    const o=[[15+i,30-i,15],[10-i,20+i,10]],rows=["A","B"],cols=["X","Y","Z"];
    const a=j?independence(transpose(o),cols,rows):independence(o,rows,cols);
    return {title:"Rows become columns",formula:"\\nu=(r-1)(c-1)",
      caption:a.rows.length+" rows · "+a.columns.length+" columns",
      guide:"A sample of 100 people gives two categorical responses, A or B and X, Y or Z. Reclassify the same observations by exchanging the order of the variables. "+cellGuide,
      hint:"Each observed count moves with its expectation. The total contribution and product of the two dimension adjustments remain unchanged.",
      report:"A and X expected = "+a.e[0][0]+". "+a.result,...a.plot};
  }
  const d=i+1,a=independence([[20+d,20-d,20],[20-d,20+d,20],[20,20,20]],["I","II","III"],["Art","Lab","Talk"],j?1:5);
  return {title:"Session and first choice",formula:"\\nu=(3-1)^2=4",
    caption:"Each session 60 · level "+(j?1:5)+"%",
    guide:"A survey of 180 independent attendees records one session and a first choice of activity. Each activity is chosen 60 times. Examine which cells contribute to the test. "+cellGuide,
    hint:"Only four observed counts differ from 20, but all nine cells belong in the calculation. Association alone does not prove the session caused a preference.",
    report:"Level = "+(j?1:5)+"%. "+a.result,...a.plot};
}
function lab(key:FSChiIndependenceModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>independenceTrial(key,v).report};
}
export const fsChiIndependenceLabs:Record<FSChiIndependenceModel,Activity>={
  fsMarginGrid:lab("fsMarginGrid","Keep the margins fixed",[["cell transfer",0,8,1],["Reverse the transfer",0,1,1],["View",0,2,1]],[
    "Find both sets of totals.","Change one interior cell.","Check which other cells must change."
  ]),
  fsRowProducts:lab("fsRowProducts","Use unequal margins",[["swap size",0,8,1],["Swap the second and third columns instead",0,1,1],["View",0,2,1]],[
    "Compute one expected count.","Compare transfers of the same size.","Explain why their weights differ."
  ]),
  fsTwoByTwo:lab("fsTwoByTwo","Test a two-by-two table",[["departure index",0,8,1],["Double the sample at the same proportions",0,1,1],["View",0,2,1]],[
    "Find all four contributions.","Check the single degree of freedom.","Repeat with twice the information."
  ]),
  fsRotateTable:lab("fsRotateTable","Exchange the variables",[["count shift",0,8,1],["Exchange rows and columns",0,1,1],["View",0,2,1]],[
    "Read a two-by-three table.","Exchange its axes.","Check which quantities remain unchanged."
  ]),
  fsChoiceTest:lab("fsChoiceTest","Test choices across three groups",[["contrast index",0,8,1],["Use the 1% level",0,1,1],["View",0,2,1]],[
    "Locate the departures from independence.","Count the independent cells.","Compare two upper critical values."
  ])
};
export const isFSChiIndependenceModel=(key:string):key is FSChiIndependenceModel=>Object.hasOwn(fsChiIndependenceLabs,key);
