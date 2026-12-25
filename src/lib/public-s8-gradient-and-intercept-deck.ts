import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-straight-lines",linear="lower-0862-s8-linear-functions";

section("What stays the same?",reader,7,[1,2,4,6,9],"In ~y=mx+c~, m is the gradient, the change in y for one step right. The y-intercept c is the value at x equal to zero. Compare two tables before drawing the lines.",
  ["Two steps instead of one","For ~y=3x-5~, a step from 1 to 3 changes the output from −2 to 4. Divide the rise 6 by the horizontal change 2 to find gradient 3. The y-intercept is −5."]);
const family="s8LineFamily",step="s8RiseRun",points="s8TwoPoints",grid="s8PlotTable",together="s8ThroughOne";
ask("A shared feature","Compare ~y=4x+1~ and ~y=4x-6~. What do they have in common?",family,[4,1,4,-6,0],"Each rises 4 per step right",
  "Compare outputs at zero and one.","The first rises from 1 to 5 and the second from −6 to −2.","Both changes are 4. The starting heights differ.",["Each rises 4 per step right","Each crosses the y-axis at 4","They contain the same points"]);
ask("Step along a line","For ~y=4x-6~, move from ~x=-1~ to ~x=2~. Give the horizontal and signed vertical changes in order.",step,[4,-6,-1,3,1],[3,12],
  "Find the heights at both ends.","Move ~2-(-1)=3~ steps right. The heights are −10 and 2.","The vertical change is ~2-(-10)=12~.","ordered");
const mc="Give the gradient and then the y-intercept.";
function read(title:string,eq:string,m:number,c:number,why:string){
  ask(title,"For ~"+eq+"~, "+mc.toLowerCase(),step,[m,c,0,1,1],[m,c],
    "Write the coefficient of x with its sign. Set x equal to zero to check the constant.",why,
    "Each step right changes y by "+m+". At zero the height is "+c+".","ordered");
}
read("A positive gradient","y=7x+2",7,2,"The changing term is ~7x~. The fixed part is 2.");
read("A minus sign","y=6-3x",-3,6,"Write the expression as ~-3x+6~.");
read("The invisible coefficient","y=x-8",1,-8,"The term x means ~1x~.");
ask("A parallel partner","Which graph is parallel to ~y=-2x+3~ and distinct from it?",family,[-2,3,-2,-1,1],"y = −2x − 1",
  "Look for the same rate and a different constant.","The gradient must be −2 and the y-intercept cannot be 3.","Only ~y=-2x-1~ has those features.",["y = 2x + 3","y = −2x − 1","y = 3x − 2"]);
ask("Match a table","Two straight lines have output lists 1, 6, 11 and −7, −2, 3 at inputs 0, 1, 2. What is their common gradient?",family,[5,1,5,-7,1],5,
  "Read successive differences.","~6-1=11-6=5~.","The second list also rises by five each time.");
ask("A constant separation","For every x, how far above ~y=5x-7~ is ~y=5x+1~?",family,[5,-7,5,1,0],8,
  "Compare the two heights at zero.","The difference in starting values is ~1-(-7)=8~.","Equal gradients keep that vertical gap unchanged.");
ask("A pair of heights","At ~x=-3~, give the outputs of ~y=2x+5~ and ~y=2x-2~ respectively.",family,[2,5,2,-2,-3],[-1,-8],
  "Both products are −6.","The first output is ~-6+5=-1~.","The second is ~-6-2=-8~. The vertical gap is seven.","ordered");
ask("A vertical shift","The line ~y=6x-9~ is shifted up by 13 units. What is the new y-intercept?",family,[6,-9,6,4,0],4,
  "Add 13 to every output.","The old y-intercept is −9.","~ -9+13=4~. The gradient stays six.");

section("Move a line without turning it",reader,8,[11,13,16,18,20],"Make parallel lines by holding the gradient fixed and varying the constant. Check that equal equations describe a single line.",
  ["Below a negative intercept","A line parallel to ~y=-3x-4~ and five units below it has equation ~y=-3x-9~. At x equal to two the heights are −10 and −15, still five apart."]);
ask("Shift down","The line ~y=-4x+2~ moves down by nine units. Find the new y-intercept.",family,[-4,2,-4,-7,0],-7,
  "Keep the gradient unchanged.","The new starting value is ~2-9=-7~.","The new equation is ~y=-4x-7~.");
ask("Shift across","The whole line ~y=3x+5~ moves two units to the right. What is the new height at x equal to zero?",family,[3,5,3,-1,0],-1,
  "Which old point moves to the y-axis?","The old input −2 moves to zero.","Its height is ~3(-2)+5=-1~.");
ask("Spot a coincidence","Compare ~y=2(x+4)~ and ~y=2x+8~. Which description applies?",family,[2,8,2,8,1],"One and the same line",
  "Expand the brackets.","~2(x+4)=2x+8~.","Every input gives identical outputs, so the graphs coincide.",["Distinct parallel lines","One and the same line","One crossing only"]);
ask("Two parallel rules","The line ~y=7-2x~ moves down three units. Give its new gradient and y-intercept.",family,[-2,7,-2,4,0],[-2,4],
  "Put the term in x first.","The gradient remains −2.","The intercept falls from 7 to ~7-3=4~.","ordered");
ask("Through the origin","A line through the origin is parallel to ~y=4-5x~. What is its output at ~x=3~?",family,[-5,4,-5,0,3],-15,
  "The required constant is zero.","Parallel means that the gradient is −5.","~y=-5(3)=-15~.");
ask("A missing constant","A line parallel to ~y=3x-4~ passes through ~(2,13)~. What is its y-intercept?",family,[3,-4,3,7,2],7,
  "Use the given point in ~y=3x+c~.","~13=6+c~.","Subtract six to get ~c=7~.");
read("No separate constant","y=-6x",-6,0,"Write the rule as ~-6x+0~.");
ask("Two level lines","For ~y=-4~ and ~y=7~, give their common gradient and the vertical distance between them.",family,[0,-4,0,7,1],[0,11],
  "Both heights stay fixed.","The change per step is zero.","The separation is ~7-(-4)=11~ units.","ordered");
ask("Test a prediction","Two distinct lines have equal y-intercepts. Can they also have equal gradients?",family,[4,2,-3,2,1],"No, that would make the rules identical",
  "Think of each expression as ~mx+c~.","Matching both m and c gives exactly the same expression.","Two distinct lines sharing a y-intercept must have different gradients.",["Yes, always","Yes, if both are falling","No, that would make the rules identical"]);
ask("Two steps left","For ~y=-3x+8~, move from ~x=4~ to ~x=2~. Give the signed horizontal and vertical changes.",step,[-3,8,4,-2,1],[-2,6],
  "Use the final coordinate minus the initial coordinate.","The horizontal change is ~2-4=-2~.","The height moves from −4 to 2, a rise of six. The gradient is ~6/(-2)=-3~.","ordered");
ask("A missing gradient","Two lines are parallel. One goes through ~(1,8)~ and ~(4,-4)~. Find the gradient of the other line.",points,[1,8,4,-4,0],-4,
  "Use the same order for both differences.","The vertical change is −12 as x increases by three.","The gradient is ~-12/3=-4~ for both lines.");

section("Construct a parallel line",reader,7,[22,26,28,30],"Choose a gradient and use one point to recover the y-intercept. Explain which value a parallel line must preserve.",
  ["Use a point away from the axis","A line parallel to ~y=5x-1~ through ~(-2,3)~ has equation ~y=5x+c~. Inserting the point gives ~3=-10+c~, so ~c=13~."]);
ask("Start from a pair","A line passes through ~(0,-5)~ and ~(3,7)~. "+mc,points,[0,-5,3,7,1],[4,-5],
  "The first point lies on the vertical axis.","~(7+5)/3=4~.","At zero the height is −5.","ordered");
ask("Build above it","A parallel to ~y=4x-5~ crosses the y-axis at 6. Give its outputs at inputs −1 and 2.",family,[4,-5,4,6,1],[2,14],
  "Keep four as the rate.","The new rule is ~4x+6~.","~4(-1)+6=2~ and ~4(2)+6=14~.","ordered");
ask("A point on a parallel","A parallel to ~y=1-2x~ goes through ~(-3,2)~. What is the missing constant?",family,[-2,1,-2,-4,-3],-4,
  "Use ~y=-2x+c~.","The product at −3 is 6.","~2=6+c~ gives ~c=-4~.");
ask("Recover two constants","Two parallel lines with gradient 3 pass through ~(2,8)~ and ~(2,-3)~ respectively. Find their y-intercepts in order.",family,[3,2,3,-9,2],[2,-9],
  "For each line use ~c=y-3x~.","The first constant is ~8-6=2~.","The second is ~-3-6=-9~.","ordered");
ask("Rearrange before deciding","Which rule is parallel to ~y+3=2x~ and passes through ~(0,5)~?",family,[2,-3,2,5,0],"y = 2x + 5",
  "Identify the coefficient of x first.","The original rule is ~y=2x-3~ with gradient 2.","The new constant must be 5, so use ~y=2x+5~.",["y = 5x + 2","y = −2x + 5","y = 2x + 5"]);
ask("An unchanging gap","For two lines with gradient −6 and respective y-intercepts −2 and 10, what is the absolute vertical gap when ~x=12~?",family,[-6,-2,-6,10,12],12,
  "The input can be any number.","The variable terms cancel when subtracting.","The absolute difference is ~10-(-2)=12~.");
ask("Several candidates","Select every line parallel and distinct from ~y=-x+6~.",family,[-1,6,-1,0,2],"y = −x|y = 3 − x",
  "The same coefficient must be −1.","Both ~-x~ and ~3-x~ have gradient −1 and different constants from 6.","~6-x~ is the original line. The remaining rule rises.",["y = −x","y = x + 6","y = 3 − x","y = 6 − x"]);
ask("One rule through a point","Write the expression for y in terms of x on a line parallel to ~y=2x+8~ passing through ~(4,3)~.",family,[2,8,2,-5,4],"2x-5",
  "Keep the gradient two.","At x equal to four, ~3=8+c~ so ~c=-5~.","The required expression is ~2x-5~.","expression");
ask("A falling rule","Give the expression for y on the parallel to ~y=-4x+1~ that contains ~(-2,11)~.",family,[-4,1,-4,3,-2],"-4x+3",
  "Use the product of −4 and −2.","The product is 8, so ~11=8+c~.","The rule is ~-4x+3~.","expression");

section("Lines through the same point",reader,6,[31,33,36,38],"Compare rules that share an intercept. Then keep a point away from the axis fixed and vary the gradient. Use a second point as a check.",
  ["Pivot about a point","Both ~y=x+3~ and ~y=3x-1~ contain ~(2,5)~. The first rises by one per unit, the second by three. At x equal to three, their heights are 6 and 8."]);
read("A fixed crossing","y=5x-2",5,-2,"The coefficient is five and the constant is negative two.");
read("A second crossing rule","y=-2-x",-1,-2,"Write this as ~-x-2~.");
read("A horizontal partner","y=-2",0,-2,"There is no change in y, so write ~y=0x-2~.");
ask("What is shared?","The lines ~y=5x-2~, ~y=-x-2~ and ~y=-2~ meet at which point?",family,[5,-2,-1,-2,0],"The point (0, −2)",
  "Read the common constant.","Substituting zero gives −2 in each case.","All three pass through ~(0,-2)~.",["The point (−2, 0)","The point (0, −2)","The point (0, 0)"]);
ask("Which is higher on the left?","At ~x=-3~, which of ~y=5x-2~, ~y=-x-2~ and ~y=-2~ has the greatest height?",family,[5,-2,-1,-2,-3],"y = −x − 2",
  "A negative gradient rises as you move left.","The three heights are −17, 1 and −2.","The greatest is 1, given by ~y=-x-2~.",["y = 5x − 2","y = −x − 2","y = −2"]);
ask("A pivot away from zero","Through ~(2,5)~ draw lines of gradients 1 and 4. Give their y-intercepts, in order.",together,[2,5,1,0],[3,-3],
  "Use ~5=2m+c~ twice.","For gradient 1 the intercept is ~5-2=3~.","For gradient 4 it is ~5-8=-3~.","ordered");
ask("A shared input","For ~y=x+3~ and ~y=4x-3~, give the two outputs at ~x=3~.",family,[1,3,4,-3,3],[6,9],
  "The lines met at input two.","One step beyond the meeting, the first gains 1 and the other gains 4.","The outputs are ~5+1=6~ and ~5+4=9~.","ordered");
ask("Order across the intersection","Lines A and B meet at ~(2,5)~. Their gradients are 1 and 4 respectively. Where is B below A?",family,[1,3,4,-3,1],"For x less than 2",
  "Step left from the crossing.","B loses four per unit and A loses only one.","To the left of 2, B lies below A. To the right, B is above A.",["For x less than 2","For x greater than 2","Only when x equals 2"]);

section("Two coordinate pairs determine a line",linear,7,[39,41,42,45],"Calculate signed differences in the same direction. Divide the rise by the run and find the intercept using either point. Test the other point.",
  ["Read both changes","From ~(-2,-3)~ to ~(1,6)~, the changes are 3 and 9. The gradient is ~9/3=3~. Inserting ~(1,6)~ gives ~6=3+c~, so ~c=3~."]);
function recover(title:string,x:number,y:number,u:number,w:number,m:number,c:number){
  ask(title,"A line contains ~("+x+","+y+")~ and ~("+u+","+w+")~. "+mc,points,[x,y,u,w,0],[m,c],
    "Subtract first coordinates in the same order as second coordinates.",
    "The changes are "+(u-x)+" horizontally and "+(w-y)+" vertically. Dividing vertical by horizontal gives "+m+".",
    "Use ~c=y-mx~ at the first point. ~c="+y+"-("+m+")("+x+")="+c+"~.","ordered");
}
recover("Either side of zero",-3,-8,2,7,3,1);
recover("Falling across the axes",-2,11,4,-1,-2,7);
recover("Read from right to left",5,6,2,18,-4,26);
ask("One vertical line","The points ~(3,-4)~ and ~(3,7)~ are distinct. Why can no rule ~y=mx+c~ pass through both?",points,[3,-4,3,7,1],"One input would have two outputs",
  "Inspect the first coordinates.","The run is zero, so dividing the rise by the run is impossible.","Both heights would be required at x equal to three. A function cannot assign both.",["The gradient is zero","One input would have two outputs","One height is negative"]);
recover("A level pair",-4,5,7,5,0,5);
recover("A positive intercept",1,12,5,32,5,7);
ask("Two copies of a point","A table repeats ~(1,3)~ twice. How many different straight lines of the form ~y=mx+c~ can pass through the recorded point?",points,[1,3,1,3,0],"Infinitely many",
  "A repeated row supplies no extra information.","For any gradient m choose ~c=3-m~.","Every such rule gives three at one. There are infinitely many choices.",["None","Exactly one","Infinitely many"]);
recover("Recover the rule from a sketch",-5,21,3,-3,-3,6);

section("Give the gradient its units",linear,7,[48,50,51,54,56],"Identify the horizontal quantity and vertical quantity first. A rate is measured in vertical units per horizontal unit. The intercept uses vertical units alone.",
  ["Read the axes carefully","A graph of total minutes against batches follows ~y=6x+13~. The gradient 6 means 6 minutes per batch. The intercept 13 is a setup time of 13 minutes."]);
const printer="For x large exhibition labels printed in turn, the total time in minutes is ~y=8x+25~. ";
ask("A label printer",printer+"Give the gradient and y-intercept in order.",step,[8,25,0,1,1],[8,25],
  "Read the coefficient of the number of labels.","Each input step adds eight minutes.","The printer starts with 25 minutes of preparation.","ordered");
ask("Explain the eight",printer+"What does the number 8 represent?",grid,[8,25,1,1,6,1],"8 minutes per label",
  "Divide time units by label units.","One extra label requires eight extra minutes.","The gradient gives minutes per label.",["8 labels per minute","8 minutes per label","8 minutes of setup"]);
ask("A larger order",printer+"Give the total minutes for five and then for nine labels.",grid,[8,25,5,1,10,1],[65,97],
  "Substitute whole counts.","~8(5)+25=65~.","~8(9)+25=97~ minutes.","ordered");
ask("Stop the clock",printer+"How many whole labels can be completed in 100 minutes?","s8CompleteUnits",[25,8,100],9,
  "Allow for the setup.","There are 75 working minutes left.","Nine labels take 72 working minutes. A tenth needs 80, so the answer is nine.");
const cooler="A cooler follows ~y=35-4x~ for the first eight minutes. Its temperature y is in degrees Celsius and x is in minutes. ";
ask("Cooling rate",cooler+"Give the signed rate per minute and the starting temperature.",step,[-4,35,0,1,1],[-4,35],
  "Arrange the expression in the form ~mx+c~.","The coefficient of time is −4, a fall of four degrees per minute.","The initial reading is 35 degrees Celsius.","ordered");
ask("A fall in temperature",cooler+"By how many degrees does the reading fall from minute two to minute seven?",step,[-4,35,2,5,1],20,
  "Use the length of the time interval.","Five minutes at a change of −4 each gives a signed change of −20.","The size of the fall is 20 degrees.");
ask("Report two readings",cooler+"Give the temperatures at 1 and 8 minutes respectively.",grid,[-4,35,4,1,4,2],[31,3],
  "Apply the stated rule only in its time interval.","~35-4=31~ degrees.","~35-32=3~ degrees.","ordered");
ask("Measure the filling rate","A vessel holds 23 L at 2 minutes and 48 L at 7 minutes. The graph is straight from time zero. Give the rate in litres per minute and the initial volume.",points,[2,23,7,48,1],[5,13],
  "Use the gain over five minutes.","~(48-23)/(7-2)=5~ litres per minute.","Two minutes earlier the volume was ~23-10=13~ L.","ordered");
ask("Make a prediction","A vessel starts with 13 L and fills at 5 L per minute. Give the volume in litres at 9 minutes and the time in minutes when it reaches 73 L.",grid,[5,13,9,2,8,2],[58,12],
  "Read once from each axis.","~13+5(9)=58~ L.","~(73-13)/5=12~ minutes.","ordered");
ask("A limit on a line","A 73 L vessel is full after twelve minutes. A model ~y=5x+13~ describes filling until then. Can it be used to predict water held after 20 minutes?",grid,[5,13,12,2,8,2],"No, it exceeds capacity",
  "Compare the numerical prediction with the physical limit.","The equation would give ~5(20)+13=113~ L.","The vessel holds only 73 L. The model needs a time limit.",["Yes, a straight line continues forever","No, it exceeds capacity","No, the gradient is negative"]);

section("Predict the intercept",reader,7,[57,58,64,65],"Use a known rate and one recorded value to work back to the starting amount. Explain when a y-intercept is an extension of the model.",
  ["An initial stock","Stock decreases by 3 items per day. After five days 19 are left. Add back the 15 used to get an initial stock of 34. The graph has gradient −3 and y-intercept 34."]);
ask("Return to departure","A cyclist travels steadily at 6 km per hour and reaches the 31 km marker after four hours. Give the starting marker and the marker at hour six.",step,[6,7,4,2,1],[7,43],
  "Undo four hours of cycling.","The starting position is ~31-4(6)=7~ km.","At six hours it is ~7+36=43~ km.","ordered");
ask("Money in a purse","A purse loses 7 credits per visit to a café. It holds 23 after five visits. Give the gradient and y-intercept on a balance against visits graph.",step,[-7,58,5,1,1],[-7,58],
  "A loss gives a negative rate.","The gradient is −7 credits per visit.","The original balance was ~23+5(7)=58~ credits.","ordered");
ask("Compare the stock levels","A tank is draining at 8 L per minute. At three minutes it holds 26 L. Give the volumes at zero and five minutes.",step,[-8,50,3,2,1],[50,10],
  "Move backwards for the first result and forwards for the second.","Initially there are ~26+24=50~ L.","Two more minutes after the reading leave ~26-16=10~ L.","ordered");
ask("A fixed delivery charge","A total of 44 credits buys six identical packs at 5 credits each plus delivery. Find the y-intercept for payment against packs.",grid,[5,14,6,1,5,2],14,
  "Remove the cost of all six packs.","The packs alone cost 30 credits.","What remains is ~44-30=14~ credits for delivery.");
ask("An extension to zero","A print shop accepts orders of 20 or more leaflets. Its price is ~y=2x+17~ credits for x leaflets. What does 17 describe?",grid,[2,17,20,3,8,2],"A fixed charge in the model",
  "The rule begins with a fixed part even if zero cannot be ordered.","Removing two credits per leaflet leaves 17.","This is the fixed component. It does not imply that a zero-size order is available.",["A fixed charge in the model","A permitted order of 17 leaflets","17 credits per leaflet"]);
ask("A hidden initial height","A plant grows 3 cm each week according to a straight-line model. After nine weeks its height is 38 cm. What is the y-intercept in cm?",grid,[3,11,9,1,5,2],11,
  "Subtract nine equal increases.","The plant grew ~9(3)=27~ cm.","The initial height was ~38-27=11~ cm.");
ask("Find the rate instead","A counter reads 42 at time zero and 12 after five minutes. Assuming a straight graph, what is its signed rate per minute?",points,[0,42,5,12,1],-6,
  "The total change is negative.","~12-42=-30~.","The rate is ~-30/5=-6~ per minute.");
ask("Choose the right unit","A graph places distance in kilometres on the horizontal axis and a taxi fare in credits on the vertical axis. What units measure its gradient?",grid,[3,7,4,1,3,2],"Credits per kilometre",
  "Read vertical change divided by horizontal change.","A change in fare is measured in credits.","Divide by kilometres to obtain credits per kilometre.",["Kilometres per credit","Credits per kilometre","Credits only"]);
ask("From two fares","Fares of 22 and 46 credits correspond to 3 km and 9 km. Give the rate per kilometre and the starting charge for a linear fare.",points,[3,22,9,46,1],[4,10],
  "Compare the gain in fare with six extra kilometres.","~(46-22)/(9-3)=4~ credits per kilometre.","The starting charge is ~22-3(4)=10~ credits.","ordered");

section("Characterise a line",reader,6,[66,67,70,71],"State which property stays fixed and which changes. Test a tempting claim at inputs on either side of a crossing.",
  ["A steeper fall","The graph of ~y=-5x+2~ drops five units per step. It is steeper than ~y=2x+2~ on identical scales. The magnitude of the gradient describes steepness and its sign describes direction."]);
ask("Steepness and sign","On the same axes, which line is steeper, ~y=-7x+1~ or ~y=4x+1~?",family,[-7,1,4,1,0],"The line of gradient −7",
  "Compare the sizes of the changes per step.","The first changes by seven units, the second by four.","The first is steeper and falls as x increases.",["The line of gradient −7","The line of gradient 4","They are equally steep"]);
ask("Turn around one point","Two lines with gradients −3 and 2 both go through ~(1,4)~. Find their y-intercepts in order.",family,[-3,7,2,2,1],[7,2],
  "Use the output at x equal to one.","For the first, ~4=-3+c~ gives 7.","For the second, ~4=2+c~ gives 2.","ordered");
ask("Another pair of lines","A and B have equations ~y=2x+9~ and ~y=5x-3~. Find the point of intersection.",family,[2,9,5,-3,3],[4,17],
  "At the intersection the two heights are equal.","~2x+9=5x-3~ gives ~3x=12~.","At four, both heights are 17.","ordered");
recover("A final pair of coordinates",-4,-17,1,8,5,3);
ask("Test a general statement","A student claims that the line with the greater gradient is always above the other. Compare ~y=5x~ with ~y=2x+9~. At which input is the claim false?",family,[5,0,2,9,0],"x = 1",
  "One counterexample is enough.","At one the first height is 5 and the second is 11.","At four and five the first line is higher. At one it is lower despite its greater gradient.",["x = 1","x = 4","x = 5"]);
ask("Reflect on a table","Two straight-line tables agree at two distinct x values. What must be true?",family,[2,-4,2,-4,3],"They describe the same line",
  "Use the two entries to recover the rate.","Two different inputs give a non-zero run. The same two heights fix the same gradient.","One of the points then fixes the intercept, so the lines are identical.",["They are distinct parallel lines","They describe the same line","They must both pass through the origin"]);

section("Exit · gradient and intercept",reader,5,[72,73,74],"Read a rule, recover another rule and interpret a constant in context.");
read("Exit · identify the terms","y=11-7x",-7,11,"The coefficient of x is −7 and the constant is 11.");
recover("Exit · use two points",-2,3,4,21,3,9);
ask("Exit · a kiln","A kiln heats by 9 degrees Celsius per minute. After four minutes it is at 56 degrees Celsius. Give the starting temperature and the temperature after six minutes under this model.",step,[9,20,4,2,1],[20,74],
  "Work back four minutes, then forward six.","The initial temperature is ~56-4(9)=20~ degrees Celsius.","After six minutes it reaches ~20+54=74~ degrees Celsius.","ordered");

export const gradient8Deck=assemble(lowerLessons[139],groups,cards,{model:family,seed:[3,4,3,-2,0]},{
  hook:"Two graphs rise by the same amount per step. Can they meet at just one point? Test the idea with two tables.",
  objective:"Identify integer gradients and y-intercepts, use them to reconstruct rules and compare lines in mathematical and practical settings.",
  success:"I can calculate signed changes, use a point to find the intercept, describe parallel lines and explain the units of a rate.",
  codes:"8As.06 · 8As.05 · 8As.04 · TWM.05",
  homework:"Choose two distinct lines of gradient −3 and a third line with the same y-intercept as the first but a different gradient. Make a three-row table and draw them together. Use two of your points to recover one equation and explain each comparison.",
  examples,notes:[
    ["Gradient","For a non-zero horizontal change, divide the signed vertical change by the signed horizontal change."],
    ["Intercept","In ~y=mx+c~, the point ~(0,c)~ is on the y-axis. Use ~c=y-mx~ to recover the constant."],
    ["Parallel lines","Distinct non-vertical parallel lines have the same gradient and different y-intercepts."],
    ["Special cases","A horizontal line has gradient zero. A vertical line has no finite gradient."],
    ["Units","Give the gradient in vertical units per horizontal unit. Check that the input fits the situation."]
  ]
});
