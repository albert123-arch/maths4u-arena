import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-equations-limits";

const gauge="s9BatchGauge",band="s9MedianBand",image="s9EnlargeRays",sum="s9BracketPaths",shape="s9SplitShape";
const tree="s9TokenTree",arcs="s9CompassSteps",poly="s9Inscribe",route="s9WordRoute",tally="s9ExpectedTally",graph="s9CompareRules";
section("Check a clearance",reader,5,[1,2],
  "For a measurement rounded to a unit, go half a unit either way. Decide which endpoint is allowed. For a guaranteed fit, consider the smallest opening and the largest possible insert.",
  ["A test at the limit","A slot recorded as 15 mm to the nearest mm can measure 14.5 mm. A rigid 14.6 mm strip might therefore be too wide."]);
ask("A recorded width","A case opening is marked 84 mm to the nearest millimetre. Give the lower and upper limits in mm, in order. Use the usual rule of rounding a halfway value up.",gauge,[84,7,4,0],[83.5,84.5],
  "Subtract and add half a millimetre.","83.5 rounds to 84 but 84.5 rounds to 85.","The interval starts at 83.5 inclusive and ends at 84.5 exclusive.","ordered");
ask("Guaranteed space","An opening is 84 mm to the nearest mm. A strip exactly 82.8 mm wide slides inside it. What minimum total clearance in mm is guaranteed?",gauge,[84,7,2,0],0.7,
  "Use the narrowest opening.","The least width is 83.5 mm.","The minimum space left is 83.5 − 82.8 = 0.7 mm.");

section("Compare grouped times","lower-0862-s9-compare-and-question",6,[3,4],
  "The lab uses classes starting at 0, 10, 20 and 30. Each includes its lower limit and stops just before the next ten. Replace each time with its class midpoint to estimate a mean. Explain how to improve the estimate.",
  ["Weight the midpoints","Three times in the first class and one in the second give the estimate ~(3\\times5+15)/4=7.5~. The actual times could give a different mean."]);
const classes="For delivery times in minutes, use the intervals 0 to under 10, 10 to under 20, 20 to under 30 and 30 to under 40. ";
ask("Weighted estimate",classes+"Route A has frequencies 2, 5, 2 and 1. Estimate its mean time in minutes.",band,[2,5,2,1,3,0],17,
  "Use 5, 15, 25 and 35.","The weighted total is 10 + 75 + 50 + 35 = 170.","Divide by 10 deliveries. The estimate is 17 minutes.");
ask("Challenge a comparison",classes+"Route B has frequencies 1, 3, 4 and 2. How many minutes above Route A’s estimate of 17 is the midpoint estimate for B?",band,[1,3,4,2,4,0],5,
  "Compute the new mean using the same classes.","The weighted sum is 5 + 45 + 100 + 70 = 220. The estimate is 22.","The difference is 5 minutes. Keep the actual times to compare exact means.");

section("Locate the image","lower-0862-s9-scale-and-area",4,[5],
  "Measure displacement from the given centre. Multiply the displacement by the scale factor and return to the centre to locate the image.",
  ["Off the origin","From (2, 0) to (3, 2) the move is (1, 2). Tripling gives (3, 6) from the centre, so the image is (5, 6)."]);
ask("An off-centre enlargement","A point A at (1, −1) is enlarged by scale factor 3 about (−2, 2). Draw the ray. Give the two coordinates of the image in order.",image,[1,-1,-2,2,0,3,1,0],[7,-7],
  "Start at the centre, not at the origin.","The displacement is (3, −3). Three times this is (9, −9).","Add to (−2, 2) to obtain (7, −7).","ordered");

section("Read the grouping","lower-0862-s9-fraction-sums",5,[6,7],
  "Judge the size of the result first. Compare subtracting a complete sum with subtracting just its first term.",
  ["Two routes","One minus a half plus a quarter is three quarters. One minus the sum of a half and a quarter is one quarter. Moving the last term across a subtraction bracket changes its sign."]);
ask("A bracketed total","Find ~2\\frac{1}{4}-\\left(\\frac{2}{3}+\\frac{5}{12}\\right)~. Give a reduced improper fraction.",sum,[9,4,2,3,5,12,1,0],"7/6",
  "Convert the mixed number to 27 twelfths.","The sum in brackets is 13/12.","27/12 − 13/12 = 14/12 = 7/6.","reduced");
ask("Generalise the gap","How much greater is ~2\\frac{1}{4}-\\frac{2}{3}+\\frac{5}{12}~ than ~2\\frac{1}{4}-(\\frac{2}{3}+\\frac{5}{12})~? Give a simplified fraction and explain why the first two terms cancel.",sum,[9,4,2,3,5,12,1,0],"5/6",
  "Look for a single term that changes sign.","The first result contains +5/12 where the second has −5/12.","The difference is twice 5/12, which is 5/6. In general the change is twice the last term.","reduced");

section("Area with a corner removed","lower-0862-s9-expressions",4,[8],
  "Sketch the two rectangles separately. Subtract the full product for the cut-out. Check the result with a sample value of x.",
  ["An inner square","A square of side x removed from a square of side x + 2 leaves ~(x+2)^2-x^2=4x+4~ square units."]);
ask("A rectangular notch","Remove an (x + 2) cm by (x + 1) cm corner from a rectangle measuring (x + 7) cm by (x + 5) cm. For positive x, write the remaining area in cm² as a collected expression.",shape,[5,7,5,4,0,0],"9x+33",
  "Find the two products before subtracting.","The outer area is ~x^2+12x+35~ and the notch is ~x^2+3x+2~.","Subtract every term of the second product. The area is ~9x+33~.","collected");

section("Check a second draw","lower-0862-s9-outcomes",8,[9,10,11],
  "Identify what remains after the first draw. For a particular path multiply its branch probabilities. Add only paths that cannot happen together.",
  ["One of each","Draw twice without replacement from two orange and three white counters. The chance of one of each is ~(2/5)(3/4)+(3/5)(2/4)=3/5~."]);
const tokens="A box holds 5 amber tokens A and 3 black tokens B. Draw two at random without replacement. ";
ask("Does the first draw matter?",tokens+"A student says the chance of B is always 3/8, even after seeing A first. Give the correct conditional probability as a fraction.",tree,[5,3,0,0,0,2,0],"3/7",
  "Remove the first amber token from the total.","All three black tokens remain but the total falls to seven.","The chance is 3/7, different from 3/8. The draws are dependent.");
ask("Two amber tokens",tokens+"Find the probability of AA as a simplified fraction.",tree,[5,3,0,0,0,1,0],"5/14",
  "The second amber count is smaller.","Multiply 5/8 by 4/7.","20/56 simplifies to 5/14.","reduced");
ask("Different colours",tokens+"Find the probability of different colours as a simplified fraction.",tree,[5,3,0,0,2,1,0],"15/28",
  "Include the two possible orders.","AB and BA each have probability 15/56.","Their sum is 30/56 = 15/28.","reduced");

section("Use a compass","lower-0862-s9-bearings-construction",7,[12,13],
  "Keep the arcs visible. Explain how a repeated radius or equal distances guarantee a particular angle. Check by measuring only after the construction.",
  ["Bisect a right angle","Construct a perpendicular at the origin of a ray. An arc centred there meets both arms. Use equal arcs from those two marks to locate the bisector and obtain 45°."]);
ask("Construct half an angle","Draw OA = 42 mm. Construct an equilateral triangle OAB on it and bisect angle AOB. How many degrees lie between OA and the new bisector?",arcs,[1,42,1],30,
  "Construct B with arcs of radius OA from O and A.","All three sides agree. The angle at O measures 60°.","An angle bisector divides it into two angles of 30°.");
ask("A polygon of radius steps","Draw a circle of radius 32 mm. Step that same length around it and join consecutive marks. Give the number of sides of the resulting regular polygon and its interior angle in degrees, in order.",poly,[3,32,1],[6,120],
  "Connect two neighbouring marks to the centre.","Each central triangle is equilateral. Six angles of 60° fill the turn.","Each vertex joins two of these 60° angles, giving a regular hexagon with interior angle 120°.","ordered");

section("Interpret the operations","lower-0862-s9-expressions",5,[14,15],
  "Decide whether a power acts on a whole expression or only on the input. To disprove an identity it is enough to find one input giving different outputs.",
  ["A quick test","At x = 2 the square of x + 1 is 9, while one more than the square of x is 5. This rules out equivalence."]);
ask("Build an expression","Double x, subtract 3 and square the result. Which expression describes the instructions?",route,[4,2,-3,1,0,0],"(2x − 3)²",
  "Keep the entire result of the subtraction together.","Before squaring the output is 2x − 3.","The square applies to the whole bracket.",["2x² − 3","(2x − 3)²","2(x − 3)²"]);
ask("Find a counterexample","A second machine squares x first, then doubles and subtracts 3. At x = 4, how much larger is this output than the square of (2x − 3)?",route,[4,2,-3,1,1,0],4,
  "Evaluate the two instructions independently.","The second machine gives 2 × 16 − 3 = 29. The first gives 5² = 25.","The difference 4 shows the expressions are not equivalent.");

section("Test a prediction","lower-0862-s9-expected-frequency",5,[16,17],
  "Make a conjecture before an experiment. Use the observed proportion to project a count for the same conditions. Compare several samples and give reasons for your conclusion.",
  ["From a pilot run","An object rests flat 13 times in 20 drops. That share predicts 52 flat landings in another 80 drops. The count is a prediction, so the next sample can differ."]);
ask("A paper fastener","A paper fastener lands head up 27 times in 45 drops. Use this observation to estimate how many head-up results to expect in 180 further drops.",tally,[45,3,5,27,0],108,
  "Use the relative frequency as the probability estimate.","27/45 = 3/5.","The estimate is 180 × 3/5 = 108.");
ask("Check the conjecture","A prediction of a 0.6 head-up rate is tested on 180 drops. There are 99 successes. By how much is the observed proportion below the prediction?",tally,[180,3,5,99,0],0.05,
  "Compare two proportions rather than two counts.","The observed proportion is 99/180 = 0.55.","The shortfall is 0.6 − 0.55 = 0.05. Repeat before rejecting the model.");

section("Decide a threshold",reader,4,[18],
  "Mark an open or closed boundary and use substitution to check a nearby integer. Explain why an exact equality can be insufficient.",
  ["Strictly ahead","For ~5x>3x+10~, the real solutions are x > 5. At x = 5 the two outputs tie, so 6 is the first whole-number solution."]);
ask("A faster line","After x complete minutes, one line produces 8x + 4 parts and a second produces 5x + 25. Find the first whole minute when the first count is greater.",graph,[5,8,4,5,25,2,0],8,
  "Collect the multiples of x.","8x + 4 > 5x + 25 gives 3x > 21, so x > 7.","The lines tie at 7. After 8 minutes the counts are 68 and 65.");

section("Exit check",reader,7,[19,20,21],
  "Use exact values and explain one boundary, one product and one prediction to a partner.");
ask("Exit · Rounded weight","A parcel is recorded as 3.8 kg to the nearest tenth of a kilogram. Give the lower limit of its weight in kg.",gauge,[38,9,4,0],3.75,
  "Find half a tenth.","The rounding tolerance is 0.05 kg each way.","3.8 − 0.05 = 3.75 kg.");
ask("Exit · Check a product","A label has sides (x + 6) mm and (x + 3) mm. Express its area in mm² as a collected polynomial.","s9ProductCells",[1,6,1,3,5,0,0],"x^2+9x+18",
  "Multiply each term in the first bracket by each term in the second.","The four products are ~x^2~, 3x, 6x and 18.","Combine 3x and 6x to obtain ~x^2+9x+18~.","collected");
ask("Exit · Predict a total","An equal-sector spinner has 5 marked sectors out of 12. Find the expected number of marked results in 144 spins.",tally,[144,5,12,0,0],60,
  "Use the proportion of marked sectors.","Each group of 12 spins has an expected count of 5.","144 × 5/12 = 60.");

export const sectionTwo9Deck=assemble(lowerLessons[222],groups,cards,{model:gauge,seed:[84,7,4,0]},{
  hook:"Which results are exact, which are estimates and which are limits that may never be reached?",
  objective:"Connect rounding limits, grouped data, enlargement, algebra, constructions and experimental evidence in a mixed review.",
  success:"I can choose an appropriate method, give a checked answer and justify the precision and restrictions of that answer.",
  codes:"9Np.02 · 9Ss.04 · 9Gp.06 · 9Nf.02 · 9Ae.02 · 9Sp.02 · 9Sp.03 · 9Gg.11 · 9Ae.03 · 9Sp.04 · 9Ae.07",
  homework:"Pick one estimate and one exact answer. Improve the estimate by describing useful extra data. Then change one parameter in the exact problem, predict the effect and justify it with a diagram or an algebraic rule.",
  examples,notes:[
    ["Accuracy","Check which end of a rounding interval is included."],
    ["Grouping","Multiply each class midpoint by its frequency."],
    ["Enlarge","Scale displacements from the given centre."],
    ["Algebra","Bracket the complete quantity to be removed or squared."],
    ["Evidence","Check whether a previous outcome changes later probabilities."]
  ]
});
