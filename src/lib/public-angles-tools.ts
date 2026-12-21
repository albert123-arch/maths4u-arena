import type {Activity} from "./public-activities";

export type AnglesModel="turnArms"|"readMarks"|"angleScale"|"sweepRay"|"lineSectors"|"fullPoint"|"crossingPair"|"angleEquation"|"parallelTest";
export const measured=[37,68,113,146,92,84,25,159,105,48,124,73,132,101,57,167];
export const headings=["A","B","C","D","E","F","G","H"];
export const turnName=(n:number)=>n===0?"zero":n<90?"acute":n===90?"right":n<180?"obtuse":n===180?"straight":n<360?"reflex":"full turn";
export const modTurn=(n:number)=>(n%360+360)%360;
export const rayDirection=(x:number,y:number)=>modTurn(Math.round(180*Math.atan2(-y,x)/Math.PI));
export const markNames=["Parallel lines","Perpendicular lines","Perpendicular bisector","Equal segments"];
export function pairAngles([angle,tilt,first,second]:number[]){
  const lower=angle-tilt;
  return [first%2?angle:180-angle,second%2?lower:180-lower];
}
export function pairReason(first:number,second:number){
  if(first===second)return "corresponding";
  if(first>=3&&second<=2)return (first-2===second?"alternate interior":"co-interior");
  if(first<=2&&second>=3)return (first+2===second?"alternate exterior":"same-side exterior");
  return "one interior, one exterior";
}
export type Equation={left:[number,number];right:[number,number];total:90|180|360|0};
export const equations:Equation[]=[
  {left:[2,12],right:[1,18],total:180},
  {left:[3,-8],right:[2,13],total:180},
  {left:[1,15],right:[2,0],total:90},
  {left:[4,7],right:[6,-15],total:0},
  {left:[3,9],right:[1,53],total:0},
  {left:[5,15],right:[2,-5],total:360},
  {left:[2,-6],right:[4,6],total:180},
  {left:[3,5],right:[2,0],total:90},
  {left:[2,28],right:[1,64],total:0},
  {left:[4,20],right:[1,15],total:360}
];
export const angleExpression=([a,b]:number[])=>(a===1?"":a)+"x"+(b?b<0?" − "+(-b):" + "+b:"");
export function tryAngles([index,x]:number[]){
  const {left:[a,b],right:[c,d],total}=equations[index-1];
  const l=a*x+b,r=c*x+d;
  const valid=l>0&&r>0&&l<(total||180)&&r<(total||180);
  return {l,r,total,valid,correct:valid&&(total?l+r===total:l===r)};
}
export const anglesLabs:Record<AnglesModel,Activity>={
  turnArms:{
    title:"Rotate a pair of rays",fields:[["Start from right",0,359,1],["Marked turn",0,360,1],["Clockwise · 0 no, 1 yes",0,1,1]],
    guide:["Which letter names the vertex?","Rotate both rays by changing the start. Then switch direction without changing the marked size.","How does the arc tell you which of two possible angles to read?"],
    result:([,a])=>"Angle AOB "+a+"° · "+turnName(a)+" · other turn "+(360-a)+"°"
  },
  readMarks:{
    title:"Read the marks",fields:[["Diagram",1,4,1],["Rotation",-50,50,5]],
    guide:["Which marks carry information even on a sketch?","Rotate the diagram and move between the four sets of marks.","Which two facts together establish a perpendicular bisector?"],
    result:([n])=>markNames[n-1]
  },
  angleScale:{
    title:"Read a protractor",fields:[["Diagram",1,measured.length,1],["Reading from the baseline",0,180,1],["Start on left · 0 no, 1 yes",0,1,1],["Show scale · 0 no, 1 yes",0,1,1]],
    guide:["Estimate the marked angle before using a scale.","Centre the protractor at O. Find zero on OA. Drag the pointer towards OB, then use the arrow keys for a single degree.","What would you read from the other zero? How can an estimate rule out that result?"],
    result:([n,reading])=>{
      const target=measured[n-1],delta=Math.abs(reading-target);
      return "Angle AOB "+target+"° · "+(delta?"adjust by "+delta+"°":"exact match")+" · other scale "+(180-target)+"°";
    }
  },
  sweepRay:{
    title:"Construct a turn",fields:[["Target",1,359,1],["Your turn",0,360,1],["Start from right",0,355,5]],
    guide:["Should the arc be smaller or larger than a half-turn?","Drag B anticlockwise from OA. Fine-tune the ray with the slider or the arrow keys.","Explain how you could draw the same pair of rays using the other turn."],
    result:([goal,v])=>(goal===v?"Exact match":(goal>v?"Increase by ":"Decrease by ")+Math.abs(goal-v)+"°")+" · other turn at target "+(360-goal)+"°"
  },
  lineSectors:{
    title:"Split a straight line",fields:[["Angle AOB",10,170,1],["Rotate line",-45,45,5]],
    guide:["Which two rays point in opposite directions?","Change one sector. Rotate the whole figure and compare the sum.","Why do the adjacent angles add to 180° here?"],
    result:([a])=>"Angle BOC "+(180-a)+"° · sum 180°"
  },
  fullPoint:{
    title:"Complete a turn",fields:[["Sector A",15,160,1],["Sector B",15,160,1],["Sector C",15,160,1]],
    guide:["Can the three sectors fit with a fourth positive angle?","Vary one sector and predict what happens to the gap. Try making the total too large.","Why does a negative remainder rule out the diagram?"],
    result:([a,b,c])=>a+b+c<360?"Remaining turn "+(360-a-b-c)+"°":a+b+c===360?"No positive gap":"Overlap "+(a+b+c-360)+"°"
  },
  crossingPair:{
    title:"Opposite or adjacent?",fields:[["Angle A",25,155,1],["Rotation",-40,40,5]],
    guide:["Which angle shares no arm with A?","Rotate the crossing, then vary A. Follow both straight lines through the vertex.","Explain why opposite angles remain equal using two straight-line sums."],
    result:([a])=>"A and C "+a+"° · B and D "+(180-a)+"°"
  },
  angleEquation:{
    title:"Test an angle equation",fields:[["Case",1,equations.length,1],["Try x",1,80,1]],
    guide:["Should the two expressions be equal, or should their sum be fixed?","Choose a trial value. The bars compare your trial with the geometric condition.","Does the solution make both angles possible? Check the original relationship."],
    result:v=>{
      const {l,r,total,valid,correct}=tryAngles(v);
      return l+"° and "+r+"° · "+(!valid?"impossible angle":correct?"condition met":total?"sum "+(l+r)+"°":"difference "+Math.abs(l-r)+"°");
    }
  },
  parallelTest:{
    title:"Test the parallel marks",fields:[["Angle A",40,140,1],["Lower line tilt",-20,20,1],["Top sector · A to D",1,4,1],["Lower sector · E to H",1,4,1]],
    guide:["Which pair is marked, and which angles are between the lines?","Change the tilt of the lower line. Restore the parallel marks and compare the two readings.","Which equality or supplementary pair would prove that the lines are parallel?"],
    result:v=>{
      const [a,b]=pairAngles(v),[,tilt,i,j]=v;
      return headings[i-1]+" "+a+"° · "+headings[j+3]+" "+b+"° · "+pairReason(i,j)+" · "+(tilt?"not parallel":"parallel");
    }
  }
};
export const isAnglesModel=(m:string):m is AnglesModel=>Object.hasOwn(anglesLabs,m);
