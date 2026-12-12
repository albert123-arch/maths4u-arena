import type { ContentPackage } from "./content-package-schema";

type Question = ContentPackage["questions"][number];

function exercise(id:string, lesson:string, title:string, prompt:string, fields:Question["fields"], hint:string, solution:string): Question {
  return {
    id, family_uid:id, lesson, title, collection:"short", prompt_html:"<p>"+prompt+"</p>",
    hint_html:"<p>"+hint+"</p>", solution_html:"<p>"+solution+"</p>",
    answer_html:"<p>"+solution+"</p>", fields, difficulty:3, marks:fields.length,
    parts:[{label:"", marking_criteria:fields.map((f,i)=>({
      code:"B"+(i+1),marks:1,description_html:"<p>Correct result for "+f.label+".</p>",
    }))}], verification:id,
  };
}

const series = "mixed";
const maps = "plane-maps";
const tex = String.raw;
export const pureApplications:Record<string,Question[]> = {
  "9231-fp1-summation":[
    exercise("arena-series-endpoint",series,"A missing limit",
      tex`The upper limit has been erased. Find the integer \(n\ge 2\) for which \(\displaystyle\sum_{r=2}^{n}\frac{1}{r(r+1)}=\frac{5}{12}\).`,
      [{key:"limit",label:"Upper limit n",type:"number",expected:"11"}],
      "Write the first two terms as differences of fractions. Which fraction survives at the far end?",
      tex`Since \(\frac{1}{r(r+1)}=\frac{1}{r}-\frac{1}{r+1}\), the sum is \(\frac{1}{2}-\frac{1}{n+1}\). Thus \(\frac{1}{n+1}=\frac{1}{12}\), so \(n=11\). The terms are positive, so no second upper limit gives this sum.`),
    exercise("arena-series-cancellation",series,"Check the cancellation",
      tex`A student claims that \(\displaystyle\sum_{r=1}^{6}\left(\frac1r-\frac1{r+2}\right)=1-\frac18\). List the fractions that do not cancel. Give the exact value of the sum and the number of uncancelled fractions before simplification.`,
      [{key:"sum",label:"Exact sum",type:"number",expected:"69/56"},{key:"terms",label:"Uncancelled fractions",type:"number",expected:"4"}],
      "Write the positive and negative fractions on separate lines. At which denominator does each line start?",
      tex`The denominators in the positive row run from 1 to 6. The negative row runs from 3 to 8. Only 3 to 6 cancel, leaving four terms \(1+\frac12-\frac17-\frac18=\frac{69}{56}\).`),
    {
      id:"arena-series-error-bound",family_uid:"arena-series-error-bound",lesson:series,
      title:"A guaranteed accuracy",collection:"exam",difficulty:4,marks:4,fields:[],
      prompt_html:tex`<p>Let \(S_n=\displaystyle\sum_{r=1}^n\frac{2}{r(r+2)}\) and \(S=\lim_{n\to\infty} S_n\).</p><p>Derive an exact expression for \(S-S_n\). Find the least positive integer \(n\) for which the error is less than \(\frac1{20}\). Prove that your integer is the least possible.</p>`,
      hint_html:"<p>Can you compare the two surviving fractions with a pair of equal fractions?</p>",
      answer_html:tex`<p>\(S-S_n=\frac{1}{n+1}+\frac{1}{n+2}\). The least value is \(39\).</p>`,
      solution_html:tex`<p>Write each term as \(\frac1r-\frac1{r+2}\). Cancellation gives \(S_n=1+\frac12-\frac1{n+1}-\frac1{n+2}\). The last two fractions tend to zero, so \(S=\frac32\).</p><p>For \(n=39\), the error is \(\frac1{40}+\frac1{41}<\frac2{40}\). For \(n=38\), it is \(\frac1{39}+\frac1{40}>\frac2{40}\). Both fractions decrease strictly with \(n\), proving minimality.</p>`,
      parts:[{label:"",marking_criteria:[
        {code:"M1",marks:1,description_html:"<p>Split the term into two fractions with the correct shift.</p>"},
        {code:"A1",marks:1,description_html:"<p>Obtain both terms of the exact remainder from the limit.</p>"},
        {code:"B1",marks:1,description_html:"<p>Show that 39 satisfies the strict inequality.</p>"},
        {code:"B2",marks:1,description_html:"<p>Reject 38 and justify why every smaller positive integer also fails.</p>"},
      ]}],verification:"arena-series-error-bound",
    },
  ],
  "9231-fp1-matrices1":[
    exercise("arena-map-reflection",maps,"Recover a reflection",
      tex`A reflection in a line through the origin maps \(P=(4,1)\) to \(P'=(-1,-4)\). Find the gradient of the mirror line and the image of \(Q=(2,-5)\).`,
      [{key:"gradient",label:"Gradient",type:"number",expected:"-1"},{key:"image",label:"Image of Q (x, y)",type:"pairs",expected:"(5,-2)"}],
      "Where must the midpoint of the segment joining P and its image lie?",
      tex`The midpoint is \((\frac32,-\frac32)\), on the mirror line. The line through this point and the origin is \(y=-x\), perpendicular to \(PP'\). The rule \((x,y)\mapsto(-y,-x)\) gives \((5,-2)\).`),
    exercise("arena-map-order",maps,"Two possible orders",
      tex`A shear \(S\) maps \((x,y)\) to \((x+2y,y)\). A reflection \(R\) maps \((x,y)\) to \((x,-y)\). Starting from \((1,3)\), find the image for each order. Do the transformations commute? Explain using your two points.`,
      [{key:"first",label:"S then R (x, y)",type:"pairs",expected:"(7,-3)"},{key:"second",label:"R then S (x, y)",type:"pairs",expected:"(-5,-3)"}],
      "Record the point after the first transformation each time. Which sign does its second coordinate have?",
      tex`Shearing first gives \((7,3)\), then \((7,-3)\). Reflecting first gives \((1,-3)\), then \((-5,-3)\). One pair of different images is enough to disprove commutativity.`),
    exercise("arena-map-preimage",maps,"Work backwards",
      tex`A linear transformation sends \((x,y)\) to \((2x+y,x+3y)\). Its image point is \((7,11)\). Recover the original point. How many original points could give this image?`,
      [{key:"point",label:"Original point (x, y)",type:"pairs",expected:"(2,3)"},{key:"count",label:"Number of possible original points",type:"number",expected:"1"}],
      "The two image coordinates give simultaneous equations. Decide whether they determine a unique point.",
      tex`From \(y=7-2x\), substitution gives \(x+3(7-2x)=11\). Hence \(x=2\) and \(y=3\). The determinant \(2(3)-1=5\) is non-zero, so the preimage is unique.`),
  ],
};
