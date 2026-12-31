import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ParameterSystemsModel} from "./public-fp2-systems-with-unknown-parameters-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ParameterSystemsModel>();
const a="fp2ParameterSystemsPivot",b="fp2ParameterSystemsTarget",c="fp2ParameterSystemsRoots",d="fp2ParameterSystemsDouble",e="fp2ParameterSystemsCancel";
const start=(...v:number[])=>[...v,0];

section("Find the exceptional value first",undefined,10,[1,2,4],
  "A parameter in a coefficient can change the number of independent equations. Use elimination to expose the last pivot. A non-zero pivot permits division. When it is zero, read the entire reduced equation including its right side before deciding what the planes do.",
  ["The same pivot with two totals","For ~x+z=2~, ~y-z=1~, ~x+y+kz=4~, subtract the first two equations from the third. This leaves ~kz=1~. If ~k\\ne0~ then ~z=1/k,x=2-1/k,y=1+1/k~. At ~k=0~ we would need ~0=1~, so there is no solution. With final total 3 instead, the exceptional row becomes ~0=0~ and the first two planes share a line with the third."]);
ask("Find the pivot","For ~x+z=2~, ~y-z=1~, ~x+y+(k-5)z=3~, which k makes the last row vanish after subtracting the first two?",
  a,start(1,1,0),5,"The two contributions to z cancel in the sum of the first two equations.",
  "The new last row is ~(k-5)z=0~.",
  "All coefficients vanish exactly at ~k=5~.");
ask("A regular value","For ~x+z=2~, ~y-z=1~, ~x+y+2z=4~, give x, y and z.",
  a,start(4,2,1),["3/2","3/2","1/2"],"First obtain a single equation in z.",
  "Subtraction gives ~2z=1~, so ~z=1/2~.",
  "Then ~x=2-1/2=3/2~ and ~y=1+1/2=3/2~.","ordered");
ask("A failed division","The last equation becomes ~kz=1~. At ~k=0~, how many triples satisfy the system?",
  a,start(2,0,1),0,"Substitute before attempting division.",
  "The last equation becomes ~0=1~.",
  "The contradiction excludes every triple.");
ask("Parametrise the exceptional line","For ~x+z=2~, ~y-z=1~, ~x+y=3~, take ~z=t~. Give the direction of the solution line with z component 1.",
  a,start(6,0,0),[-1,1,1],"Solve the first two equations in terms of t.",
  "We obtain ~(2-t,1+t,t)~ and the last total is 3 for every t.",
  "The coefficients of t give ~(-1,1,1)~.","ordered");
ask("Avoid a false exception","For ~x+z=2~, ~y-z=1~, ~x+y+kz=3~, how many real k make the system inconsistent?",
  a,start(8,-1,0),0,"Decide what happens at the only singular value.",
  "When ~k\\ne0~, the final relation ~kz=0~ forces ~z=0~.",
  "At zero, z is free and the first two rows still determine x and y. There are no inconsistent values.");

section("Separate coefficients and totals",undefined,10,[6,7,9,10],
  "A second parameter on the right does not change the coefficient determinant. It can decide whether a zero row is a repetition or a contradiction. Keep the two parameters distinct until you state the cases.",
  ["A condition involving two parameters","For ~x+y=1~, ~y+z=1~, ~x+(2+k)y+z=b~, the final relation is ~ky=b-2~. If ~k\\ne0~, set ~y=(b-2)/k~ and ~x=z=1-y~. At ~k=0~ the system is consistent exactly when ~b=2~. Then every ~(1-t,t,1-t)~ is a solution."]);
ask("Identify the determinant","For rows ~(1,1,0),(0,1,1),(1,2+k,1)~ the determinant is ~ck~. Find c.",
  b,start(2,1,0),-1,"Replace row three by itself minus rows one and two.",
  "This creates ~(0,k,0)~ without changing the determinant.",
  "The minor at row three, column two is 1 and the cofactor sign is negative. Hence the determinant is ~-k~.");
ask("Set the compatible total","The first two equations are ~x+y=6~ and ~y+z=-1~. For ~x+2y+z=b~ to be consistent, find b.",
  b,start(5,0,0),5,"Add the known equations.",
  "The combined coefficients are exactly those of the third equation.",
  "The matching total is ~6-1=5~.");
ask("Negative coefficient","Solve ~x+y=1~, ~y+z=1~, ~x+0y+z=3~. Enter x, y and z.",
  b,start(1,-2,1),["3/2","-1/2","3/2"],"Here ~2+k=0~ does not mean ~k=0~.",
  "We have ~k=-2~, so ~-2y=3-2=1~.",
  "Thus ~y=-1/2~ and both x and z equal ~3/2~.","ordered");
ask("Classify the singular case","For ~x+y=1~, ~y+z=1~, ~x+(2+k)y+z=b~, choose the condition giving infinitely many solutions.",
  b,start(3,0,1),"~k=0,\\ b=2~","Both sides of ~ky=b-2~ must vanish independently of y.",
  "A non-zero k fixes y. A zero k requires ~b=2~.",
  "Only ~k=0,b=2~ leaves y free and gives a line.",["~k\\ne0,\\ b=2~","~k=0,\\ b\\ne2~","~k=0,\\ b=2~"]);
ask("Recover an unknown parameter","In ~x+y=1~, ~y+z=1~, ~x+(2+k)y+z=5~, the solution has ~x=-1/2~. Find k.",
  b,start(9,2,1),2,"Recover y from x before using the third equation.",
  "The first equation gives ~y=3/2~ and subtracting the first two rows from the third gives ~ky=3~.",
  "Hence ~k=3/(3/2)=2~.");

section("Test both zeros of a determinant",undefined,11,[11,12,14,15],
  "Factoring a determinant gives candidates, not the final classification. Substitute each candidate into the original equations. Proportional coefficient rows may agree for one parameter value and disagree for another.",
  ["The two signs have different outcomes","For ~x+ky=1~, ~kx+y=1~, ~z=1~, the determinant is ~1-k^2~. When ~k\\ne\\pm1~, subtraction gives ~x=y~ and hence ~x=y=1/(1+k)~. At ~k=1~, both equations become ~x+y=1~, giving a line at height 1. At ~k=-1~ they add to ~0=2~, so no point exists."]);
ask("List all candidates","For rows ~(1,k,0),(k,1,0),(0,0,1)~, give both singular k values in increasing order.",
  c,start(2,0,0),[-1,1],"Expand along the last column.",
  "The determinant is ~1-k^2=(1-k)(1+k)~.",
  "Its two zeros in order are ~-1,1~.","ordered");
ask("One free choice","For ~x+ky=1~, ~kx+y=1~, ~z=1~ with ~k=1~, find the point where ~y=3~.",
  c,start(5,1,0),[-2,3,1],"The first two equations now coincide.",
  "Put ~y=3~ in ~x+y=1~ to get ~x=-2~.",
  "With ~z=1~, the point is ~(-2,3,1)~.","ordered");
ask("A contradictory pair","With ~k=-1~, add the two equations ~x+ky=1~ and ~kx+y=1~. What is the right side of the resulting zero row?",
  c,start(7,-1,0),2,"Check whether the equations are multiples including constants.",
  "The left sides ~x-y~ and ~-x+y~ cancel.",
  "The right side is ~1+1=2~, proving inconsistency.");
ask("Reverse the second total","Now use ~x+ky=1~, ~kx+y=-1~, ~z=1~. For which k is there a whole line of solutions?",
  c,start(4,-1,1),-1,"Check both ~k=1~ and ~k=-1~.",
  "At ~k=1~, the identical left sides have different totals. At ~k=-1~, the second equation is the negative of the first.",
  "Only ~k=-1~ leaves one free choice, giving a line.");
ask("Solve away from the exceptions","Solve ~x+2y=1~, ~2x+y=1~, ~z=1~. Enter x, y and z.",
  c,start(2,2,0),["1/3","1/3",1],"Subtract the first two equations.",
  "Their difference gives ~x=y~. Substitution yields ~3x=1~.",
  "Thus ~x=y=1/3~ and ~z=1~.","ordered");

section("Inspect a repeated determinant root",undefined,10,[16,17,19],
  "A repeated zero can occur when two pivots disappear at the same value. Check the remaining rows. One surviving independent condition gives a plane, while even a single contradictory row rules out every point.",
  ["Two pivots at once","Take ~x+y+z=1~, ~x+ky+z=1~ and ~x+y+kz=1~. Subtract row one from rows two and three. The determinant is ~(k-1)^2~ and the final equations are ~(k-1)y=(k-1)z=0~. For ~k\\ne1~ the solution is ~(1,0,0)~. At ~k=1~ all three planes coincide and ~(1-s-t,s,t)~ is the general solution."]);
ask("Check the determinant value","For coefficient rows ~(1,1,1),(1,k,1),(1,1,k)~, find the determinant when ~k=-1~.",
  d,start(3,-1,0),4,"Reduce rows two and three before expanding.",
  "Subtracting row one produces pivots ~1,k-1,k-1~.",
  "The product at ~k=-1~ is ~1(-2)(-2)=4~.");
ask("Interpret two zero rows","For ~x+y+z=x+ky+z=x+y+kz=1~ at ~k=1~, how many independent real parameters describe the common set?",
  d,start(1,1,0),2,"Count how many different restrictions survive.",
  "There is only one equation ~x+y+z=1~.",
  "Two coordinates can be chosen freely, and the third is determined.");
ask("Change a single constant","The three left sides are ~x+y+z,x+ky+z,x+y+kz~ with totals ~1,1,2~. At ~k=1~, how many solutions exist?",
  d,start(7,1,1),0,"Compare rows one and three.",
  "The same expression would have to equal both 1 and 2.",
  "The last reduced row is ~0=1~. No solution exists.");
ask("Recover the point after a change","Set ~k=0~ in ~x+y+z=1~, ~x+ky+z=1~, ~x+y+kz=2~. Enter x, y and z.",
  d,start(4,0,1),[2,0,-1],"Subtract the first equation from each other equation.",
  "We obtain ~-y=0~ and ~-z=1~.",
  "Thus ~y=0,z=-1~ and the first equation gives ~x=2~.","ordered");
ask("A repeated root with a different geometry","For ~x=0~, ~y=1~, ~y+(k-1)^2z=1~, classify the common set at ~k=1~.",
  d,start(9,2,0),"A line","Count independent rows after substitution.",
  "The last equation repeats ~y=1~ while ~x=0~ remains.",
  "The free variable z gives a line. A double zero of the determinant did not determine the dimension.",["A point","A line","A plane","No points"]);

section("Preserve a cancelled case",undefined,12,[21,22,24,26],
  "If a parameter factor occurs on both sides, cancellation is valid only when that factor is non-zero. A simple formula can produce one valid point at an exceptional value without listing all the solutions there.",
  ["A valid point can hide a line","Let ~x=2,y=-1~ and ~x+y+(k+1)z=k^2~. This reduces to ~(k+1)z=(k+1)(k-1)~. When ~k\\ne-1~ the only solution has ~z=k-1~. At ~k=-1~, the equation reads ~0=0~. Every ~(2,-1,t)~ works. Substituting into the simplified formula gives only one of these points."]);
ask("Name the excluded value","When solving ~(k+1)z=k^2-1~, which value must be tested separately before cancelling?",
  e,start(2,0,0),-1,"Factor the right side.",
  "We obtain ~(k+1)z=(k+1)(k-1)~.",
  "The cancelled factor vanishes at ~k=-1~.");
ask("Check a point omitted by cancellation","At ~k=-1~ in ~x=2,y=-1,x+y+(k+1)z=k^2~, which z values are possible?",
  e,start(5,-1,0),"All real values","Compare the original equation with the simplified one.",
  "The third equation becomes ~1+0z=1~.",
  "It is true for all real z. The value ~-2~ is only one choice.",["Only ~-2~","No real values","All real values"]);
ask("Apply the formula in its domain","For ~x=2,y=-1,x+y+(k+1)z=k^2~, find z at ~k=2~.",
  e,start(8,2,0),1,"Check that ~k+1~ is non-zero.",
  "The equation becomes ~1+3z=4~.",
  "Hence ~z=1~, agreeing with ~k-1~.");
ask("An extra unit changes consistency","With ~x=2,y=-1~, replace the third equation by ~x+y+(k+1)z=k^2+1~. At ~k=-1~ what is the right side minus the left side?",
  e,start(3,-1,1),1,"The z term vanishes.",
  "The left side is 1 and the right side is 2.",
  "The difference is 1, so no value of z works.");
ask("A regular value after the change","Let ~x=2,y=-1,x+y+(k+1)z=k^2+1~. Find z for ~k=1~.",
  e,start(1,1,1),"1/2","Substitute the known coordinates first.",
  "The third equation becomes ~1+2z=2~.",
  "Subtracting 1 and dividing by 2 gives ~z=1/2~.");
ask("Include every consistent value","The final equation is ~(k-2)z=k^2-4~ and earlier pivots are 1. For how many real values of k does the system have no solution?",
  e,start(6,0,0),0,"Test the exceptional value as well as the regular formula.",
  "If ~k\\ne2~ then ~z=k+2~ gives one solution. At 2 the row is ~0=0~ and z is free.",
  "Every k is consistent, so there are zero inconsistent values.");
ask("An extra measured coordinate","For ~x=2,y=-1,x+y+(k+1)z=k^2~, an observation gives ~z=3~. Enter all possible real k in increasing order.",
  e,start(2,-2,0),[-1,4],"Substitute the observation before simplifying.",
  "We get ~1+3(k+1)=k^2~, or ~(k+1)(k-4)=0~.",
  "Both ~-1~ and 4 work. At the exceptional value the line contains the observed point.","ordered");

section("Write a complete case split",undefined,7,[28,29,30],
  "Give all regular values together with the general solution. At each exceptional value state whether there is a contradiction, a line or a plane. Distinguish a request for consistency from a request for uniqueness.",
  ["A second parameter can restore a line","For ~x+z=2,y-z=1,x+y+kz=b~, reduction gives ~kz=b-3~. If ~k\\ne0~, the unique solution is ~(2-t,1+t,t)~ where ~t=(b-3)/k~. At ~k=0,b=3~ the same triple works for every real t. At ~k=0,b\\ne3~ there is no solution."]);
ask("Exit · Restore consistency","For ~x+z=2,y-z=1,x+y+kz=b~ at ~k=0~, find the only b giving a consistent system.",
  a,start(1,0,0),3,"Add the first two equations.",
  "The sum gives ~x+y=3~.",
  "The last equation repeats that condition only if ~b=3~.");
ask("Exit · Select a direction","With ~k=-1~ in ~x+ky=1,kx+y=-1,z=1~, give the direction of the common line with y component 1.",
  c,start(4,-1,1),[1,1,0],"Set ~y=t~ and express x in terms of t.",
  "The solution is ~(1+t,t,1)~ for real t.",
  "The three coefficients of t are ~1,1,0~.","ordered");
ask("Exit · Identify the dimension","At ~k=1~ the equations ~x+y+z=1,x+ky+z=1,x+y+kz=1~ describe which common set?",
  d,start(5,1,0),"A plane","Substitute into all three original equations.",
  "The three rows become identical with the same right side.",
  "The one remaining independent equation gives a plane.",["No points","A line","A plane","A point"]);

export const fp2ParameterSystemsDeck=assemble(advancedLessons.find(l=>l.id==="fp2ParameterSystems")!,groups,cards,{model:a,seed:start(1,1,0)},{
  hook:"How can cancelling one factor discard a whole family of solutions?",
  objective:"Find exceptional parameters, solve the regular case and classify every singular case using equations and planes.",
  success:"I can state all consistent values, justify each exception and write a complete parametrisation.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"For ~x+ky=2,kx+y=2,z=-1~, find the determinant. Solve for regular k. Classify and describe the set of solutions at both exceptional values.",
  examples,notes:[
    ["Pivots","Factor first and list every potential zero before dividing."],
    ["Constants","A parameter on the right can decide consistency when the matrix is singular."],
    ["Geometry","Count free coordinates only after checking for contradictions."],
    ["Cancellation","Substitute excluded values back into the original equations."],
    ["Conclusion","Include consistent singular cases when asked for all consistent values."]
  ]
});
