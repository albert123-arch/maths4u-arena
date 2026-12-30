import type {Activity} from "./public-activities";
import {combine,determinant,identity,multiply,productBoard,scale} from "./public-fp1-matrix";
import {mapLine,mapTable,planeMap,readPoint,type Point} from "./public-fp1-matrix-plane";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1MixedMatricesModel="fp1MixRect"|"fp1MixInverse"|"fp1MixOrder"|"fp1MixArea"|"fp1MixFamily";
export function mixedMatrixTrial(model:FP1MixedMatricesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1MixRect"||model==="fp1MixInverse"){
    const rect=model==="fp1MixRect";
    const A=rect?[[1,2,j?1:-1],[0,1,2]]:[[2,1],[1,1+j]],h=3+j;
    const B=rect?[[1,0],[2,1],[0,1]]:combine(scale(h,identity(2)),A,-1);
    const P=multiply(A,B),d=determinant(rect?P:A),r=Math.floor(i/2),c=i%2;
    const panel=productBoard(A,B,i,rect?["A","B","AB"]:["A","C","AC"]);
    const caption="Entry "+(r+1)+", "+(c+1)+" gives "+P[r][c];
    const table=valuesTable("One term from each pair",["Index","Factors","Term"],A[r].map((a,l)=>[
      String(l+1),a+" × "+B[l][c],String(a*B[l][c])]));
    if(rect)return {title:"Which entries change?",formula:"A_{2\\times3}B_{3\\times2}=P_{2\\times2}",
      guide:"Select a product entry in reading order from zero to three. Change just the last entry of the first row of A. Observe which column of B cancels that change.",
      hint:"The change is twice the last row of B added to the first row of the product. Use the two diagonals to test the new determinant.",
      bridge:"\\det(AB)=5\\cdot3-"+P[0][1]+"\\cdot2",panel,caption,table,report:caption+". det(AB) = "+d+"."};
    return {title:"Where is the inverse?",formula:"C="+h+"I-A",
      guide:"Read the selected entry of AC. Look at both diagonal entries and both zeroes. When the last entry of A changes, the definition of C also changes.",
      hint:"Use the scalar on the diagonal to turn AC into I. Dividing C by that scalar gives a right inverse of the square matrix A.",
      bridge:"AC="+h+"A-A^2="+(d===1?"":d)+"I",panel,caption,table,
      report:caption+". AC = "+(d===1?"I":"3I")+". Divide C by "+d+"."};
  }
  if(model==="fp1MixOrder"){
    const S=[[1,i],[0,1]],R=[[-1,0],[0,1]],A=j?multiply(S,R):multiply(R,S);
    const tri:Point[]=[[1,1],[2,1],[1,-1]],panel=planeMap(A,tri),dest=readPoint(panel.after[0]);
    return {title:"Order leaves a trace",formula:"S=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix},\\quad R=\\begin{pmatrix}-1&0\\\\0&1\\end{pmatrix}",
      guide:"The ring tracks the image of P = (1, 1). Squares mark the original vertices and circles the final vertices. Switch which operation happens first. Compare the two images of P.",
      hint:"Act on a column from right to left. The sign of the shear term depends on whether the shear itself gets reflected. Only the reflection reverses orientation.",
      bridge:j?"SR:\\ X=-x+ky":"RS:\\ X=-x-ky",panel,caption:"P maps to "+dest,
      report:(j?"SR":"RS")+" sends P to "+dest+". Area factor 1.",table:mapTable(A,tri,["P","Q","T"])};
  }
  if(model==="fp1MixArea"){
    const a=j?-1:1,M=[[i,a],[a,i]],d=determinant(M);
    const tri:Point[]=[[0,0],[2,0],[0,1]],panel=planeMap(M,tri,[],1);
    const sense=d>0?"Preserved":d<0?"Reversed":"Collapsed";
    return {title:"A unit area under strain",formula:"M=\\begin{pmatrix}k&"+a+"\\\\"+a+"&k\\end{pmatrix}",
      guide:"The dashed triangle has area one. The ring follows the vertex at (2, 0). Look for a line image, a reversal and a larger triangle. Then change both signs together.",
      hint:"The sign of a non-zero determinant gives orientation. Its magnitude gives area scale. Both off-diagonal entries change sign, leaving their product unchanged.",
      bridge:"\\det M=k^2-1",caption:"Image area "+Math.abs(d),panel,
      report:"det M = "+d+". "+sense+". Area "+Math.abs(d)+".",table:mapTable(M,tri,["O","P","Q"])};
  }
  const M=[[2,1],[i,2]],{panel,invariant}=mapLine(M,[.5,.5+j],[1,1]),d=determinant(M);
  return {title:"Fit the line, then find the scale",formula:"M=\\begin{pmatrix}2&1\\\\k&2\\end{pmatrix}",
    guide:"The dashed candidate has equation y = x + b. The ring follows the image of its point with x = 1/2. Find a match with the solid line. Test the other intercept at the same k.",
    hint:"On the line the image has X = 3x + b. Requiring Y − X to equal b for every x determines k. Then calculate the determinant at that k.",
    bridge:"Y-X=(k-1)x+b",panel,caption:"b = "+j+" and k = "+i,
    report:(invariant?"Invariant line.":"Different line.")+" Area factor "+Math.abs(d)+".",
    table:mapTable(M,[[0,j],[.5,.5+j],[1,1+j]],["At zero","At 1/2","At one"])};
}
function lab(key:FP1MixedMatricesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedMatrixTrial(key,v).report};
}
export const fp1MixedMatricesLabs:Record<FP1MixedMatricesModel,Activity>={
  fp1MixRect:lab("fp1MixRect","A rectangular route to a square",[["entry",0,3,1],["Change the top right sign",0,1,1],["View",0,2,1]],[
    "Select a cell in the product.","Build it from a row and a column.","Predict the effect on the determinant."
  ]),
  fp1MixInverse:lab("fp1MixInverse","An inverse from a quadratic identity",[["entry",0,3,1],["Increase the last diagonal entry",0,1,1],["View",0,2,1]],[
    "Inspect the second factor.","Follow an off-diagonal cancellation.","Decide whether to divide by a scalar."
  ]),
  fp1MixOrder:lab("fp1MixOrder","Reverse a pair of maps",[["shear",-2,2,1],["Reflect first",0,1,1],["View",0,2,1]],[
    "Shear in the x-direction.","Reflect in the y-axis.","Swap the operations and compare the vertices."
  ]),
  fp1MixArea:lab("fp1MixArea","Sort by signed area",[["diagonal",-2,2,1],["Negate both off-diagonal entries",0,1,1],["View",0,2,1]],[
    "Change the diagonal.","Check for collapse.","Compare area and orientation."
  ]),
  fp1MixFamily:lab("fp1MixFamily","Fit a line and interpret the map",[["parameter",-2,4,1],["Give the line intercept one",0,1,1],["View",0,2,1]],[
    "Fit a preserved gradient.","Move to a parallel line.","Compare invariance with the area factor."
  ])
};
export const isFP1MixedMatricesModel=(key:string):key is FP1MixedMatricesModel=>Object.hasOwn(fp1MixedMatricesLabs,key);
