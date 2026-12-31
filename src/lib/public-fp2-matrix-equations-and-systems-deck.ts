import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MatrixSystemsModel} from "./public-fp2-matrix-equations-and-systems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MatrixSystemsModel>();
const a="fp2MatrixSystemsOrder",b="fp2MatrixSystemsCheck",c="fp2MatrixSystemsReduce",d="fp2MatrixSystemsUndo",e="fp2MatrixSystemsPrice";
const start=(...v:number[])=>[...v,0];

section("Set a variable order",undefined,10,[1,2,4],
  "In ~A\\mathbf{x}=\\mathbf b~, take ~\\mathbf{x}=(x,y,z)^T~. Each row of A names the coefficients of one equation, in that order. Each column belongs to one variable. A missing variable has coefficient zero.",
  ["From equations to one product","Take ~x+y+z=4~, ~2x+3y+z=4~ and ~x+3z=11~. Then ~A=\\begin{pmatrix}1&1&1\\\\2&3&1\\\\1&0&3\\end{pmatrix}~ and ~\\mathbf b=(4,4,11)^T~. If the input becomes ~(z,x,y)^T~, the last row must become ~(3,1,0)~ so it still represents the same equation."]);
ask("Supply the missing entry","With column order ~x,y,z~, give the three entries for the equation ~5z-2x=7~.",
  a,start(3,0),[-2,0,5],"Locate each coefficient by variable, regardless of the order on the page.",
  "The equation reads ~-2x+0y+5z=7~.",
  "The coefficient row is ~(-2,0,5)~. The 7 belongs to the right side.","ordered");
ask("Move terms before recording","Write ~4y+1=2x-z~ with all variable terms on the left and a positive coefficient of x. Enter the row in order ~x,y,z~.",
  a,start(2,0),[2,-4,-1],"Put ~2x-z~ on the left first.",
  "From ~2x-z=4y+1~ subtract ~4y~.",
  "The equation ~2x-4y-z=1~ gives ~(2,-4,-1)~.","ordered");
ask("Read a changed input","In a product with input ~(z,x,y)^T~, which equation corresponds to row ~(3,1,0)~ and target 11?",
  a,start(3,1),"~x+3z=11~","Read the symbols from the column being multiplied.",
  "Pair the entries to get ~3z+1x+0y~.",
  "The result is ~x+3z=11~.",["~3x+y=11~","~x+3z=11~","~3z+y=11~"]);
ask("Keep a column together","For ~x+2y-z=4~, ~3x+z=5~ and ~z-4y=0~, give the column of coefficients of y from top to bottom.",
  a,start(1,1),[2,0,-4],"Check for an absent y in the middle equation.",
  "The three contributions are ~2y,0y,-4y~.",
  "Taking their coefficients gives ~(2,0,-4)^T~.","ordered");
ask("Reorder all three variables","In the order ~x,y,z~ one row is ~(-1,4,2)~. Give its replacement when the input becomes ~(z,x,y)^T~.",
  a,start(2,1),[2,-1,4],"Move each coefficient with its variable.",
  "The expression is ~-x+4y+2z~.",
  "In the new order it is ~2z-x+4y~, giving ~(2,-1,4)~.","ordered");

section("Test a proposed solution",undefined,10,[6,7,9,10],
  "A matrix equation holds when every component agrees. Form the residual ~A\\mathbf{x}-\\mathbf b~ by subtracting the target from the actual product. A zero residual certifies a solution. A single non-zero coordinate identifies an equation to revisit.",
  ["Why a single row can mislead","For the opening system test ~(2,1,3)^T~. The product is ~(6,10,11)^T~, so the residual is ~(2,6,0)^T~. Row three cannot detect a wrong y. Changing y to ~-1~ changes the product by ~-2(1,3,0)^T~, giving exactly ~(4,4,11)^T~."]);
ask("One passing test","For ~x+y+z=4~, ~2x+3y+z=4~, ~x+3z=11~, which single row is satisfied by ~(2,1,3)~? Give the row number.",
  b,start(3,0),3,"Compare the totals with 4, 4 and 11.",
  "The first two totals are 6 and 10, so neither equation holds.",
  "The last gives ~2+9=11~, so only row 3 holds.");
ask("Record the discrepancy","A candidate gives ~A\\mathbf{x}=(7,-2,6)^T~ with target ~(5,-1,6)^T~. Enter the three components of ~A\\mathbf{x}-\\mathbf b~.",
  b,start(2,0),[2,-1,0],"Subtract the target in each row.",
  "Compute ~7-5~, ~-2-(-1)~ and ~6-6~.",
  "The residual is ~(2,-1,0)^T~.","ordered");
ask("Locate the wrong variable","The columns of A are ~(1,2,1)^T,(1,3,0)^T,(1,1,3)^T~. A candidate has residual ~(2,6,0)^T~ because one coordinate is too large by 2. Which coordinate?",
  b,start(1,1),"y","Divide the residual by 2.",
  "The resulting column is ~(1,3,0)^T~.",
  "It is the second column, so y is too large.",["x","y","z"]);
ask("Recover a lost coefficient","The row ~(2,p,-1)~ times ~(3,-2,4)^T~ gives 8. Find p.",
  b,start(2,1),-3,"Write the scalar product before rearranging.",
  "We have ~6-2p-4=8~.",
  "Thus ~-2p=6~ and ~p=-3~.");
ask("Two entries can agree","Let ~A=\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix}~. For candidate ~(1,-2,4)^T~ and target ~(-1,2,7)^T~, give the residual in row three.",
  b,start(3,1),-2,"Use the third row only after checking the order.",
  "The last product is ~1+4=5~.",
  "Subtracting 7 gives ~-2~. The candidate fails despite the first two matches.");

section("Eliminate one variable at a time",undefined,11,[11,12,14,15],
  "Replacing one row by that row plus a multiple of a different row is reversible. Apply the same operation to the constants. Aim for a triangular system. A non-zero last pivot lets you start solving from the bottom.",
  ["Keep both sides in step","From ~x+y+z=4~, ~2x+3y+z=4~, ~x+3z=11~, subtract twice the first equation from the second to get ~y-z=-4~. Subtract the first from the third to obtain ~-y+2z=7~. Adding the two new equations gives ~z=3~. Then ~y=-1~ and ~x=2~. Substitution gives totals 4, 4 and 11."]);
ask("Eliminate x in the second row","Take ~R_1:x-y+2z=5~ and ~R_2:3x+y-z=2~. After ~R_2\\gets R_2-3R_1~, enter the y coefficient, z coefficient and constant in order.",
  c,start(0,0),[4,-7,-13],"Subtract three times the whole equation.",
  "The x terms cancel. The remaining coefficients are ~1+3=4~ and ~-1-6=-7~.",
  "The constant is ~2-15=-13~, giving ~4y-7z=-13~.","ordered");
ask("Choose a multiplier","Suppose ~R_2~ begins with ~3y~ and ~R_3~ begins with ~-12y~, both with x eliminated. In ~R_3\\gets R_3+kR_2~ find k to remove y.",
  c,start(1,0),4,"Set the new leading coefficient to zero.",
  "The coefficient becomes ~-12+3k~.",
  "Setting this to zero gives ~k=4~.");
ask("Detect a frozen constant","To combine ~y-z=-4~ and ~-y+2z=7~, a learner adds the left sides and keeps 7. What should the new constant be?",
  c,start(2,1),3,"Add the two right sides as well.",
  "The left sides reduce to z.",
  "The right sides give ~-4+7=3~, so ~z=3~.");
ask("Substitute upwards","Solve ~x-2y+z=8~, ~2y+z=2~, ~3z=12~. Give x, y and z in order.",
  c,start(3,0),[2,-1,4],"Start at the last non-zero pivot.",
  "From ~3z=12~ we get ~z=4~. Then ~2y=-2~, giving ~y=-1~.",
  "The first equation becomes ~x+2+4=8~, so ~x=2~.","ordered");
ask("A complete elimination","Solve ~x+y+z=6~, ~2x+3y+z=11~, ~x+y+3z=12~. Enter x, y and z.",
  c,start(2,0),[1,2,3],"Subtract the first equation from the third and twice the first from the second.",
  "The two differences give ~2z=6~ and ~y-z=-1~, hence ~z=3,y=2~.",
  "Then ~x=1~. Substitution gives ~6,11,12~ as required.","ordered");

section("Use an inverse on the correct side",undefined,10,[16,17,19],
  "For a square matrix with ~\\det A\\ne0~, multiply ~A\\mathbf{x}=\\mathbf b~ on the left by ~A^{-1}~. Since ~A^{-1}A=I~, the unique solution is ~A^{-1}\\mathbf b~. If only the right side changes you can reuse the same inverse.",
  ["Recover one component at a time","The opening matrix has determinant 1. Its inverse has rows ~(9,-3,-2),(-5,2,1),(-3,1,1)~. Multiply by ~(4,4,11)^T~. The three dot products give ~36-12-22=2~, ~-20+8+11=-1~ and ~-12+4+11=3~. Multiplying back reproduces the given totals."]);
ask("Choose the correct order","If ~A\\mathbf{x}=\\mathbf b~ with A invertible of order 3 and column vectors of length 3, which product gives the solution?",
  d,start(1,0),"~A^{-1}\\mathbf b~","Put the inverse next to A.",
  "Premultiplication gives ~A^{-1}A\\mathbf{x}=A^{-1}\\mathbf b~.",
  "The identity leaves ~\\mathbf{x}=A^{-1}\\mathbf b~. The product in the reverse order has incompatible dimensions.",["~\\mathbf b A^{-1}~","~A^{-1}\\mathbf b~","~A^T\\mathbf b~ always"]);
ask("Read one inverse row","Row two of ~A^{-1}~ is ~(-5,2,1)~. For ~\\mathbf b=(3,5,9)^T~, find y.",
  d,start(2,0),4,"Only row two is needed.",
  "Its dot product with the target is ~-5(3)+2(5)+9~.",
  "This equals ~-15+10+9=4~.");
ask("Test an inverse column","For ~A=\\begin{pmatrix}1&1&1\\\\2&3&1\\\\1&0&3\\end{pmatrix}~, multiply A by ~(-3,2,1)^T~. Enter the result in order.",
  d,start(3,1),[0,1,0],"This is a proposed second column of the inverse.",
  "The entries are ~-3+2+1~, ~-6+6+1~ and ~-3+3~.",
  "The result is the second column of the identity, ~(0,1,0)^T~.","ordered");
ask("Reuse the inverse","A system has solution ~(2,-1,3)^T~. The second target increases by 2 and the other targets stay fixed. Column two of the inverse is ~(-3,2,1)^T~. Give the new solution.",
  d,start(1,0),[-4,3,5],"The change in the solution is the inverse times the change in the target.",
  "Twice column two gives ~(-6,4,2)^T~.",
  "Adding to the old solution gives ~(-4,3,5)^T~.","ordered");
ask("Decide what is guaranteed","A real three-by-three matrix has determinant ~-6~. How many solutions does its matrix equation have for any fixed real target column of length three?",
  d,start(3,1),1,"Only a zero determinant prevents inversion.",
  "The determinant is negative but non-zero, so an inverse exists.",
  "For each target the inverse gives exactly one solution.");

section("Model three paired totals",undefined,12,[21,22,24,26],
  "Let x, y and z be three unit prices. If the known pairs cost ~x+y=p~, ~y+z=q~ and ~x+z=r~, each item appears twice in the combined total. The resulting system can be solved directly or with an inverse.",
  ["One change affects all three","With pair prices 11, 14 and 13 the sum of the unit prices is ~38/2=19~. Subtract the pair opposite each item to get ~x=5,y=6,z=8~. Raising just the first pair price to 13 makes the total 20 and the new prices ~6,7,7~."]);
ask("Identify the rows","If the input order is pens, folders, rulers, which row models the price of one folder and one ruler?",
  e,start(0,0),"~(0,1,1)~","Record a zero for the absent item.",
  "There are no pens and one of each other item.",
  "The coefficient row is ~(0,1,1)~.",["~(0,1,1)~","~(1,0,1)~","~(1,1,0)~"]);
ask("Recover a total","Three paired items have prices ~x+y=17~, ~y+z=15~, ~x+z=12~. What is ~x+y+z~?",
  e,start(2,0),22,"Add the three equations.",
  "Every unknown occurs twice, so ~2(x+y+z)=44~.",
  "The total is 22.");
ask("Determine three prices","If ~x+y=17~, ~y+z=15~, ~x+z=12~, give x, y and z in order.",
  e,start(3,1),[7,10,5],"Subtract the opposite pair from the total of 22.",
  "The first two prices are ~22-15=7~ and ~22-12=10~.",
  "The third is ~22-17=5~. The three pair sums check.","ordered");
ask("A fractional adjustment","Increase only the first total in ~x+y=11~, ~y+z=14~, ~x+z=13~ by one. Give the changes in x, y and z as fractions.",
  e,start(1,0),["1/2","1/2","-1/2"],"The total of all three items rises by half a unit.",
  "From the unchanged pairs both x and y rise by ~1/2~.",
  "To keep the other sums fixed, z falls by ~1/2~.","ordered");
ask("Test a pricing claim","A shop claims ~x+y=8~, ~y+z=5~ and ~x+z=17~ with all prices positive. What value of y does the system force?",
  e,start(4,1),-2,"Calculate the sum of all three prices first.",
  "The combined unit price is ~(8+5+17)/2=15~.",
  "Subtract ~x+z=17~ to get ~y=-2~. The system is solvable but the positive-price claim is false.");
ask("Predict a limiting price","In ~x+y=11+t~, ~y+z=14~, ~x+z=13~, find t when z first reaches zero as t increases from zero.",
  e,start(6,0),16,"Express z as half of the two pairs containing z minus the other pair.",
  "We have ~2z=14+13-(11+t)=16-t~.",
  "This starts positive and decreases to zero at ~t=16~.");
ask("Reconstruct an inverse row","For ~p=x+y,q=y+z,r=x+z~, write ~x=ap+bq+cr~. Find a, b and c.",
  e,start(5,1),["1/2","-1/2","1/2"],"Add the equations containing x and subtract the other.",
  "The combination ~p-q+r~ cancels y and z and equals ~2x~.",
  "Divide by two to obtain the coefficients ~1/2,-1/2,1/2~.","ordered");

section("Certify the result",undefined,7,[28,29,30],
  "Read the rows back into equations, inspect every right-side operation and substitute the result into the original system. An invertible matrix rules out any second solution. Check the interpretation separately if the unknowns represent real quantities.",
  ["A quick independent check","For ~x-z=2~, ~y+z=5~, ~2z=6~, back substitution gives ~z=3,y=2,x=5~. The original rows give ~5-3=2~, ~2+3=5~ and ~2(3)=6~. The triangular matrix has determinant ~1\\cdot1\\cdot2=2~, confirming uniqueness."]);
ask("Exit · Recover a row","The input is ~(y,z,x)^T~. Enter the row for ~4x-3y=9~.",
  a,start(2,1),[-3,0,4],"Respect the new input order.",
  "The coefficients for y, z and x are ~-3,0,4~ respectively.",
  "This row times the given column evaluates to ~4x-3y~.","ordered");
ask("Exit · Solve in order","Solve ~x+y-z=2~, ~2y+z=7~, ~z=3~. Give x, y and z.",
  c,start(3,0),[3,2,3],"Start with z and move upwards.",
  "With ~z=3~, the second equation gives ~2y=4~, hence ~y=2~.",
  "Then ~x+2-3=2~ gives ~x=3~. The three targets are recovered.","ordered");
ask("Exit · Check before accepting","A proposed solution ~(3,-1,2)^T~ must satisfy ~2x+y+3z=10~. Give the actual left side minus the required total.",
  b,start(3,1),1,"Evaluate the row before subtracting.",
  "The left side is ~6-1+6=11~.",
  "The residual is ~11-10=1~, so the candidate fails.");

export const fp2MatrixSystemsDeck=assemble(advancedLessons.find(l=>l.id==="fp2MatrixSystems")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Can a candidate satisfy two equations perfectly and still miss the solution?",
  objective:"Translate equations into matrix form, solve a nonsingular three-variable system and verify all three rows.",
  success:"I can keep the columns aligned, update both sides during elimination and explain why the solution is unique.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Solve ~x+y+z=3~, ~x+2y+z=4~, ~x+y+3z=7~. Find the determinant of the coefficient matrix. If only the last total rises by 1, find the change in each variable.",
  examples,notes:[
    ["Order","Use the same variable order in every row. Record an absent term with zero."],
    ["Product","Each output is a row times the input column."],
    ["Elimination","Apply each reversible operation to the constants as well as the coefficients."],
    ["Inverse","For non-zero determinant the solution is ~A^{-1}\\mathbf b~."],
    ["Check","Test every original equation. Then interpret any restrictions on the variables."]
  ]
});
