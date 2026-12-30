import type {Activity} from "./public-activities";
import {block,board,combine,identity,inverse,multiply,productBoard,scale,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1MatrixEquationsModel="fp1EqSide"|"fp1EqReverse"|"fp1EqSandwich"|"fp1EqPolynomial"|"fp1EqCancel";
const A=[[1,2],[0,1]],B=[[1,0],[1,1]],C=[[3,4],[1,2]];
const L=inverse(A)!,R=inverse(B)!,I=identity(2);
function read(U:Matrix,V:Matrix,h:string,g:string){
  return valuesTable("Compare corresponding entries",["Slot",h,g],U.flat().map((v,n)=>[
    (n<2?"1":"2")+","+(n%2+1),String(v),String(V.flat()[n])
  ]));
}
function compare(U:Matrix,V:Matrix){
  return U.flat().every((v,n)=>v===V.flat()[n]);
}
const position=(n:number)=>"("+(n<=2?"1":"2")+", "+((n-1)%2+1)+")";
export function matrixEquationTrial(model:FP1MatrixEquationsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1EqSide"){
    const X=multiply(L,C),Y=multiply(C,L),P=j?Y:X;
    return {title:"Which side carries the inverse?",formula:(j?"XA":"AX")+"=C,\\quad A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}",
      guide:"C is the given target. The other array is the inverse of A. Change the equation and compare the same slot of the solution. The table gives both possible products.",
      caption:"Solution entry "+position(i),hint:"Place the inverse on the same side of the equation as A. The adjacent inverse pair cancels without changing the order of any other factors.",
      bridge:j?"X=CA^{-1}":"X=A^{-1}C",
      report:(j?"Right":"Left")+" cancellation. Entry = "+P.flat()[i-1]+".",
      panel:j?productBoard(C,L,i-1,["C","Inverse of A","X"]):productBoard(L,C,i-1,["Inverse of A","C","X"]),
      table:read(X,Y,"Solve AX","Solve XA")};
  }
  if(model==="fp1EqReverse"){
    const P=multiply(A,B),N=j?multiply(L,R):multiply(R,L),Q=multiply(P,N);
    return {title:"Which order undoes AB?",formula:"A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\\ B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}",
      guide:"The left array is AB. The candidate N multiplies the two inverses in reverse order unless the switch is on. Test the output against the identity.",
      caption:"Test entry "+position(i),
      hint:"To cancel the B in AB, the first factor on its right must undo B. Check the entire product before accepting a candidate.",
      bridge:j?"N=A^{-1}B^{-1}":"N=B^{-1}A^{-1}",
      report:(compare(Q,I)?"Identity recovered.":"Incorrect order.")+" Entry = "+Q.flat()[i-1]+".",
      panel:productBoard(P,N,i-1,["AB","Candidate N","Test (AB)N"]),table:read(Q,I,"Test","Target")};
  }
  if(model==="fp1EqSandwich"){
    const target=[[i,4],[1,2]],Y=multiply(L,target),X=multiply(Y,R),T=multiply(multiply(A,X),B);
    return {title:"Two sides, two cancellations",formula:"AXB=C,\\quad C=\\begin{pmatrix} k &4 \\\\ 1&2\\end{pmatrix}",
      guide:"A has rows (1, 2) and (0, 1). B has rows (1, 0) and (1, 1). Set k and solve in two steps. Switch to the check to see the recovered target in the bottom array.",
      caption:"k = "+i+" · first entry of X = "+X[0][0],
      hint:"First multiply the target by the inverse of A on the left. Multiply this intermediate array by the inverse of B on the right. Substitute X into the original order.",
      bridge:"Y=A^{-1}C,\\quad X=YB^{-1}",
      report:"First row of X = ("+X[0].join(", ")+"). "+(compare(T,target)?"Target recovered.":"Check the order."),
      panel:j?productBoard(multiply(A,X),B,0,["AX","B","Recovered C"]):productBoard(Y,R,0,["Y","Inverse of B","X"]),
      table:read(X,T,"X","AXB")};
  }
  if(model==="fp1EqPolynomial"){
    const M=[[2,1],[2,3]],D=scale(j?-1:1,combine(scale(i,I),M,-1)),P=multiply(M,D);
    return {title:"Create a multiple of I",formula:"M^2-5M+4I=0",
      guide:"Use the slider to form the candidate D equal to kI minus M. The switch changes D to its negative. Find a value of k for which MD is a non-zero multiple of I.",
      caption:"k = "+i+" · "+(j?"D = M − kI":"D = kI − M"),
      hint:"Check both off-diagonal entries. When the product is a non-zero scalar times I, divide the candidate by that signed scalar to obtain the inverse.",
      bridge:j?"M(M-kI)=(5-k)M-4I":"M(kI-M)=(k-5)M+4I",
      report:(i===5?"Multiple of I. Divide D by "+P[0][0]+".":"Off-diagonal entries remain.")+" Entry (1, 2) = "+P[0][1]+".",
      panel:productBoard(M,D,1,["M","Candidate D","MD"]),table:read(D,P,"D","MD")};
  }
  const F=[[1,0],[0,j]],X=[[2,1],[i,3]],Y=[[2,1],[0,3]],P=multiply(F,X),Q=multiply(F,Y);
  return {title:"Can a row disappear?",formula:"A=\\begin{pmatrix}1&0\\\\0&"+j+"\\end{pmatrix},\\quad X-Y=\\begin{pmatrix}0&0 \\\\ k&0\\end{pmatrix}",
    guide:"X and Y differ only in the highlighted slot when k is non-zero. Left multiplication by A keeps the first row. The switch controls whether the second row survives.",
    caption:"k = "+i+" · det A = "+j,
    hint:"If A has an inverse, equal products force equal inputs. When A has a zero row here, a difference in the second row of the inputs can disappear completely.",
    bridge:"AX-AY=A(X-Y)",
    report:(compare(X,Y)?"Same inputs.":"Different inputs.")+" "+(compare(P,Q)?"Same products.":"Different products."),
    panel:board(block("AX",P,[2]),"−",block("AY",Q,[2]),block("Difference",combine(P,Q,-1),[2]),j?"A is invertible":"A is singular"),
    table:read(X,Y,"X","Y")};
}
function lab(key:FP1MatrixEquationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>matrixEquationTrial(key,v).report};
}
export const fp1MatrixEquationsLabs:Record<FP1MatrixEquationsModel,Activity>={
  fp1EqSide:lab("fp1EqSide","Choose the side of cancellation",[["entry",1,4,1],["Solve XA = C instead",0,1,1],["View",0,2,1]],[
    "Read which side carries A.","Locate the adjacent inverse.","Compare both first rows."
  ]),
  fp1EqReverse:lab("fp1EqReverse","Test the inverse order",[["entry",1,4,1],["Keep the original order",0,1,1],["View",0,2,1]],[
    "Start with the reversed factors.","Change the proposed inverse.","Locate a failing entry."
  ]),
  fp1EqSandwich:lab("fp1EqSandwich","Solve between two factors",[["target",-2,5,1],["Check by substitution",0,1,1],["View",0,2,1]],[
    "Set the first entry of C.","Inspect the resulting X.","Use substitution to recover C."
  ]),
  fp1EqPolynomial:lab("fp1EqPolynomial","Extract an inverse from an identity",[["coefficient",1,7,1],["Reverse the subtraction",0,1,1],["View",0,2,1]],[
    "Vary the coefficient of I.","Look for a scalar multiple of I.","Check its sign against the identity."
  ]),
  fp1EqCancel:lab("fp1EqCancel","Try to cancel a singular factor",[["parameter",-3,3,1],["Use a non-singular factor",0,1,1],["View",0,2,1]],[
    "Adjust the hidden row.","Compare the two products.","Check when equality of products forces equality of inputs."
  ])
};
export const isFP1MatrixEquationsModel=(key:string):key is FP1MatrixEquationsModel=>Object.hasOwn(fp1MatrixEquationsLabs,key);
