import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-linear-systems";

const board="s9RowOps",graph="s9CrossLines";
const rows=(a:number,b:number,c:number,d:number,e:number,f:number)=>[a,b,c,d,e,f,1,1,0,0];
section("Choose the operation",reader,20,[1,2,3,4,5,6,7],
  "Label the first equation A and the second B. Add opposite coefficients or subtract equal ones. Apply that operation to every column. Solve the remaining equation, substitute back and test the pair in both originals.",
  ["An elimination trail","A is 2x + 3y = 13 and B is x − 3y = −1. A + B gives 3x = 12, hence x = 4. Then 4 − 3y = −1 gives y = 5/3. Check 8 + 5 = 13 and 4 − 5 = −1."]);
ask("Try a pair","Test (3, −2) in A, 4x + y = 10, and B, x − y = 4. Which equations hold?",graph,[4,1,10,1,-1,4,0,0],"A only",
  "Substitute the negative value with brackets.","In A, 12 + (−2) = 10.","In B, 3 − (−2) = 5. Only A holds.",["A only","B only","Both","Neither"]);
ask("Cancel without scaling","For 2x − 5y = 9 and 3x + 5y = 1, which operation removes y?",board,rows(2,-5,9,3,5,1),"Add",
  "Inspect the two coefficients of y.","Their sum is −5 + 5 = 0.","Add to obtain 5x = 10.",["Add","Subtract"]);
ask("Finish the addition","Solve 2x − 5y = 9 and 3x + 5y = 1. Give x then y.",board,rows(2,-5,9,3,5,1),[2,-1],
  "First reduce the two rows to 5x = 10.","Then x = 2. In the first equation 4 − 5y = 9.","This gives y = −1. Check 3(2) + 5(−1) = 1.","ordered");
ask("Subtract a whole row","Solve 4x + 3y = 14 and 4x − y = 6 in x, y order.",board,rows(4,3,14,4,-1,6),[2,2],
  "Use A − B. Remember that subtracting −y adds y.","The new row gives 4y = 8, hence y = 2.","Then 4x = 8 gives x = 2. Both totals are 14 and 6.","ordered");
ask("Keep a fraction","Solve 3x + 2y = 8 and x − 2y = −2. Give x then y as decimals.",board,rows(3,2,8,1,-2,-2),[1.5,1.75],
  "The y terms have opposite signs.","Adding gives 4x = 6, so x = 1.5. Then 2y = 8 − 4.5 = 3.5.","Hence y = 1.75. Check 1.5 − 3.5 = −2.","ordered");
ask("Audit a subtraction","For A, 3x − 2y = 1, and B, 3x + 4y = 13, a learner writes A − B as 2y = −12. What is the correct coefficient of y?",board,rows(3,-2,1,3,4,13),-6,
  "Expand the subtraction with brackets.","The y column is −2 − (+4).","That gives −6, so −6y = −12 and y = 2.");
ask("Compare the graph","A graph of 3x − 2y = 1 and 3x + 4y = 13 suggests (1.7, 2). What is the exact x-coordinate in simplest form?",graph,[3,-2,1,3,4,13,0,0],"5/3",
  "Obtain the exact y by eliminating x.","Subtracting gives −6y = −12, so y = 2. Then 3x = 5.","Thus x = 5/3. The reading 1.7 is an approximation.","reduced");

type System=[string,string,number[],number[],string,string,string];
function solve(items:System[]){
  for(const [title,both,v,key,hint,first,last] of items)
    ask(title,"Solve "+both+". Give x then y.",board,v,key,hint,first,last,"ordered");
}
section("Eliminate y",reader,17,[8,10,12,14,15],
  "Identify the column to remove before choosing an operation. If you subtract, put brackets around the whole second row. Use a second equation to check your answer.",
  ["Reverse subtraction","Subtracting x + 2y = 8 from 5x + 2y = 20 gives 4x = 12. Reversing gives −4x = −12. Both give x = 3, and then y = 2.5."]);
solve([
  ["A sum and a difference","x + y = 11 and x − y = 5",rows(1,1,11,1,-1,5),[8,3],
    "Add the equations.","The sum gives 2x = 16 and x = 8.","Now y = 11 − 8 = 3. Check 8 − 3 = 5."],
  ["Both y terms positive","3x + y = 2 and x + y = 6",rows(3,1,2,1,1,6),[-2,8],
    "Subtract the second from the first.","Then 2x = −4, so x = −2.","Substitute into x + y = 6 to get y = 8. Check −6 + 8 = 2."],
  ["Negative total","2x + 3y = −13 and 5x − 3y = −1",rows(2,3,-13,5,-3,-1),[-2,-3],
    "Add the rows including the negative totals.","The result is 7x = −14, so x = −2.","Now 3y = −13 + 4 = −9 gives y = −3. Check −10 + 9 = −1."],
  ["Two minus signs","5x − 2y = 16 and 2x − 2y = 4",rows(5,-2,16,2,-2,4),[4,2],
    "Subtract equal negative coefficients.","Then 3x = 12 gives x = 4.","Use 8 − 2y = 4 to get y = 2. Check 20 − 4 = 16."],
  ["Zero is a value","4x + 5y = −15 and x − 5y = 15",rows(4,5,-15,1,-5,15),[0,-3],
    "Look at the totals when adding.","Adding gives 5x = 0. The coefficient is non-zero, so x = 0.","Then 5y = −15 gives y = −3. Check 0 − 5(−3) = 15."],
  ["Different x signs","−2x + 4y = 2 and 3x + 4y = 17",rows(-2,4,2,3,4,17),[3,2],
    "Try B − A to keep a positive x coefficient.","Subtract to get 5x = 15 and x = 3.","Then 4y = 2 + 6 = 8, so y = 2. Check 9 + 8 = 17."],
  ["A half step","5x − 2y = 1 and 3x + 2y = 3",rows(5,-2,1,3,2,3),[0.5,0.75],
    "Keep the exact value when dividing by 8.","Adding gives 8x = 4, hence x = 0.5.","Then 2y = 3 − 1.5 = 1.5 gives y = 0.75. Check 2.5 − 1.5 = 1."],
  ["A zero total","−x − 3y = 0 and 5x + 3y = 24",rows(-1,-3,0,5,3,24),[6,-2],
    "Add the two equations. Keep the minus sign on x.","Then 4x = 24 and x = 6.","Now −6 − 3y = 0 gives y = −2. Check 30 − 6 = 24."]
]);

section("Eliminate x",reader,15,[16,18,21,22,23],
  "If x disappears first, find y first. Still enter the coordinates in the requested order. Decide whether the graph or algebra gives a more reliable exact check.",
  ["Opposite x terms","Adding −2x + y = 8 and 2x + 4y = 7 gives 5y = 15 and y = 3. Then −2x = 5 and x = −2.5. Check −5 + 12 = 7."]);
solve([
  ["Read back in order","x + 3y = 10 and −x + y = 2",rows(1,3,10,-1,1,2),[1,3],
    "Add to remove x.","Then 4y = 12 gives y = 3.","Use −x + 3 = 2 to get x = 1. Check 1 + 9 = 10."],
  ["Subtract full triples","3x + 5y = 9 and 3x + 2y = 0",rows(3,5,9,3,2,0),[-2,3],
    "Subtract B from A.","Then 3y = 9 and y = 3.","Now 3x = −6 gives x = −2. Check −6 + 15 = 9."],
  ["One negative coefficient","4x − 3y = 14 and −4x + y = −10",rows(4,-3,14,-4,1,-10),[2,-2],
    "Add and simplify −3y + y.","The result −2y = 4 gives y = −2.","So 4x + 6 = 14 gives x = 2. Check −8 − 2 = −10."],
  ["Both x terms negative","−2x + 6y = 10 and −2x − y = −4",rows(-2,6,10,-2,-1,-4),[1,2],
    "Subtract even though both x coefficients are negative.","Then 7y = 14, so y = 2.","From −2x − 2 = −4 obtain x = 1. Check −2 + 12 = 10."],
  ["Equal right sides","5x + 2y = −15 and 5x − 3y = −15",rows(5,2,-15,5,-3,-15),[-3,0],
    "Subtract the rows.","Then 5y = 0 gives y = 0.","Both equations reduce to 5x = −15, so x = −3."],
  ["A negative half","2x + y = 5 and −2x + 3y = −7",rows(2,1,5,-2,3,-7),[2.75,-0.5],
    "Add the rows before dividing.","The result 4y = −2 gives y = −0.5.","Then 2x = 5.5 gives x = 2.75. Check −5.5 − 1.5 = −7."],
  ["Large cancellation","7x − 6y = −40 and −7x − 4y = 20",rows(7,-6,-40,-7,-4,20),[-4,2],
    "Both y terms contribute negatively to the sum.","Then −10y = −20 and y = 2.","Use 7x − 12 = −40 to obtain x = −4. Check 28 − 8 = 20."],
  ["Check a half","4x − 2y = 1 and 4x + 6y = 13",rows(4,-2,1,4,6,13),[1,1.5],
    "Use the second row minus the first.","Then 8y = 12 gives y = 1.5.","Now 4x = 1 + 3 = 4 gives x = 1. Check 4 + 9 = 13."]
]);
section("Exit check",reader,8,[24,25,26],"Choose a valid operation, complete the calculation and critique a claim.");
ask("Exit · Choose","Which operation eliminates x from −3x + y = 4 and −3x + 2y = 7?",board,rows(-3,1,4,-3,2,7),"Subtract",
  "Look at the signs of the equal coefficients.","Adding gives −6x, but subtraction gives zero.","Subtract the first from the second to obtain y = 3.",["Add","Subtract"]);
ask("Exit · Solve","Solve 2x + 5y = 7 and 3x − 5y = −2. Enter x then y.",board,rows(2,5,7,3,-5,-2),[1,1],
  "Add the rows.","The result is 5x = 5, so x = 1.","Then 5y = 7 − 2 = 5 and y = 1. Check 3 − 5 = −2.","ordered");
ask("Exit · Critique","Subtracting x + 2y = 6 from x + 2y = 5 gives 0 = −1. What does that mean?",board,rows(1,2,5,1,2,6),"No solution",
  "Compare the two totals for the same expression.","A constant contradiction holds for no pair.","The lines are parallel and distinct, so there is no solution.",["No solution","Only (0, 0)","Every pair"]);
export const rowOps9Deck=assemble(lowerLessons[236],groups,cards,{model:board,seed:rows(2,-5,9,3,5,1)},{
  hook:"Can a careful choice of addition make a whole column disappear?",
  objective:"Eliminate one variable by adding or subtracting complete equations and verify the solution.",
  success:"I can choose an operation, handle negative coefficients and test a proposed pair against both conditions.",
  codes:"9Ae.06 · TWM.07",
  homework:"Design two systems with solution (−2, 5), one suited to addition and one to subtraction. Exchange with a partner and check their first elimination step and final answers.",
  examples,notes:[
    ["Align","Keep x, y and totals in matching columns."],
    ["Add","Opposite coefficients sum to zero."],
    ["Subtract","Equal coefficients have zero difference."],
    ["Recover","Use an original equation to find the missing value."],
    ["Check","Test both original equations with the full pair."]
  ]
});
