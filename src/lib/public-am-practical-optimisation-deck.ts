import {additionalLessons} from "./public-additional-lessons";
import type {AmPracticalOptimisationModel} from "./public-am-practical-optimisation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmPracticalOptimisationModel>();
const fence="amFenceBudget",trim="amTrimBudget",tray="amFoldTray",tank="amSealedTank",order="amOutputLimit";
const start=(...v:number[])=>[...v,0];

section("Use a fixed length well",undefined,10,[1,2,3,5],
  "Name the quantity to maximise or minimise. Use the constraint to write it in one variable x. Identify the permitted values of x before solving for zero gradient. To prove a maximum, one route is to show that the objective increases up to the candidate and decreases afterwards throughout the permitted range.",
  ["A planting bed by a wall","A bed uses 20 m of edging on three sides. Two depths x leave ~20-2x~ along the front. The area is ~A=x(20-2x)~ for ~0<x<10~. Since ~A'=20-4x~ is positive before 5 and negative afterwards, the maximum occurs at depth 5 m. The front is 10 m and the area is 50 square metres."]);
ask("Account for both depths","A rectangular play space uses a wall and 24 m of fence on its other three sides. Each side perpendicular to the wall is x metres. Which expression gives the area in square metres?",fence,start(4,6),"~x(24-2x)~",
  "Sketch the three lengths paid for.","The two equal sides use ~2x~ metres. The remaining length runs parallel to the wall.",
  "Multiply the depth by the remaining length to get ~x(24-2x)~. Only three sides consume fence.",
  ["~x(12-x)~","~x(24-2x)~","~2x(24-x)~"]);
ask("Exclude the collapsed designs","With 28 m of edging around three sides of a rectangular bed, what range of positive depths x leaves a positive front length?",fence,start(9,7),"~0<x<14~",
  "Require both dimensions to be positive.","The depth must satisfy ~x>0~. The front must satisfy ~28-2x>0~.",
  "Combining the inequalities gives ~0<x<14~. At either endpoint the area would be zero.",
  ["~0<x<28~","~0\\le x\\le14~","~0<x<14~"]);
ask("Report the dimensions in order","Use 32 m of fencing for three sides of a rectangle against a long wall. Find the depth and then the front length in metres for greatest area.",fence,start(3,8),[8,16],
  "After finding the stationary depth, return to the length constraint.","On ~0<x<16~, the area ~32x-2x^2~ has derivative ~32-4x~. This changes from positive to negative at 8.",
  "The greatest area occurs at depth 8 m. The front is ~32-2(8)=16~ m.","ordered");
ask("Put a value on lost area","A three-sided enclosure against a wall has 36 m of fence. How many square metres are lost by using depth 6 m instead of the best depth?",fence,start(4,9),18,
  "Evaluate the same area function twice.","For ~A=36x-2x^2~ the gradient ~36-4x~ changes from positive to negative at 9. The maximum is ~9(18)=162~.",
  "At depth 6 m the area is ~6(36-12)=144~. The lost area is ~162-144=18~ square metres.");
ask("Interpret the slope before redesigning","A wall supplies one side of a rectangular shelter. The other three sides use 16 m in total. At depth 6 m, give the area gradient with respect to depth, then the depth in metres that maximises area.",fence,start(9,4),[-8,4],
  "A negative derivative tells you which direction reduces the output.","Differentiate ~A=x(16-2x)~ to obtain ~16-4x~. At 6 the value is −8 square metres per metre.",
  "Reduce the depth. The gradient changes from positive to negative at 4 m, giving the maximum there.","ordered");

section("Fix an area and minimise cost",undefined,10,[6,8,10],
  "For a rectangular panel of area B and width x, the height is ~B/x~ with ~x>0~. Charge each horizontal metre at c credits and each vertical metre at one credit. Add the four edge costs to obtain ~C=2cx+2B/x~. Find the width that makes the derivative change from negative to positive.",
  ["A panel with expensive edging","Let ~B=36~ and ~c=4~. Then ~C=8x+72/x~ and ~C'=8-72/x^2~. For positive x the derivative is negative below 3 and positive above. At width 3 m the height is 12 m and the minimum cost is ~24+24=48~ credits."]);
ask("Allow for four edges","A panel of area 25 square metres has width x metres. Horizontal trim costs four credits per metre and vertical trim one. Select the total cost.",trim,start(6,5,2),"~8x+50/x~",
  "Each pair of opposite edges has the same length.","The height is ~25/x~. Two horizontal edges cost ~2(4)x~.",
  "The two vertical edges cost ~2(25/x)~. Adding gives ~8x+50/x~ credits.",
  ["~4x+25/x~","~2x+200/x~","~8x+50/x~"]);
ask("Trim every edge at one rate","A 49 square metre display needs trim on all four edges at one credit per metre. Find the optimum width in metres and the minimum cost in credits, in order.",trim,start(4,7,1),[7,28],
  "The cost is the whole perimeter.","For ~x>0~, differentiate ~2x+98/x~ to get ~2-98/x^2~. This is negative for ~x<7~ and positive for ~x>7~.",
  "Thus the least cost is at width 7 m, where the height is 7 m and the perimeter costs 28 credits.","ordered");
ask("Compare the optimum dimensions","A 64 square metre rectangular sign needs two horizontal edges at four credits per metre and two vertical edges at one. Find the cheapest width and height in metres, in order.",trim,start(6,8,2),[4,16],
  "Decide which direction should use less of the expensive material.","Here ~C'=8-128/x^2~. With ~x>0~ its sign changes from negative to positive at ~x=4~.",
  "The minimum is attained at width 4 m. The height is ~64/4=16~ m.","ordered");
ask("Price a constraint","A 16 square metre panel has horizontal trim at four credits per metre and vertical trim at one. How many extra credits does a square panel cost compared with the cheapest rectangle?",trim,start(6,4,2),8,
  "Check the best width before pricing the square.","For ~C=8x+32/x~, the derivative ~8-32/x^2~ changes from negative to positive at 2. This gives a minimum of 32 credits.",
  "A square has width 4 m and costs ~32+8=40~ credits. The premium is 8 credits.");
ask("Check the proof of a minimum","For a 9 square metre panel with uniform trim, the derivative of cost is ~2-18/x^2~. Which argument proves the absolute minimum for positive x?",trim,start(8,3,1),"The cost falls up to 3 and rises after 3.",
  "Check both sides of the only permitted stationary width.","For ~0<x<3~ the derivative is negative. For ~x>3~ it is positive.",
  "This proves the least cost occurs at 3. A zero derivative alone would leave the type of stationary point undecided.",
  ["The cost falls up to 3 and rises after 3.","The derivative is zero at 3.","Both 3 and −3 solve the derivative equation."]);

section("Fold a square into a tray",undefined,12,[11,12,14,16],
  "Cut equal squares of side x from the corners of a square sheet of side L. Fold up the four tabs. Ignore material thickness. The open tray has height x and base side ~L-2x~. Use ~V=x(L-2x)^2~ with ~0<x<L/2~. Toggle the net and the folded view, then turn the tray to inspect its dimensions.",
  ["Two roots but one tray","With a 12 cm sheet, ~V'= (12-2x)(12-6x)~ by the product rule. The first factor is positive for ~0<x<6~. The second changes from positive to negative at 2. A 2 cm cut therefore maximises volume at ~2(8)^2=128~ cubic centimetres. The other root 6 leaves no base."]);
ask("Read the net","A square sheet has side 18 cm. Equal 3 cm squares are removed at each corner before folding. Give the base side in centimetres and the volume in cubic centimetres, in order.",tray,start(4,3,1,1),[12,432],
  "Two corner cuts shorten each base edge.","The base side is ~18-2(3)=12~ cm. The flap height is 3 cm.",
  "The open tray holds ~3(12)^2=432~ cubic centimetres.","ordered");
ask("Differentiate a volume product","For a 24 cm square sheet the volume is ~x(24-2x)^2~. Which factorisation gives its derivative?",tray,start(7,4,2,0),"~(24-2x)(24-6x)~",
  "Apply the product rule, including the derivative of the inner expression.","Differentiation gives ~(24-2x)^2-4x(24-2x)~.",
  "Factor out ~24-2x~ to leave ~24-2x-4x=24-6x~.",
  ["~(24-2x)(24-4x)~","~(24-2x)(24-6x)~","~(24-2x)^2~"]);
ask("Reject the unusable root","For a 30 cm square sheet, give the two roots of ~V'=0~ for the tray, in increasing order. Include the root that collapses the base.",tray,start(10,5,1,1),[5,15],
  "Solve both factors, then check the physical meaning.","The factors are ~30-6x~ and ~30-2x~, giving 5 and 15.",
  "Only 5 cm is a usable cut. At 15 cm the base width is zero, so this second algebraic root is excluded from the design.","ordered");
ask("Maximise the capacity","From a 36 cm square sheet, give the best cut in centimetres and the maximum open tray capacity in cubic centimetres, in order.",tray,start(6,6,1,0),[6,3456],
  "The base side must stay strictly positive.","In ~0<x<18~, the derivative ~(36-2x)(36-6x)~ is positive before 6 and negative after 6.",
  "The maximum occurs at a cut of 6 cm. The base side is 24 cm, giving ~6(24)^2=3456~ cubic centimetres.","ordered");
ask("Recover the sheet size","For a square sheet of unknown side L, a 4 cm corner cut gives the largest tray volume. Find L in centimetres.",tray,start(4,4,2,0),24,
  "Which derivative factor can vanish without destroying the base?","The derivative is ~(L-2x)(L-6x)~. The first factor is positive for a tray, so the maximum occurs where ~L-6x=0~.",
  "The second factor changes from positive to negative there. Substituting ~x=4~ gives ~L=24~ cm.");
ask("Quantify the gain","A tray is folded from a 24 cm square. How many cubic centimetres of volume are gained by changing the cut from 6 cm to the optimum?",tray,start(6,4,1,0),160,
  "Compare the capacities, keeping the original sheet fixed.","On ~0<x<12~ the gradient ~(24-2x)(24-6x)~ changes from positive to negative at 4. The best volume is ~4(16)^2=1024~.",
  "The first tray holds ~6(12)^2=864~ cubic centimetres. The gain is ~1024-864=160~ cubic centimetres.");

section("Minimise the material for a can",undefined,11,[17,19,20],
  "A closed cylinder of radius x and height h has volume ~\\pi x^2h~. Its surface area includes two ends and a curved side, so ~S=2\\pi x^2+2\\pi xh~. For a fixed volume ~K\\pi~, use ~h=K/x^2~. Dividing S by the positive constant ~\\pi~ leaves the minimising radius unchanged.",
  ["A sealed sample can","For volume ~16\\pi~ cubic centimetres, ~S/\\pi=2x^2+32/x~. The gradient is ~4x-32/x^2~. Multiply by positive ~x^2~ to read the sign of ~4x^3-32~. This changes from negative to positive at 2. The minimum occurs at radius 2 cm, height 4 cm and area ~24\\pi~ square centimetres."]);
ask("Substitute the fixed capacity","A sealed cylinder holds ~54\\pi~ cubic centimetres. Its radius is x centimetres. Select the surface area divided by ~\\pi~.",tank,start(6,3,1),"~2x^2+108/x~",
  "Count both ends and substitute for the height only in the curved surface.","Volume gives ~h=54/x^2~. The two circular ends contribute ~2x^2~ after division by ~\\pi~.",
  "The side contributes ~2x(54/x^2)=108/x~. Add these terms.",
  ["~x^2+108/x~","~2x^2+108/x~","~2x^2+54/x~"]);
ask("Check a proposed radius","A sealed can of volume ~128\\pi~ cubic centimetres has radius 2 cm. Evaluate the gradient of ~S/\\pi~ with respect to radius at that setting.",tank,start(2,4,1),-56,
  "Differentiate after eliminating the height.","The scaled area is ~2x^2+256/x~, with derivative ~4x-256/x^2~.",
  "At 2 the gradient is ~8-64=-56~. A small increase in radius would reduce area.");
ask("Recover height at minimum area","A sealed can holds ~250\\pi~ cubic centimetres. Find the radius and height in centimetres, in order, using the least surface area.",tank,start(3,5,1),[5,10],
  "Clear the positive denominator of the derivative to check its sign.","For ~S/\\pi=2x^2+500/x~, the derivative has the sign of ~4x^3-500~. This changes from negative to positive at 5.",
  "At the minimum, ~x=5~ cm and ~h=250/25=10~ cm.","ordered");
ask("Report the least material","A sealed cylinder holds ~432\\pi~ cubic centimetres. Find the coefficient of ~\\pi~ in its least possible surface area in square centimetres.",tank,start(7,6,2),216,
  "Use the scaled area throughout.","For positive radius, ~4x-864/x^2~ changes from negative to positive at ~x^3=216~, giving ~x=6~.",
  "The least scaled area is ~2(6)^2+864/6=72+144=216~. The actual area is ~216\\pi~ square centimetres.");
ask("Find a shape rule","For any fixed positive capacity, what is the ratio of the height to the diameter of a closed cylinder at minimum surface area? Enter one number.",tank,start(4,3,2),1,
  "Use volume ~K\\pi~ and leave K in the derivative.","The derivative of ~S/\\pi~ has the sign of ~4x^3-2K~, changing from negative to positive where ~K=2x^3~.",
  "Consequently ~h=K/x^2=2x~ at the minimum. Dividing the height by the diameter gives 1.");

section("Respect the permitted interval",undefined,11,[22,23,25,27],
  "Treat production x as continuous in tonnes. P denotes profit in hundreds of pounds. A contract can restrict x to a closed interval. Consider stationary inputs inside it and both endpoints. An optimum may occur at an endpoint with non-zero derivative. Choose the best feasible value, then convert units.",
  ["A limit before the peak","Let ~P=14x-x^2-9~ on ~2\\le x\\le5~. The derivative ~14-2x~ stays positive up to 5. The turning point at 7 is unavailable. The maximum at 5 gives ~70-25-9=36~ hundreds of pounds, or £3600."]);
ask("Pick an interior maximum","Profit in hundreds of pounds is ~P=12x-x^2-9~ for ~2\\le x\\le9~ tonnes. Find the best output in tonnes, then the greatest profit in pounds.",order,start(4,6,9),[6,2700],
  "Check that the turning point lies inside the contract.","The derivative ~12-2x~ changes from positive to negative at 6. The profit therefore rises then falls within the interval.",
  "At 6 tonnes, ~P=72-36-9=27~. The profit is £2700.","ordered");
ask("Move the cap below the peak","Profit in hundreds of pounds is ~P=16x-x^2-9~. The contract allows 2 to 6 tonnes inclusive. Find the best output in tonnes and the maximum profit in pounds, in order.",order,start(8,8,6),[6,5100],
  "Is the unrestricted maximum available?","The derivative ~16-2x~ stays positive on the whole permitted interval. The turning point at 8 is outside it.",
  "Take the upper endpoint 6. Then ~P=96-36-9=51~, giving £5100.","ordered");
ask("Choose the least loss","A contract requires 2 to 7 tonnes inclusive. For ~P=2x-x^2-9~ in hundreds of pounds, give the output in tonnes that maximises profit, then the signed profit in pounds.",order,start(5,1,7),[2,-900],
  "The largest permitted profit may be negative.","The derivative ~2-2x~ is negative throughout this interval, so profit decreases as production increases.",
  "Choose 2 tonnes. The best outcome is ~4-4-9=-9~ hundreds of pounds, a loss of £900.","ordered");
ask("Find a minimum at the boundary","For ~P=10x-x^2-9~ on ~2\\le x\\le10~, which output in tonnes gives the least profit?",order,start(5,5,10),10,
  "The interior stationary point gives the opposite extreme.","The derivative ~10-2x~ changes from positive to negative at 5. The minimum must lie at an endpoint.",
  "Compare ~P(2)=7~ and ~P(10)=-9~. The lower value occurs at 10 tonnes.");
ask("Value an extra tonne of capacity","Profit in hundreds of pounds is ~P=18x-x^2-9~. The minimum output is 2 tonnes. How many pounds are added to the maximum profit if the cap rises from 6 to 7 tonnes?",order,start(6,9,6),500,
  "Compare the two constrained maxima.","The derivative ~18-2x~ stays positive through 7, so the best output equals each cap.",
  "The two profits are ~P(6)=63~ and ~P(7)=68~. The gain is five units of £100, or £500.");
ask("Allow two equal minima","Find both outputs in tonnes giving the lowest profit for ~P=12x-x^2-9~ with ~2\\le x\\le10~.",order,start(6,6,10),[2,10],
  "Test the two endpoints even when one already looks like a minimum.","The gradient changes from positive to negative at 6, so only the endpoints can give the minimum.",
  "Here ~P(2)=11~ and ~P(10)=11~. Both 2 and 10 tonnes achieve the same minimum.");

section("Exit check",undefined,6,[28,29,30],
  "Translate the constraint into one variable. Use derivative signs or compare all feasible candidates, and finish with the requested quantity and units.",
  ["A check against the scale","With 12 m around three sides, ~A'=12-4x~ changes from positive to negative at 3. The maximum area is ~3(6)=18~ square metres. Doubling all lengths would multiply this area by four."]);
ask("Check a display budget","A rectangular panel of area 4 square metres needs two horizontal edges at four credits per metre and two vertical edges at one. What is the minimum cost in credits?",trim,start(5,2,2),16,
  "Use the width as x.","The gradient of ~8x+8/x~ is ~8-8/x^2~. For positive widths this changes from negative to positive at 1.",
  "At width 1 m the cost is ~8+8=16~ credits.");
ask("Check a best base","A square sheet of side 30 cm is cut and folded into an open tray. What is the base side in centimetres at maximum volume?",tray,start(8,5,1,0),20,
  "The cut is the height. Return to the base dimension.","For ~0<x<15~, the gradient ~(30-2x)(30-6x)~ changes from positive to negative at a 5 cm cut.",
  "The maximum-volume design has base side ~30-2(5)=20~ cm.");
ask("Check a binding contract","For ~P=20x-x^2-9~ in hundreds of pounds, a contract permits 2 to 8 tonnes inclusive. Give the output in tonnes and the maximum profit in pounds, in order.",order,start(10,10,8),[8,8700],
  "Check the slope at both limits.","The derivative ~20-2x~ stays positive on the permitted interval. The largest output therefore gives the maximum.",
  "At 8 tonnes the profit is ~160-64-9=87~ hundreds of pounds, or £8700.","ordered");

export const amPracticalOptimisationDeck=assemble(additionalLessons[101],groups,cards,{model:fence,seed:start(3,5)},{
  hook:"When a front edge gets longer, a garden gets shallower. Where does the extra length stop helping?",
  objective:"Build a single-variable model and find a justified maximum or minimum under a physical or commercial constraint.",
  success:"I can exclude invalid dimensions, compare permitted endpoints and state the optimum in the requested units.",
  codes:"0606 · 14.8 · Practical maxima and minima",
  homework:"Use a wall and 40 m of fence to enclose the greatest rectangular area on three fenced sides. Find the maximum open tray volume from a 30 cm square. For a sealed cylinder holding ~128\\pi~ cubic centimetres, find its least surface area.",
  examples,notes:[
    ["Objective","Write down what is to be maximised or minimised."],
    ["Constraint","Express all dimensions in terms of one variable."],
    ["Domain","Discard collapsed shapes and respect limits that can be attained."],
    ["Justification","Check the direction of change and include permitted endpoints."],
    ["Report","A dimension and the resulting cost, volume or profit have different units."]
  ]
});
