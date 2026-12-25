import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-linear-functions",graphs="lower-0862-s8-straight-lines";

section("Check your progress · model and plot",reader,14,[1,2,3,4,5,6,7],"Write the rule in words, then in symbols. Plot ordered pairs and label both scales. Before joining points, decide which inputs are possible.",
  ["A perimeter as a function","Two equal sides of a triangle each have length x and the base is 8 cm. The perimeter is ~2x+8~. A triangle is possible only when ~2x>8~, so the line must be restricted to ~x>4~."]);
const rate="s8RateTrace",roof="s8FiveEdges",table="s8PlotTable",two="s8TwoPoints",pair="s8LineFamily",hire="s8OfferLines";
const pot="A pottery studio charges 12 credits to use a kiln and 7 per bowl. ";
ask("Identify the costs",pot+"Give the fixed fee and the total bill for five bowls.",rate,[7,12,5,1,1],[12,47],
  "Only the bowl charge is repeated.","The kiln fee is 12 credits.","The bill is ~12+7(5)=47~ credits.","ordered");
ask("Represent the bill",pot+"Give the total payment as an expression in the number x of bowls.",rate,[7,12,3,1,0],"7x+12",
  "Start with the payment for the bowls.","Each bowl adds seven credits, giving ~7x~.","The charge for using the kiln is paid once. The total is ~7x+12~.","expression");
const frame="A five-sided frame has a 6 cm base, two vertical sides of length x cm and two sloping sides of 5 cm each. ";
ask("The five edges",frame+"Enter the perimeter in cm as an expression in x.",roof,[4,1,1,0],"2x+16",
  "Trace all five edges, starting with the base.","The three fixed edges total ~6+5+5=16~ cm.","The two walls add ~2x~. The perimeter is ~2x+16~ cm.","expression");
ask("From frame to table",frame+"Plot perimeter against x. Give the heights at ~x=2,5,9~ in order.",roof,[5,1,0,1],[20,26,34],
  "Add two equal lengths to the fixed 16 cm.","~16+2(2)=20~ and ~16+2(5)=26~.","At nine the perimeter is ~16+18=34~ cm.","ordered");
ask("An open endpoint",frame+"Does the point ~(0,16)~ represent a five-sided frame?",roof,[1,1,0,1],"No, both vertical sides would disappear",
  "Substitute zero and then think about the shape.","The formula at zero gives 16 cm.","Each wall would have length zero. The remaining three sides form a triangle.",["Yes, the formula is enough","No, both vertical sides would disappear","No, the perimeter would be zero"]);
ask("A line across the axes","Draw ~y=3-4x~. Give the coordinates of the point with input −2.",table,[-4,3,-2,1,2,1],[-2,11],
  "Place x before y.","~3-4(-2)=3+8=11~.","The point is ~(-2,11)~. Choose a vertical scale showing 11.","ordered");
ask("Extend beyond the page","Can ~(-18,75)~ belong to ~y=3-4x~ when the visible grid only shows inputs from −10 to 10?","s8TestPair",[-4,3,-18,75,1,1],"Yes, the equation gives the proposed height",
  "The viewing window does not restrict the mathematical rule.","The height is ~3-4(-18)=75~.","The point is outside the grid and on the line.",["No, only visible points count","No, the height is −69","Yes, the equation gives the proposed height"]);

section("Read the rule from evidence",graphs,15,[8,9,10,11,12,13,14],"Compare signed changes, then use one point to recover a starting value. Decide what the intersection means before recommending a plan.",
  ["A fee recovered from the gradient","An order of six costs 41 credits. Each extra item adds five. The fixed fee must be ~41-6(5)=11~ credits, so the rule is ~y=5x+11~."]);
ask("Slope and intercept","For ~y=9-5x~, give the gradient and the y-intercept in order.","s8RiseRun",[-5,9,0,1,1],[-5,9],
  "Rewrite with the x term first.","~y=-5x+9~ has rate −5.","The value at zero is 9.","ordered");
ask("Build a parallel","Write the expression for y on a line parallel to ~y=9-5x~ that passes through ~(3,1)~.",pair,[-5,9,-5,16,3],"-5x+16",
  "Parallel lines have the same gradient.","Use ~1=-5(3)+c~ to find ~c=16~.","The required expression is ~-5x+16~.","expression");
ask("A pair of points","A straight line contains ~(-2,-7)~ and ~(3,13)~. Give the gradient and y-intercept.",two,[-2,-7,3,13,0],[4,1],
  "Compare the rise and the run first.","~m=(13+7)/(3+2)=4~.","From ~13=4(3)+c~ obtain ~c=1~.","ordered");
ask("Predict a second line","Another line passes through ~(3,13)~ and has gradient −2. Give its y-intercept and its height at ~x=5~.",pair,[4,1,-2,19,3],[19,9],
  "Return three steps left to reach the y-axis.","The height increases by six on the way left. The intercept is 19.","At five the height is ~19-2(5)=9~.","ordered");
const plans="Room A costs 7 credits to book plus 8 per hour. Room B costs 22 credits to book plus 3 per hour. Part hours cost proportionally. ";
ask("Two bookings",plans+"What would an intersection represent?",hire,[2,8,7,3,22,0],"The same duration and total cost",
  "Read both axes.","The input is the length of hire. The output is the bill.","An intersection gives a common payment for the same duration, even when hourly rates differ.",["The same hourly rate","The same duration and total cost","Both fees are zero"]);
ask("Locate the meeting",plans+"Give the booking duration in hours and the common payment in credits at the crossing.",hire,[3,8,7,3,22,0],[3,31],
  "Find when the difference between the fees is recovered.","The initial gap is 15 and it closes by five each hour, taking three hours.","Both costs are ~7+24=22+9=31~ credits.","ordered");
ask("A rule for the difference",plans+"Enter A’s bill minus B’s bill for x hours.",hire,[5,8,7,3,22,0],"5x-15",
  "Subtract the entire expression for B.","~8x+7-(3x+22)=8x-3x+7-22~.","This simplifies to ~5x-15~ and vanishes at the crossing.","expression");

section("Investigation · change the frame",reader,12,[15,16,17],"Enlarge only the base and sloping edges of the frame. Before using the graph, predict what happens to its intercept and its gradient. Test your prediction at two different wall lengths.",
  ["Keep the variable separate","If a frame has two walls of x cm and the rest of the border totals 21 cm, doubling the fixed lengths gives ~2x+42~. Doubling every length instead would give ~4x+42~."]);
const bigger="A frame now has a 12 cm base and two 10 cm sloping edges. Each of its two walls is x cm high. ";
ask("Enlarge the fixed edges",bigger+"Give the gradient and the y-intercept of the perimeter rule extended to zero.",roof,[4,2,1,0],[2,32],
  "Count the variable edges.","The two walls gain 2 cm altogether when x rises by one.","The fixed length is ~12+10+10=32~ cm, the intercept of the extended line.","ordered");
ask("Test a prediction",bigger+"Compare with a frame with a 6 cm base, two sloping edges of 5 cm and walls of the same height x. Give the differences in perimeter for wall heights 3 and 10 cm.",roof,[3,2,0,1],[16,16],
  "The variable lengths match across both frames.","At three the difference is ~38-22=16~ cm.","At ten the difference is ~52-36=16~ cm. The two rules are parallel.","ordered");
ask("Cut to a budget",bigger+"There are 59 cm of edging available. Wall lengths must be whole centimetres. Give the greatest possible wall length and the unused edging in cm.",roof,[13,2,1,0],[13,1],
  "Reserve all fixed edges first.","~59-32=27~ cm must cover two equal walls.","Two walls of 13 cm fit and leave 1 cm. Two of 14 would require 60 cm overall.","ordered");
ask("Design an equal perimeter",bigger+"Find the wall length giving the same perimeter as a frame with a 6 cm base, two 5 cm sloping edges and two walls of 15 cm.",roof,[7,2,0,0],7,
  "Calculate the target perimeter before adjusting x.","The target is ~6+10+30=46~ cm.","The two walls use ~46-32=14~ cm, so x is 7 cm.");

section("Critique a graph explanation",graphs,12,[19,21,22],"Test an interpretation by producing numerical evidence. Give the unit for every change. Distinguish a meeting from an interval of equal speed.",
  ["Equal rates without a meeting","Two cars start 10 km apart and travel at 40 km per hour in the same direction. Their position graphs keep a gap of 10 km. Matching rates do not force a crossing."]);
ask("Claim · a steeper picture","A pupil plots ~y=2x+1~ twice. Each horizontal square is one unit. Each vertical square is one unit at first, then two. Give the vertical rises in squares for a run of four input units on each drawing.",table,[2,1,4,1,2,2],[8,4],
  "The coordinate change is the same on both drawings.","Four steps add eight to the output. This takes eight squares on the first grid.","On the second grid it takes four squares. Both gradients are 2.","ordered");
ask("Claim · equal again","The expressions ~3x+7~ and ~2x+12~ agree at ~x=5~. A pupil says they must agree at six too. Give the two outputs at six.",pair,[3,7,2,12,6],[25,24],
  "The two gradients differ.","At six the first output is ~18+7=25~.","The second is ~12+12=24~. One shared point does not make the rules identical.","ordered");
ask("Claim · same speed","Two riders go along the same road. After two hours both reach the 16 km marker. A started at 0 km, B at 6 km. Both speeds were constant. Give their speeds in km per hour in order.","s8RoadPair",[8,0,5,6,2],[8,5],
  "Subtract the starting position of each rider.","A covers 16 km in two hours, or 8 km per hour.","B covers ~16-6=10~ km, or 5 km per hour. They meet despite travelling at different speeds.","ordered");
ask("Claim · negative distance","The position of a walker on a straight path drops steadily from the 800 m marker to the 600 m marker in five minutes. Which statement is justified?","s8RoadReturn",[17.5,0],"The walker moved 200 m towards the gate at an average speed of 40 m per minute",
  "A fall in the position coordinate means motion towards the lower markers.","The position change is −200 m. The distance between the markers is 200 m.","Along this straight segment the speed is ~200/5=40~ m per minute.",["The distance walked is −200 m","The walker stopped","The walker moved 200 m towards the gate at an average speed of 40 m per minute"]);

section("Exit · recover and interpret",graphs,7,[23,24,25],"Find a rule, explain a crossing and test a limit.");
ask("Exit · a rule from coordinates","A line passes through ~(-1,10)~ and ~(4,-5)~. Enter y as an expression in x.",two,[-1,10,4,-5,1],"-3x+7",
  "Use the vertical change over five steps.","The gradient is ~-15/5=-3~.","Using ~10=3+c~ gives ~c=7~. The rule is ~-3x+7~.","expression");
ask("Exit · compare fees","One class costs 12 credits plus 4 per hour. Another costs 6 plus 6 per hour. Give the tie time in hours and the common cost.",hire,[3,4,12,6,6,0],[3,24],
  "The first costs six more initially but two less per hour.","The gap closes in ~6/2=3~ hours.","Each then costs 24 credits.","ordered");
ask("Exit · time limit","A workshop requires 14 minutes for setup and 9 more per finished item. After one hour give the number of complete items and the time in minutes until the next item is ready.","s8CompleteUnits",[14,9,60],[5,8],
  "Use only the time after setup.","There are 46 minutes for making items. Five are complete with one minute already spent on the sixth.","The sixth needs another ~9-1=8~ minutes.","ordered");

export const graphReview8Deck=assemble(lowerLessons[141],groups,cards,{model:roof,seed:[5,1,1,0]},{
  hook:"Can a line cross the vertical axis at a value that the real object can never have? Try extending a frame rule to wall length zero.",
  objective:"Connect contexts, graphs, tables and linear functions. Explain gradients and intercepts, test restrictions and challenge conclusions about crossings.",
  success:"I can justify the fixed and variable parts of a rule, use points to test it and state what a shared reading tells me.",
  codes:"8As.04 · 8As.05 · 8As.06 · 8As.07 · TWM.05",
  homework:"Design two five-sided frames with equal wall lengths but different fixed lengths. Give rules and graph both with labelled scales. Compare their perimeters at three wall lengths, then change one wall rule so the graphs cross at a positive length.",
  examples,notes:[
    ["Represent","Use the constant for the fixed amount and the coefficient of x for the change per input unit."],
    ["Axes","Label the scales before plotting. A redraw can change apparent steepness."],
    ["Recover","Use two different inputs to find the gradient and one pair to find the intercept."],
    ["Crossing","A shared point means equal outputs for one input. Interpret both coordinates in the situation."],
    ["Constraints","Check whether a model allows an input of zero, fractions or values beyond a boundary."]
  ]
});
