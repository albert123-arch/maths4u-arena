import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-draw-and-read-lines";

const twin="s8LineFamily",rise="s8TwoPoints",read="s9ReadLine";
const line=(a:number,b:number,c:number,mirror=0)=>[a,b,c,mirror,0,0];
section("Read a line",reader,12,[1,3,5,7,8,27],
  "Choose two distinct points. Divide the signed vertical change by the signed horizontal change, keeping the order of subtraction fixed. For a non-vertical line substitute a known point in y = mx + c to find c. State gradients as exact numbers.",
  ["Measure a falling line","From (−2, 7) to (4, 4) the changes are 6 across and −3 vertically. The gradient is −1/2. Substituting (4, 4) gives ~4=-2+c~, so ~y=-x/2+6~."]);
ask("Move just the intercept","Compare y = 3x + 1 and y = 3x − 4. What vertical distance separates them at any common input?",twin,[3,1,3,-4,1],5,
  "Subtract the two outputs at x = 0, then try another x.","The 3x terms cancel.","The remaining gap is 1 − (−4) = 5. The lines are parallel.");
ask("Keep the intercept","Compare y = 2x − 3 and y = −4x − 3. Give their common point, x then y.",twin,[2,-3,-4,-3,1],[0,-3],
  "Look for where the variable terms vanish.","At x = 0 each output is −3.","The gradients differ, so (0, −3) is their only common point.","ordered");
ask("A directed step","A line rises from (−3, −1) to (5, 5). Give its gradient in simplest form.",rise,[-3,-1,5,5,0],"3/4",
  "Compare the rise with the run.","The rise is 6 while the horizontal change is 8.","The gradient 6/8 simplifies to 3/4.","reduced");
ask("Reverse the order","A student measures from (5, 5) back to (−3, −1). What happens to the gradient?",rise,[5,5,-3,-1,0],"It stays the same",
  "Check both signs when reversing.","The changes are now −6 and −8.","Their quotient is still 3/4 because both signs changed.",["It changes sign","It stays the same","It becomes the reciprocal"]);
ask("A horizontal graph","A line passes through (−5, 4) and (6, 4). Give the constant on the right of its equation y = c.",read,line(0,1,4),4,
  "Which coordinate never changes?","Both points have vertical coordinate 4.","The horizontal line has equation y = 4 and gradient zero.");
ask("A vertical graph","A straight line passes through (−3, 7) and (−3, −4). Which equation describes it?",read,line(1,0,-3),"x = −3",
  "Its horizontal coordinate is fixed.","All its points have x = −3.","Use x = −3. An equation y = mx + c cannot represent this vertical line.",["y = −3","x = −3","y = 0"]);

type PairRow=[string,number,number,number,number,number|string,number|string,string];
const measured:PairRow[]=[
  ["A",-1,2,3,10,2,4,"The line rises twice as far as it runs."],
  ["B",-3,8,1,4,-1,5,"A fall of one for each step right means a negative unit gradient."],
  ["C",2,-5,8,-2,"1/2",-6,"Two horizontal units correspond to one vertical unit."],
  ["D",-4,7,5,1,"-2/3","13/3","Use a negative rise and a positive run."],
  ["E",-3,1,1,1,0,1,"Equal heights imply a horizontal line."],
  ["F",1,5,3,11,3,2,"Check the starting value one step left of the first point."],
  ["G",4,-6,1,6,-4,10,"Both points are to the right of the y-axis. Work backwards."],
  ["H",-2,-2,2,4,"3/2",1,"A rise of six over four units reduces to three halves."],
  ["I",-6,-3,6,3,"1/2",0,"The two points lie on opposite sides of the origin."],
  ["J",-1,1,-5,6,"-5/4",-0.25,"A non-integer intercept can occur even when both points have integer coordinates."]
];
for(const [name,x,y,u,w,m,c,idea] of measured){
  const intro="Line "+name+" passes through ("+x+", "+y+") and ("+u+", "+w+"). ";
  const seed=[x,y,u,w,0];
  ask(name+" · Measure the gradient",intro+"Find its signed gradient.",rise,seed,m,
    idea,"Moving from the first point to the second gives a vertical change of "+(w-y)+" and a horizontal change of "+(u-x)+".",
    "Divide the vertical change by the horizontal change. The gradient is "+m+".");
  ask(name+" · Recover the intercept",intro+"Find the value of c in y = mx + c. Write the complete equation on paper.",rise,seed,c,
    "Use either point after finding the gradient.","The gradient is "+m+". Substitution of the first point gives "+y+" = ("+m+") × ("+x+") + c.",
    "Subtract the product to get c = "+c+". At x = "+u+" the same rule returns "+w+".");
}
ask("No horizontal change","Which term describes the gradient of the line through (4, −5) and (4, 8)?",rise,[4,-5,4,8,0],"Undefined",
  "Compare the x coordinates.","Vertical change is 13 but horizontal change is 0.","Division by zero is undefined. This vertical line has equation x = 4.",["Zero","Undefined","13"]);

section("Connect a graph to a rule",reader,15,[28,29,30,35,46,59],
  "Look first for the form y = mx + c. The number multiplying x is the gradient. The constant gives the y coordinate where the line crosses the vertical axis. If y is not alone, rearrange the equation before reading those numbers.",
  ["Distinguish the axes","For x + y = 6, the form y = 6 − x gives gradient −1 and y-intercept 6. Setting y to zero gives the point (6, 0), a different intercept from (0, 6)."]);
ask("Two axis crossings","A line meets the axes at (0, 8) and (4, 0). Find its gradient.",read,line(2,1,8),-2,
  "Count downwards from the vertical intercept.","The signed rise is 0 − 8 = −8 and the run is 4.","−8 ÷ 4 gives gradient −2.");
ask("Recover the whole rule","Find the collected expression for y in terms of x on the line through (0, 8) and (4, 0).",read,line(2,1,8),"8-2x",
  "One point already gives the y-intercept.","The line has gradient −2 and intercept 8.","The equation y = 8 − 2x gives zero when x = 4.","collected");
ask("Classify the pair","Compare 2x + y = 8 with y = 1 − 2x. How are their graphs related?",twin,[-2,8,-2,1,0],"Distinct parallel lines",
  "Rearrange both into the same form.","The first is y = 8 − 2x. Both gradients are −2.","The intercepts differ, so no point belongs to both.",["The same line","Distinct parallel lines","Intersecting once"]);

type RuleRow=[string,number,number,number,number|string,number|string,string];
function readCards(kind:string,rows:RuleRow[]){
  for(const [i,[equation,a,b,d,m,c,method]] of rows.entries()){
    const seed=line(a,b,d),name=kind+" "+String.fromCharCode(65+i);
    const intro="For ~"+equation+"~, ";
    const standard="The gradient is "+m+" and the vertical intercept is "+c+".";
    ask(name+" · Coefficient",intro+"find the signed gradient.",read,seed,m,
      "Write the coefficient of x only after y has been isolated.",method,
      "The coefficient multiplying x is "+m+". Check by comparing outputs one unit apart.");
    ask(name+" · Vertical crossing",intro+"give the y coordinate at the crossing of the vertical axis.",read,seed,c,
      "The vertical axis has x = 0.",method,
      "Setting x to zero leaves y = "+c+". "+standard);
  }
}
readCards("Read",[
  ["y=5x+7",-5,1,7,5,7,"One extra unit of x adds five units of y. The remaining term is positive."],
  ["y=9-4x",4,1,9,-4,9,"Write the terms as −4x + 9. Keep the minus sign with x."],
  ["y=x-12",-1,1,-12,1,-12,"A single x means 1 × x. Subtracting 12 shifts the line down."],
  ["y=-x-6",1,1,-6,-1,-6,"Write −x as −1 × x and keep the constant −6."],
  ["y=3x/5+4",-3,5,20,"3/5",4,"Only the 3x term is divided by 5. The constant is outside the fraction."],
  ["y=2-x/4",1,4,8,"-1/4",2,"The decrease is a quarter for every step right. The constant 2 remains."],
  ["y=7x",-7,1,0,7,0,"Write the rule as 7x + 0. The line passes through the origin."],
  ["y=-8",0,1,-8,0,-8,"There is no x term. Every input produces −8."]
]);
readCards("Rearrange",[
  ["3x+y=13",3,1,13,-3,13,"Subtract 3x from both sides, giving y = 13 − 3x."],
  ["y-6x=2",-6,1,2,6,2,"Add 6x to both sides, giving y = 6x + 2."],
  ["2x-y=7",2,-1,7,2,-7,"Add y to both sides then subtract 7. This gives y = 2x − 7."],
  ["-5x-y=11",-5,-1,11,-5,-11,"Add 5x and then negate both terms to get y = −5x − 11."],
  ["y+8=4x",-4,1,-8,4,-8,"Subtract 8 from both sides, so y = 4x − 8."],
  ["6-y=3x",3,1,6,-3,6,"Add y and subtract 3x to get y = 6 − 3x."],
  ["2x+4=y+9",-2,1,-5,2,-5,"Subtract 9 from each side and collect the constants to get y = 2x − 5."],
  ["x+y-3=2x+5",-1,1,8,1,8,"Subtract x and add 3 on each side to obtain y = x + 8."]
]);

section("Divide every term",reader,14,[63,69,70,76,79,80],
  "In ax + by = d with b non-zero, the gradient is −a/b and the y-intercept is d/b. Equivalent equations have identical point sets. Check for products, powers and missing variables before classifying unfamiliar equations.",
  ["Equivalent cards","The equations ~3x+6y=15~ and ~x+2y=5~ give exactly the same graph. Dividing every term of the first by 3 gives the second. Both have gradient −1/2 and intercept 5/2."]);
readCards("Divide",[
  ["4x+2y=18",4,2,18,-2,9,"Subtract 4x, then halve both terms of 18 − 4x to obtain y = 9 − 2x."],
  ["5x+3y=12",5,3,12,"-5/3",4,"3y = 12 − 5x, so y = 4 − 5x/3."],
  ["7x-2y=8",7,-2,8,"7/2",-4,"Rearrange to 2y = 7x − 8. Halve both terms."],
  ["2y=9-3x",3,2,9,"-3/2","9/2","Halving gives y = 9/2 − 3x/2. The intercept is also a fraction."],
  ["4y-6x=-10",-6,4,-10,"3/2","-5/2","Add 6x and divide by 4. The rule becomes y = 3x/2 − 5/2."],
  ["3x+9y=0",3,9,0,"-1/3",0,"9y = −3x gives y = −x/3, with no constant term."],
  ["5-4y=8x",8,4,5,-2,"5/4","4y = 5 − 8x gives y = 5/4 − 2x."],
  ["6x+4y=3x-2y+15",3,6,15,"-1/2","5/2","Collect to 3x + 6y = 15. Divide 15 − 3x by 6."]
]);
ask("Choose the equivalent line","Which equation represents every point of ~2x-3y=12~?",read,line(2,-3,12),"4x − 6y = 24",
  "A non-zero multiplier must affect every term.","Double both sides to get 4x − 6y = 24.","The other equations change either the constant or the graph type.",["4x − 6y = 24","4x − 6y = 12","2xy = 12"]);
ask("Complete a missing coefficient","A line ~kx+6y=18~ has gradient −5/3. Find k.",read,line(1,6,18),10,
  "Read the gradient after dividing by 6.","The coefficient of x in y = 3 − kx/6 is −k/6.","Set −k/6 = −5/3 to get k = 10.");

section("Mirror the whole line",reader,13,[81,82,85,87,88,92],
  "Reflect in the x-axis by replacing y with −y. Reflect in the y-axis by replacing x with −x. Test one intercept and one other point on the image. Describe which signs change.",
  ["Check a reflected point","Reflect y = 4x + 3 in the y-axis. The equation becomes y = −4x + 3. The original point (1, 7) maps to (−1, 7), so the output stays the same."]);
const reflections:[string,number,number,number,number,number,number][]=[
  ["y=2x+5",-2,1,5,1,-2,-5],
  ["y=7-3x",3,1,7,1,3,-7],
  ["2y=x-6",-1,2,-6,1,-0.5,3],
  ["y=5x-1",-5,1,-1,2,-5,-1],
  ["y=-4x+9",4,1,9,2,4,9],
  ["3x+4y=8",3,4,8,2,0.75,2]
];
for(const [equation,a,b,c,axis,m,k] of reflections){
  const title=axis===1?"x-axis":"y-axis";
  const label=title+" · "+(Math.abs(m)<1?"Fractional line":Math.abs(m)===2||Math.abs(m)===5?"Line A":"Line B");
  const prompt="Reflect ~"+equation+"~ in the "+title+". ";
  const seed=line(a,b,c,axis),move=axis===1?"Negate each output. The full right side changes sign.":"Replace x by −x. Only the term containing x changes sign.";
  ask(label+" · New direction",prompt+"Find the gradient of the image.",read,seed,m,
    "Write the original in the form y = mx + c.",move,
    "The original gradient "+(-m)+" becomes "+m+". Check the rise as x increases by one.");
  ask(label+" · New crossing",prompt+"Find the y-intercept of the image, then write its equation on paper.",read,seed,k,
    "Track the point whose x coordinate is zero.",move,
    "The image crosses the vertical axis at (0, "+k+"). Its rule is y = ("+m+")x + ("+k+").");
}

section("Exit check",reader,6,[93,94,95],
  "Classify a graph, check the direction of a slope and express a new line in both forms.");
ask("Exit · Classify a curve","Which equation cannot represent a straight line?",read,line(1,0,5),"y = x³",
  "Remember that a vertical graph can be a straight line.","x = 5 is vertical and 4x − 2y = 3 has a fixed gradient.","The cube rule gives changes of 1 and 7 between successive inputs 0, 1 and 2. Its gradient is not constant.",["x = 5","4x − 2y = 3","y = x³"]);
ask("Exit · Find two constants","For ~9x+6y=24~, give the gradient then the y-intercept.",read,line(9,6,24),[-1.5,4],
  "Isolate 6y first.","Divide 24 − 9x by 6.","y = 4 − 1.5x gives gradient −1.5 and y-intercept 4.","ordered");
ask("Exit · Build the rule","A straight line passes through (−2, −7) and (3, 8). Give y as a collected expression in x.",rise,[-2,-7,3,8,0],"3x-1",
  "Compare the change of 15 with the horizontal change of 5.","The gradient is 3. Using (3, 8), solve 8 = 9 + c.","c = −1, so the equation is y = 3x − 1, or 3x − y = 1.","collected");

export const lineRule9Deck=assemble(lowerLessons[233],groups,cards,{model:read,seed:line(3,2,8)},{
  hook:"What stays the same when an equation looks completely different but the line has not moved?",
  objective:"Deduce equations from straight-line graphs, read signed fractional gradients and classify implicit equations and reflections.",
  success:"I can justify a gradient from two points, find the intercept, distinguish vertical and horizontal lines and test equivalent forms.",
  codes:"9As.06 · TWM.05, TWM.06",
  homework:"Draw four line cards including a vertical line and a negative fractional gradient. Write a matching equation in two forms wherever possible. Mix the cards with a non-linear rule and justify each classification. Reflect one graph in each axis.",
  examples,notes:[
    ["Gradient","Divide signed rise by signed run in the same direction."],
    ["Intercept","Substitute x = 0 or calculate y − mx."],
    ["Implicit form","Divide every term by the coefficient of y when it is non-zero."],
    ["Vertical","A vertical line has fixed x and undefined gradient."],
    ["Reflection","Negate the coordinate perpendicular to the mirror."]
  ]
});
