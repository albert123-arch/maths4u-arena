import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {denominators,equation,rows,term,type SimultaneousModel} from "./public-simultaneous-tools";
import {value} from "./public-fractions-tools";
import {highestFactor} from "./public-equivalent-tools";

const {groups,cards,examples,section,ask}=lessonCards<SimultaneousModel>();
const main="equations-linear-simultaneous",context="equations-model",grid="coordinate-drawing-lines";
const system=(i:number)=>rows(i).map(r=>"~"+equation(r)+"~").join(" and ");
const chart=(i:number,x=0,y=0)=>[i,2*x,2*y,0,0];
const trial=(i:number,x:number,y:number,d=1)=>[i,x,y,d,0];
const tokens="A game awards triangles worth 2 points and squares worth 5 points. There are 12 tokens worth 39 points. Let x count triangles and y count squares. ";
section("Two facts, two unknowns",context,4,[1,4],"Represent two totals and check that a proposed count is possible.",
  ["Exchange one token","Nine tokens are worth 30 points. Nine twos give 18. Each swap from a two to a five adds 3. The missing 12 points require four swaps. Five twos and four fives meet both totals."]);
ask("Count the shapes",tokens+"Which equation counts the tokens?",
  "slCount",[12,12,0],"x + y = 12","Ignore point values for the moment.","Each shape contributes exactly one token.","Add the two counts to obtain x + y = 12.",["2x + 5y = 12","x + y = 12","x + y = 39"]);
ask("Count the points",tokens+"Which equation counts the total score?",
  "slCount",[12,9,1],"2x + 5y = 39","Attach a value to each count.","The x triangles earn 2x points and the y squares earn 5y.","Their sum is 39, so 2x + 5y = 39.",["5x + 2y = 39","2x + 5y = 12","2x + 5y = 39"]);
ask("A swap without a new token",tokens+"By how much does the score rise when one triangle is exchanged for a square?",
  "slCount",[12,12,1],3,"The total count stays constant.","A swap removes 2 points and adds 5.","The net increase is 5 − 2 = 3 points.");
ask("Rebuild the score",tokens+"Find x and then y. Try the swaps in the model.",
  "slCount",[12,12,0],[7,5],"Start with twelve triangles.","The score starts at 24. A further 15 points require 15 ÷ 3 = 5 swaps.","Seven triangles and five squares give 7 + 5 = 12 and 14 + 25 = 39.","ordered");
ask("Translate a restriction",tokens+"Ignore the score for this question. The organiser now requires at least four squares. Which restriction on x follows from the total count?",
  "slCount",[12,8,1],"x ≤ 8","Reserve four places first.","Since y ≥ 4 and x = 12 − y, x cannot exceed 8.","Exactly eight triangles is allowed when y = 4.",["x ≥ 8","x < 8","x ≤ 8","x ≤ 4"]);
ask("Possible totals","A player has ten tokens worth 2 or 5 points each. Select all possible scores.",
  "slCount",[10,10,1],"20|32|47","Start at 20 and add 3 for each swap.","The score is 20 + 3y for a whole number y between 0 and 10.","The choices 20, 32 and 47 use 0, 4 and 9 squares. Neither 31 nor 51 works.",["20","31","32","47","51"]);
ask("A different prize","A prize board has 15 tokens worth 2 or 5 points each. The score is 57. Give the number of twos followed by the number of fives.",
  "slCount",[15,10,0],[6,9],"All twos would give 30.","The extra 27 points require nine exchanges.","Six twos and nine fives give 12 + 45 = 57 points.","ordered");
ask("A fractional count?","An organiser records 11 tokens worth 2 or 5 points each, scoring 42. What should you conclude?",
  "slCount",[11,4,1],"The record is impossible","Compare 42 with eleven twos.","The increase from 22 to 42 is 20. Each swap adds exactly 3.","The number of swaps would be 20/3. A fraction of a token cannot be counted.",["Use 6 squares","Use 7 squares","The record is impossible"]);

section("Check both rows",main,3,[13],"Substitute the same ordered pair in both equations.",
  ["One row is insufficient","For x + y = 6 and 2x − y = 3, (4, 2) gives 6 and 6. The first condition holds and the second fails. The pair (3, 3) gives 6 and 3, as required."]);
function probe(title:string,i:number,x:number,y:number,d=1){
  const [a,b]=rows(i),p=value(x,d),q=value(y,d);
  const score=(r:number[])=>r[0]*x+r[1]*y;
  const options=["Neither row","Row I only","Row II only","Both rows"];
  const result=options[Number(score(a)===a[2]*d)+2*Number(score(b)===b[2]*d)];
  ask(title,"Rows I and II are "+system(i)+", respectively. Which hold at ("+p+", "+q+")?",
    "slTest",trial(i,x,y,d),result,"Use x = "+p+" and y = "+q+" in both rows.",
    "Row I gives "+value(score(a),d)+" against "+a[2]+". Row II gives "+value(score(b),d)+" against "+b[2]+".",
    "The comparison gives “"+result+"”. A simultaneous solution must satisfy both.",options);
}
probe("One sum",1,2,3);
probe("Check a difference",1,4,3);
probe("Reverse the order",2,3,2);
probe("Negative first coordinate",3,-1,3);
probe("A pair of halves",4,5,1,2);
probe("A nearby decimal",5,17,7,10);
probe("Exact thirds",5,5,2,3);

section("Draw on shared axes",grid,4,[16],"Build three points for a line and use one scale for both equations.",
  ["Make a table","For 2x + y = 5 write y = 5 − 2x. At x = 0, 1, 2 the y-values are 5, 3, 1. Plot (0, 5), (1, 3) and (2, 1) on the same grid as the second line."]);
function table(title:string,i:number,j:number,xs:number[]){
  const [a,b,c]=rows(i)[j],ys=xs.map(x=>(c-a*x)/b);
  ask(title,"For "+system(i)+", focus on "+(j?"the second":"the first")+" equation. Give the y-values for x = "+xs.join(", ")+" in order. Plot the three pairs.",
    "slGraph",chart(i),ys.join(","),"Move the x term before dividing by the coefficient of y.",
    "Use ~y="+term(-a/b,"x")+(c/b>0?"+":"")+c/b+"~. The first input gives "+ys[0]+".",
    "The three points are "+xs.map((x,k)=>"("+x+", "+ys[k]+")").join(", ")+". Check that one straight line contains all three.","ordered");
}
table("A falling line",1,0,[0,2,5]);
table("A rising partner",1,1,[0,2,5]);
table("Cross below zero",2,0,[-1,0,2]);
table("Complete a second table",2,1,[1,3,5]);
table("A steep decrease",3,0,[-2,0,2]);
table("Rearrange a negative y term",3,1,[-4,-2,0]);
ask("Vertical or horizontal?","For "+system(6)+", select all points on the first line.",
  "slGraph",chart(6),"(−2, −4)|(−2, 0)|(−2, 3)","Only one coordinate is fixed.","The first line is vertical. Every point on it has x = −2.","The other coordinate may be −4, 0 or 3. The point (3, −2) reverses the condition.",["(−2, −4)","(−2, 0)","(3, −2)","(−2, 3)"]);
ask("A horizontal trace","For "+system(7)+", which description matches the first row?",
  "slGraph",chart(7),"A horizontal line through (0, 2)","Decide which coordinate can vary.","All points have y = 2, while x is unrestricted.","Plot two points such as (0, 2) and (3, 2). Their joining line is horizontal.",["A vertical line through (2, 0)","A horizontal line through (0, 2)","A line through the origin"]);

section("Read the intersection",grid,4,[27,28],"Distinguish an estimate on a graph from an exact ordered pair.",
  ["Two lines agree","The lines y = 3x − 1 and y = 5 − x meet when 3x − 1 = 5 − x. This gives x = 1.5 and y = 3.5. Use the grid to confirm the point lies on both lines."]);
function meet(title:string,i:number,p:string,q:string,work:string){
  const [a,b]=rows(i);
  ask(title,"Draw "+system(i)+" together. Estimate the intersection, then give exact x followed by y.",
    "slGraph",chart(i),p+","+q,"Read across and up to the same point. Confirm by calculation.",work,
    "The point ("+p+", "+q+") makes the left sides "+a[2]+" and "+b[2]+" respectively. It lies on both lines.","ordered");
}
meet("First crossing",1,"3","2","Adding the rows gives 2x = 6. Hence x = 3 and y = 5 − 3 = 2.");
meet("Different gradients",2,"2","3","The first line gives y = 2x − 1. The second gives 3x − 1 = 5. Hence x = 2 and y = 3.");
meet("Left of the axis",3,"-1","3","Add the rows to get 3x = −3. Then x = −1 and y = 1 − 2(−1) = 3.");
meet("Between grid lines",4,"5/2","1/2","Adding gives 2x = 5, so x = 5/2. Subtract from 3 to obtain y = 1/2.");
meet("A crossing off the half ticks",5,"5/3","2/3","Add to get 3x = 5 and use y = x − 1. The exact point cannot be reached in half steps.");
meet("Use a vertical line",6,"-2","1","The first line fixes x = −2. The second gives 2 + y = 3.");
meet("Use a horizontal line",7,"-3","2","The first line fixes y = 2. Substituting gives 2x + 2 = −4 and x = −3.");
meet("Below the axis",10,"1","-1","Subtract row II from row I to get 4x = 4. Then y = −x.");

section("How many solutions?",grid,2,[32,34],"Compare two complete equations before committing to one point.",
  ["Compare all three entries","Twice x + 3y = 7 gives 2x + 6y = 14. A second row with right side 14 describes the same line. A second row with right side 15 describes a parallel line instead."]);
const kinds=["No solution","Exactly one solution","Infinitely many solutions"];
ask("A constant gap","How many solutions are there to "+system(8)+"?",
  "slGraph",chart(8),kinds[0],"Double every term of the first row.","The first row becomes 2x + 4y = 8. The second requires the same expression to equal 4.","This is impossible. The lines are distinct and parallel.",kinds);
ask("Spot a contradiction","For "+system(8)+", double row I and subtract row II. Which statement remains?",
  "slScale",[8,2,1,1,0],"0 = 4","Subtract the right sides too.","The left sides cancel. The right side is 8 − 4 = 4.","The false statement 0 = 4 confirms there is no intersection.",["0 = 0","0 = 4","x = 4"]);
ask("The hidden second line","How many solutions are there to "+system(9)+"?",
  "slGraph",chart(9),kinds[2],"Compare the right sides as well as the x and y coefficients.","Doubling row I reproduces row II exactly.","Each point on the first line satisfies both rows, giving infinitely many solutions.",kinds);
ask("An identity","For "+system(9)+", multiplying I by 2 and subtracting II gives 0 = 0. What is still required?",
  "slScale",[9,2,1,1,0],"Keep the first equation as a condition","The second equation repeats the first.","The identity adds no restriction. It does not remove the original line.","All points must still satisfy x + 2y = 4.",["Take x = y = 0","Allow any point in the plane","Keep the first equation as a condition"]);
ask("Choose valid points","Select every simultaneous solution of "+system(9)+".",
  "slTest",trial(9,0,2),"(0, 2)|(4, 0)|(−2, 3)","Use x + 2y = 4 and recognise its double.","The first three left sides are 4, 4 and 4. For (2, 0) the value is 2.","Only the first three lie on the shared line.",["(0, 2)","(4, 0)","(−2, 3)","(2, 0)"]);
ask("Does rounding prove it?","For "+system(5)+", a learner reads (1.7, 0.7). Which judgement is correct?",
  "slTest",trial(5,17,7,10),"A useful estimate, but not exact","Check without rounding the two results.","2(1.7) + 0.7 = 4.1 while 1.7 − 0.7 = 1.","The second row holds exactly. The first misses by 0.1, so the reading is only approximate.",["Exact because the difference is 1","A useful estimate, but not exact","The two lines are parallel"]);

section("Substitute a whole expression",main,3,[41],"Rearrange one equation and carry the entire expression into the other.",
  ["Keep the bracket","For y = 2x − 3 and x − 4y = 5, replace y by (2x − 3). Then x − 8x + 12 = 5, giving x = 1 and y = −1."]);
ask("Isolate y","For "+system(11)+", which expression for y follows from row I?",
  "slSub",[11,0,0],"x + 2","Undo the negative x term.","Add x to each side of −x + y = 2.","This gives y = x + 2.",["2 − x","x + 2","x − 2"]);
ask("Where does y go?","For "+system(11)+", choose the equation obtained by replacing y in row II.",
  "slSub",[11,1,0],"3x + (x + 2) = 10","Write a new expression for y from row I.","The replacement is y = x + 2.","Keep 3x unchanged and insert x + 2 in place of y.",["3(x + 2) + y = 10","3x + (2 − x) = 10","3x + (x + 2) = 10"]);
ask("Finish the substitution","Solve "+system(11)+" by substitution. Give x then y.",
  "slSub",[11,1,1],[2,4],"Use y = x + 2.","3x + x + 2 = 10 gives 4x = 8 and x = 2.","Then y = 4. Check −2 + 4 = 2 and 6 + 4 = 10.","ordered");
ask("A multiplier outside","For "+system(12)+", which line follows by substitution from I into II?",
  "slSub",[12,0,0],"x + 2(2x + 3) = 1","The 2 multiplies the whole value of y.","The first row gives y = 2x + 3.","Substitute into x + 2y = 1 to obtain x + 2(2x + 3) = 1.",["x + 2(2x + 3) = 1","x + 4x + 3 = 1","x + 2(3 − 2x) = 1"]);
ask("Collect after doubling","For "+system(12)+", replace y in II using I. Give the coefficient of x and then the constant on the left after collection, leaving 1 on the right.",
  "slSub",[12,1,0],[5,6],"Expand 2(2x + 3).","The left side becomes x + 4x + 6.","Collect to give 5x + 6. The requested entries are 5 and 6.","ordered");
ask("Negative input","Solve "+system(12)+" by substitution. Give x then y.",
  "slSub",[12,0,1],[-1,1],"Solve 5x + 6 = 1.","Subtract 6 to get 5x = −5. Hence x = −1.","Then y = 2(−1) + 3 = 1. The second row gives −1 + 2 = 1.","ordered");
ask("Remove a negative bracket","For "+system(13)+", substitute y from I into II. Which expansion is correct?",
  "slSub",[13,0,0],"2x − 21 + 3x = 4","Use y = 7 − x.","The second row becomes 2x − 3(7 − x) = 4.","The product of −3 and −x is positive, giving 2x − 21 + 3x = 4.",["2x − 21 − 3x = 4","2x − 21 + 3x = 4","2x + 21 − x = 4"]);
ask("Check the sign","Solve "+system(13)+" exactly. Give x then y.",
  "slSub",[13,3,1],[5,2],"Combine 2x and 3x.","5x − 21 = 4 gives 5x = 25 and x = 5.","Then y = 7 − 5 = 2. Both 5 + 2 = 7 and 10 − 6 = 4 hold.","ordered");

section("Solve by substitution",main,4,[52],"Use a convenient subject and check signed and fractional solutions.",
  ["A fractional result","For y = 2 − x and 3x − y = 4, substitute to get 4x − 2 = 4. So x = 3/2 and y = 1/2. Both entries are exact."]);
function substitution(title:string,i:number,subject:string,work:string,answer:string,check:string){
  ask(title,"Use substitution to solve "+system(i)+". Give exact x then y.",
    "slSub",[i,0,0],answer,"Row I gives "+subject+".",work,check,"ordered");
}
substitution("Two negative terms",14,"y = −2 − 3x","2x − 2 − 3x = 1 gives −x = 3, so x = −3.","-3,7","Then y = −2 + 9 = 7. Check −9 + 7 = −2 and −6 + 7 = 1.");
substitution("Multiply the bracket by −2",15,"y = 5 − 2x","3x − 2(5 − 2x) = 4 gives 7x = 14 and x = 2.","2,1","Then y = 5 − 4 = 1. Check 4 + 1 = 5 and 6 − 2 = 4.");
substitution("A larger coefficient",16,"y = 4x − 1","3x + 2(4x − 1) = 20 gives 11x = 22 and x = 2.","2,7","Then y = 8 − 1 = 7. Check −8 + 7 = −1 and 6 + 14 = 20.");
substitution("Share a fixed sum",17,"y = 6 − x","5x + 2(6 − x) = 15 gives 3x = 3 and x = 1.","1,5","Then y = 5. Check 1 + 5 = 6 and 5 + 10 = 15.");
substitution("Zero is allowed",18,"y = −4 − 2x","x − 3(−4 − 2x) = 12 gives 7x + 12 = 12, so x = 0.","0,-4","Then y = −4. Check 0 − 4 = −4 and 0 − 3(−4) = 12.");
substitution("Half a step left",19,"y = 3x + 2","5x + 3x + 2 = −2 gives 8x = −4 and x = −1/2.","-1/2,1/2","Then y = −3/2 + 2 = 1/2. Check 3/2 + 1/2 = 2 and −5/2 + 1/2 = −2.");
substitution("A half and a mixed number",20,"y = 4 − x","3x − (4 − x) = −6 gives 4x = −2 and x = −1/2.","-1/2,9/2","Then y = 4 + 1/2 = 9/2. Check −1/2 + 9/2 = 4 and −3/2 − 9/2 = −6.");
ask("Substitute for x instead","For "+system(21)+", write 3x = 11 − y and use that whole expression in row II. Give x then y.",
  "slTest",trial(21,9,9,3),"8/3,3","Replace 3x directly without dividing.","11 − y − 2y = 2 gives −3y = −9 and y = 3.","Now 3x = 8, so x = 8/3. Substitution gives 8 + 3 = 11 and 8 − 6 = 2.","ordered");

section("Cancel a variable",main,3,[56],"Choose addition or subtraction by looking at the signs of equal coefficients.",
  ["Subtract both sides","For 3x + 4y = 14 and 3x + y = 8, subtract row II from row I. The result is 3y = 6, so y = 2. The second row gives x = 2."]);
ask("Equal or opposite?","For "+system(22)+", which operation eliminates y without scaling?",
  "slScale",[22,1,1,1,0],"Add the rows","Look for opposite coefficients.","The coefficients of y are 2 and −2.","Adding gives 5x = 10. Subtraction would leave 4y.",["Subtract row II from I","Add the rows","Double both rows"]);

const ratio=(n:number,d:number)=>value(Math.sign(d)*n,Math.abs(d));
const tex=(n:number,d:number)=>ratio(n,d).replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
function eliminate(title:string,i:number,remove:"x"|"y",answer:string,focus:string){
  const [one,two]=rows(i),j=remove==="x"?0:1,k=1-j,keep=remove==="x"?"y":"x";
  const g=highestFactor(Math.abs(one[j]),Math.abs(two[j]));
  const u=Math.abs(two[j])/g,v=Math.abs(one[j])/g,sign=one[j]*two[j]>0?-1:1;
  const first=one.map(n=>n*u),second=two.map(n=>n*v);
  const coeff=first[k]+sign*second[k],rhs=first[2]+sign*second[2];
  const action=sign>0?"Add":"Subtract the second from the first of";
  const solve=term(coeff,keep)+"="+rhs;
  const recover=term(one[j],remove)+"="+one[2]+"-("+one[k]+")\\left("+tex(rhs,coeff)+"\\right)";
  const n=one[2]*coeff-one[k]*rhs,d=one[j]*coeff;
  ask(title,"Solve "+system(i)+". "+focus+" Give exact x then y.",
    "slScale",[i,1,1,0,0],answer,
    "Eliminate "+remove+". Multiply row I by "+u+" and row II by "+v+". Keep all three entries together.",
    action+" the scaled rows ~"+equation(first)+"~ and ~"+equation(second)+"~. This gives ~"+solve+"~, so ~"+keep+"="+tex(rhs,coeff)+"~.",
    "Use row I. From ~"+recover+"~ obtain ~"+remove+"="+tex(n,d)+"~. Substitution in the originals gives "+one[2]+" and "+two[2]+" respectively.","ordered");
}
eliminate("An opposite y pair",22,"y","2,4","Start with the y terms.");
eliminate("Same x coefficient",23,"x","2,-1","Avoid fractions until one variable has gone.");
eliminate("An opposite x pair",24,"x","2,3","Check the sign of x in row II.");
eliminate("Subtract two negatives",25,"y","-1,-2","Watch the effect of subtracting a negative term.");
eliminate("A negative first value",26,"x","-1,3","Keep the sum of the right sides.");
eliminate("Equal right sides",27,"y","0,-2","Decide whether either coordinate can be zero.");
eliminate("A negative partner",28,"y","1,-1","Verify the signs in both original rows.");

section("Scale one equation",main,3,[65],"Scale the entire row and notice when an opposite coefficient is useful.",
  ["An unchanged second row","For x + y = 7 and 3x − 2y = 6, double row I to get 2x + 2y = 14. Adding row II gives 5x = 20, so x = 4 and y = 3."]);
eliminate("Double row II",29,"y","3,4","Scale the second equation to remove y.");
eliminate("An even coefficient",30,"x","2,4","Use the coefficient 1 in the second equation.");
eliminate("Make an opposite pair",31,"y","4,-1","Choose a positive multiplier for row I.");
eliminate("Negative six",32,"x","-1/2,2","Avoid dividing the second row by 6.");
eliminate("Same sign after doubling",33,"x","1,-3","Scale row II, then compare like terms.");
eliminate("Opposite sixes",34,"y","4,-3","Eliminate y to work with a small x coefficient.");
eliminate("Keep a fractional answer",35,"x","11/3,2","Use the ratio of the two x coefficients.");
eliminate("Match the eights",36,"x","-2,5","Aim for opposite x terms.");

section("Scale both equations",main,4,[70],"Choose small multipliers with a least common multiple.",
  ["Two small multipliers","For 2x + 3y = 13 and 3x + 2y = 12, multiply I by 3 and II by 2. Subtract to obtain 5y = 15. Then y = 3 and x = 2."]);
eliminate("Match two and three",37,"x","3,2","Make both x coefficients equal to 6.");
eliminate("A common value of fifteen",38,"x","2,2","Compare the x terms after scaling both equations.");
eliminate("Six as a target",39,"y","2,-1","Choose opposite y coefficients of magnitude 6.");
eliminate("Two positive coefficients",40,"y","-1,2","Multiply both rows to match the y terms.");
eliminate("Two possible cancellations",41,"x","4,-1","Choose the smaller common multiple for the x terms.");
eliminate("An inconvenient seven",42,"y","-1,4","Make both y coefficients 20.");
eliminate("A negative right side",43,"y","-2,3","Scale the negative right side as well.");
eliminate("Reduce the multipliers",44,"y","-4,4","Use the least common multiple, 12.");

section("Signs and exact values",main,3,[78],"Check fractions without rounding and keep the order of x and y.",
  ["A check with fractions","For 2x + 3y = 4 and 2x − 3y = 1, addition gives 4x = 5. Substitute x = 5/4 to get y = 1/2. In the second equation, 5/2 − 3/2 = 1."]);
eliminate("Thirteenths",45,"y","7/13,4/13","Keep a common denominator when substituting back.");
eliminate("Equal coordinates",46,"x","1,1","Do not assume the answers must differ.");
eliminate("Double and add",47,"y","1,-1","Check which sign makes the y terms cancel.");
eliminate("Eliminate using twelve",48,"x","1/2,-1","Use the smallest common multiple of the x coefficients.");
eliminate("A zero total",49,"y","40/41,-24/41","Test the first row by cancelling the two fractions.");
eliminate("Cancel a multiple of ten",50,"x","3,1","Use the least common multiple of 5 and 2.");
eliminate("Reduce before checking",51,"x","-1/3,-1","Simplify the fractional answer before checking.");
eliminate("Two different denominators",52,"x","-39/25,77/50","Keep exact fractions, even if decimals would terminate.");

section("Remove fractions",main,3,[86],"Multiply every term, including the constant, by a suitable denominator.",
  ["Clear the entire equation","For ~\\frac{x}{4}+\\frac{y}{6}=\\frac{5}{3}~, multiply all three terms by 12. This gives 3x + 2y = 20. The same pairs satisfy the old and new equations."]);
function fractional(i:number){
  const [p,q,n,d]=denominators[i-1],[[,b],other]=rows(52+i);
  const rhs=d===1?String(n):"\\frac{"+n+"}{"+d+"}";
  return "~\\frac{x}{"+p+"}"+(b<0?"-":"+")+"\\frac{y}{"+q+"}="+rhs+"~ and ~"+equation(other)+"~";
}
ask("Smallest useful multiplier","For "+fractional(1)+", give the smallest positive integer that clears both denominators in the first row.",
  "slClear",[1,1,0],6,"Find a common multiple of 2 and 3.","The first few multiples of 2 are 2, 4, 6. The first multiple shared with 3 is 6.","Multiplication by 6 gives 3x + 2y = 18.");
ask("Solve after clearing halves","Solve "+fractional(1)+". Give x then y.",
  "slClear",[1,6,0],[4,3],"Clear row I and use x = y + 1.","3x + 2y = 18 gives 3(y + 1) + 2y = 18, so y = 3.","Then x = 4. Check 4/2 + 3/3 = 3 and 4 − 3 = 1.","ordered");
ask("Keep a minus sign","Multiply the first of "+fractional(2)+" by 6. Give the x coefficient, the y coefficient and the right side in order.",
  "slClear",[2,6,0],[2,-3,12],"Keep the sign of the middle term.","6 × x/3 gives 2x and 6 × (−y/2) gives −3y.","The right side also changes, to 12. The full row is 2x − 3y = 12.","ordered");
ask("Combine with the sum","Solve "+fractional(2)+". Give x then y.",
  "slClear",[2,1,0],[9,2],"Use 2x − 3y = 12 and x = 11 − y.","2(11 − y) − 3y = 12 gives 5y = 10.","Then y = 2 and x = 9. Check 9/3 − 2/2 = 2.","ordered");
ask("A multiple that works","For "+fractional(3)+", select every multiplier that clears all fractions from the first equation.",
  "slClear",[3,5,1],"10|20|30","Both 2 and 5 must divide the multiplier.","Every positive multiple of 10 clears the first row.","The choices 10, 20 and 30 work. Multiplying by 5 alone leaves halves.",["5","10","15","20","30"]);
ask("The constant has a denominator","For "+fractional(4)+", what right side is obtained after multiplying the first row by 12?",
  "slClear",[4,12,0],-6,"The constant is negative.","12 × (−1/2) = −6.","The complete row is 3x − 4y = −6.");
ask("An incorrect simplification","For "+fractional(5)+", which equation is equivalent to the first row?",
  "slClear",[5,1,0],"3x + 2y = 7","Multiply through by 6.","The two variable terms become 3x and 2y.","The fraction on the right becomes 7. The result is 3x + 2y = 7.",["2x + 3y = 7","3x + 2y = 7","3x + 2y = 42"]);
ask("Two missing coefficients","Multiply the first of "+fractional(6)+" by 12. Give the x and y coefficients in order.",
  "slClear",[6,1,0],[4,-3],"Divide 12 by each denominator and retain the signs.","The first variable term is 4x. The second is −3y.","The equation is 4x − 3y = 5.","ordered");

section("Solve the cleared pair",main,4,[96],"Solve the new pair, then return to the original fractions.",
  ["Check at source","If x/2 + y/4 = 2 and x − y = 1, then 2x + y = 8. Adding gives 3x = 9 and hence (3, 2). The original fractional sum is 3/2 + 2/4 = 2."]);
function exact(title:string,i:number,k:number,answer:string,work:string,finish:string){
  ask(title,"Solve "+fractional(i)+". Give exact x then y.",
    "slClear",[i,k,0],answer,"Multiply every term of row I by "+k+".",
    "Row I becomes ~"+equation(rows(52+i)[0])+"~. "+work,finish,"ordered");
}
exact("Twice the other variable",3,10,"5,5/2","The second row gives x = 2y. Hence 12y = 30.","Then y = 5/2 and x = 5. The first sum is 5/2 + 1/2 = 3.");
exact("Negative half on the right",4,12,"2,3","Use y = 7 − 2x to obtain 3x − 28 + 8x = −6.","Then x = 2 and y = 3. Check 2/4 − 3/3 = −1/2.");
exact("A zero right side",5,6,"1,2","Use y = 2x to get 3x + 4x = 7.","So x = 1 and y = 2. The first sum is 1/2 + 2/3 = 7/6.");
exact("Collect after substitution",6,12,"2,1","Use x = 4 − 2y to get 16 − 11y = 5.","Then y = 1 and x = 2. Check 2/3 − 1/4 = 5/12.");
exact("Elevenths in the solution",7,10,"8/11,2/11","Use y = 3x − 2 to obtain 11x = 8.","Then x = 8/11 and y = 2/11. The first sum is 4/11 + 2/55 = 2/5.");
exact("Recover both fractions",8,15,"16/23,41/23","Use y = 4x − 1. This gives 23x − 5 = 11.","Then x = 16/23 and y = 41/23. The first sum is (48 + 205)/345 = 11/15.");

section("Build a model",context,6,[103],"Define the quantities, construct independent equations and check their units.",
  ["Two orders","Three jars and a lid cost $13. One jar and a lid cost $5. Subtracting cancels the lid and gives $8 for two jars. Each jar costs $4 and the lid costs $1. This comparison assumes identical unit prices."]);
ask("Crates at a depot","A depot sends 18 crates, some weighing 2 kg and the others 5 kg. Together they weigh 57 kg. Give the counts of 2 kg crates and 5 kg crates, in that order.",
  "slTest",trial(61,9,9),[11,7],"Let x count the lighter crates and y the heavier ones.","Use x + y = 18 and 2x + 5y = 57. Subtract twice the first row to get 3y = 21.","So y = 7 and x = 11. The total mass is 22 + 35 = 57 kg.","ordered");
ask("Two museum visits","Two adult tickets and three child tickets cost $19. Four adult tickets and one child ticket cost $23. Prices stay fixed. Give the price in dollars of one adult ticket and then one child ticket.",
  "slScale",[62,1,1,0,0],[5,3],"Use x dollars per adult and y per child.","2x + 3y = 19 and 4x + y = 23. Double the first and subtract the second to obtain 5y = 15.","One child pays $3 and one adult pays $5. The totals are $10 + $9 and $20 + $3.","ordered");
ask("Garden sides","A rectangular garden has perimeter 62 m. Its length exceeds its width by 7 m. Give the length and then width in metres.",
  "slTest",trial(63,16,15),[19,12],"Use half the perimeter for one length plus one width.","Write x + y = 31 and x − y = 7. Adding gives 2x = 38.","The sides are 19 m and 12 m. Check 2(19 + 12) = 62 and 19 − 12 = 7.","ordered");
ask("Time in a print shop","Three posters and two banners take 46 minutes to print in sequence. Two posters and five banners take 60 minutes. Each item of a given type takes the same time. Find the minutes per poster and then per banner.",
  "slScale",[64,1,1,0,0],[10,8],"Let x be minutes per poster and y minutes per banner.","Use 3x + 2y = 46 and 2x + 5y = 60. Subtract three times II from twice I to get −11y = −88.","Each banner takes 8 minutes. Substitution gives 10 minutes per poster. Check 20 + 40 = 60.","ordered");
ask("A two-speed session","A machine runs for 60 minutes, producing 3 parts per minute at first and 7 per minute after a switch. It makes 300 parts. Give the minutes at the slower speed and then at the faster speed.",
  "slScale",[65,1,1,0,0],[30,30],"Let x and y be the two times in minutes.","x + y = 60 and 3x + 7y = 300. Subtract three times the first from the second. Then 4y = 120.","Both times are 30 minutes, producing 90 + 210 = 300 parts.","ordered");
ask("Seat rows","A theatre has 22 rows, each containing either four seats or three seats. There are 78 seats. Give the number of four-seat rows and then three-seat rows.",
  "slTest",trial(66,11,11),[12,10],"Let x count rows with four seats and y count rows with three.","x + y = 22 and 4x + 3y = 78. Subtract three times the first equation to get x = 12.","Then y = 10. Check 48 + 30 = 78 seats.","ordered");

section("Independent check",main,10,[106,107,108],"Show that your pair satisfies two separate conditions.");
ask("Exit · two conditions","Give the point of intersection of "+system(67)+". Enter x then y.",
  "slTest",trial(67,4,3),[5,2],"One equation gives the sum and the other gives the difference.","Adding gives 2x = 10, so x = 5.","The first row gives y = 2. The difference 5 − 2 is 3.","ordered");
ask("Exit · choose multipliers","Solve "+system(68)+". Enter x then y.",
  "slScale",[68,1,1,0,0],[4,-2],"Choose opposite coefficients of y.","Multiply I by 5 and II by 2, then add to get 19x = 76. This gives x = 4.","Then 12 − 2y = 16 gives y = −2. Check 8 − 10 = −2.","ordered");
ask("Exit · reading a bill","A box holds 16 parts, each costing $2 or $5. The contents cost $53. Give the number of $2 parts followed by the number of $5 parts.",
  "slTest",trial(69,8,8),[9,7],"Write separate equations for part count and total cost.","Use x + y = 16 and 2x + 5y = 53. Removing 2x gives 3y = 21.","There are seven $5 parts and nine $2 parts. The cost is $18 + $35 = $53.","ordered");

export const simultaneousDeck=assemble(course[74],groups,cards,{model:"slCount",seed:[12,10,1]},{
  hook:"Two players collect the same number of tokens. Can the score tell you exactly what each player collected?",
  objective:"Construct and solve two simultaneous linear equations using a graph, substitution or elimination.",
  success:"I can choose a method, distinguish an estimate from an exact solution and verify both conditions in context.",
  codes:"C2.5 / E2.5 · C3.2 / E3.2 · C2.10 / E2.10 · C2.6 / E2.6",
  homework:"Design two orders using the same two prices. Exchange totals with a partner, solve for both prices and check both bills. Change the second order so the prices are no longer uniquely determined.",
  examples,notes:[
    ["Define","Choose one variable per unknown, including its unit. Keep the meaning unchanged across both equations. Counts must be whole and non-negative."],
    ["Graph","Plot both lines on the same axes. A shared point satisfies both equations. Parallel distinct lines give no solution. Coincident lines give infinitely many."],
    ["Substitution","Make a convenient term the subject. Put the entire expression in brackets when substituting. Solve and return to an original equation."],
    ["Elimination","Multiply complete equations to match coefficients. Subtract for equal signs or add for opposite signs. Retain an original equation to recover the second value."],
    ["Precision","A graphical reading can be approximate. Keep fractions for exact work. Substitute the same pair into both originals and test any real-world restrictions."]
  ]
});
