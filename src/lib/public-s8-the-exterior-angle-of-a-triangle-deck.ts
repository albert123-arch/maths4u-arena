import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-angles-bearings";

const extend="In triangle ABC, BC continues beyond C to D. ";
section("Two ways to make 180°",reader,9,[1,2,3,5],"Derive a rule for the exterior angle. Give all angle sizes in degrees.",
  ["Remove the common part","Let the inside angle at C be c and the outside angle beside it be e. Then ~A+B+c=180°~ and ~e+c=180°~. Subtract c from both totals to obtain ~e=A+B~. For A = 38° and B = 67°, e = 105°."]);
ask("The common angle",extend+"A measures 49° and B measures 68°. Give the interior angle at C and then the exterior angle ACD.","s8Exterior",[49,68,0,0],[63,117],
  "Start with the triangle, then use the straight line through C.","The interior angle is ~180°-49°-68°=63°~.","Subtract 63° from a straight angle to get 117°. It is the sum of A and B.","ordered");
ask("Explain the cancellation",extend+"The interior angles are a, b, c and the exterior beside c is e. If ~a+b+c=e+c~, which equation remains when you remove the common angle?","s8Exterior",[36,72,1,1],"a + b = e",
  "Subtract the same angle on both sides.","Both totals include c, the angle beside e.","Removing c leaves ~a+b=e~. The two remote interior angles add up to the exterior angle.",["a + b = e","a + c = e","a + b + e = 180°"]);
ask("A pair of sails","One triangular sail has remote interior angles of 43° and 54° at a chosen extension. Another has 59° and 48°. Find their exterior angles in order.","s8Exterior",[43,54,0,1],[97,107],
  "Use the two interior angles away from each extension.","For the first sail ~43°+54°=97°~.","For the second, change the controls to 59° and 48°. The exterior is 107°.","ordered");
ask("Two triangles at one joint","B, C and D lie on one straight line in that order. In triangle ABC, A = 58° and B = 53°. In triangle ACD the angle at D is 28°. Find angles ACD and CAD.","s8Exterior",[58,53,0,1],[111,41],
  "One angle is outside the first triangle and inside the second.","The exterior at C in ABC is ~58°+53°=111°~.","Use this as the angle at C in ACD. The angle CAD is ~180°-111°-28°=41°~.","ordered");
ask("Read the rule backwards",extend+"Angle ACD is 134° and angle A is 56°. Find B and the inside angle at C.","s8Exterior",[56,78,0,0],[78,46],
  "One subtraction uses 134° as the total and the other uses 180°.","The remote angles add to 134°, so B is 78°.","The adjacent angle at C measures ~180°-134°=46°~.","ordered");

section("Work in both directions",reader,7,[6,8,9],"Identify equal parts and distinguish a triangle extension from a quadrilateral extension.",
  ["Check which corner was extended","At the apex of an isosceles triangle, the two remote angles are equal. If the outside angle is 106°, each remote angle is 53°. The adjacent interior angle is 74°."]);
ask("Two equal remote angles",extend+"CA = CB and angle ACD is 146°. Find the size of each equal base angle and then the apex angle.","s8Exterior",[73,73,0,1],[73,34],
  "The equal sides meet at C.","Each base angle is half of 146°, giving 73°.","The apex angle beside the extension is ~180°-146°=34°~.","ordered");
ask("Extend at the base",extend+"AB = AC and angle ACD is 119°. Find the base angle B and then the vertex angle A.","s8Exterior",[58,61,0,1],[61,58],
  "The angle next to the exterior is a base angle this time.","The interior at C is 61°. Along with B it lies opposite one of the equal sides, so B = 61°.","The exterior gives ~A=119°-61°=58°~.","ordered");
ask("An equilateral tile","Extend one edge of an equilateral tile beyond a corner. Give the interior angle there and its adjacent exterior angle.","s8Exterior",[60,60,1,0],[60,120],
  "Three equal angles share a triangle sum.","Each corner has size ~180°/3=60°~.","The two remote corners total 120°, the adjacent exterior angle.","ordered");
ask("Four-sided frame","Three angles of a convex quadrilateral measure 77°, 105° and 94°. Find the fourth interior angle and the exterior next to it.","quadSum",[38,37,39,57,1],[84,96],
  "Split the frame by a diagonal. The total is twice 180°.","The fourth angle is ~360°-77°-105°-94°=84°~.","The exterior is ~180°-84°=96°~. Adding the three remote angles directly would give 276°.","ordered");
ask("A ratio at the far end",extend+"The exterior angle ACD measures 115°. The ratio A to B is 2 to 3. Find A and B in order.","s8Exterior",[46,69,0,0],[46,69],
  "The two remote angles make five equal parts in total.","One part measures ~115°/5=23°~.","Two parts give 46° for A and three give 69° for B.","ordered");

section("A second proof",reader,8,[11,13,14,15],"Compare a proof by subtraction with one that uses a parallel through a vertex.",
  ["Three adjacent parts","Draw a parallel to BC through A, above the base BC. Below the parallel the three parts from left to right match B, A and C. The first two parts make the supplement of C, exactly the exterior at C."]);
ask("A sum and a difference","Two remote interior angles have a difference of 22°. The exterior angle is 128°. Give the two remote angles in either order.","s8Exterior",[53,75,0,0],[53,75],
  "Remove the excess from the larger angle before sharing the total.","Twice the smaller angle is ~128°-22°=106°~.","The smaller angle measures 53° and the larger 75°. Their sum checks.");
ask("Triple the other","One remote angle is three times the other and the exterior angle is 132°. Enter the two remote angles in either order.","s8Exterior",[99,33,0,1],[33,99],
  "Represent the smaller angle by one part.","Four parts total 132°, so the smaller angle is 33°.","The other angle is ~3\\times33°=99°~. Both are smaller than their sum.");
const proof="B lies to the left of C on a horizontal base. A is above BC. Draw a line through A parallel to BC. ";
ask("Read along the parallel",proof+"The base angles B and C are 47° and 58°. Find the three angles below the new line at A, in order from left to right.","s8Exterior",[75,47,1,1],[47,75,58],
  "Use each sloping side as a transversal.","Alternate angles copy B to the left and C to the right.","The middle angle is ~180°-47°-58°=75°~. The three parts are 47°, 75° and 58°.","ordered");
ask("Choose the two pieces",proof+"BC extends through C to D. Which two of the three parts below the parallel at A add to angle ACD?","s8Exterior",[51,66,1,1],"Left and middle",
  "The right part is the angle at C inside the triangle.","The three parts from left to right are B, A and C.","Remove the right part from 180°. The left and middle parts total ACD.",["Left and right","Middle and right","Left and middle"]);
ask("A larger opening",proof+"The left part below the parallel is 39° and the middle part is 87°. Find the exterior angle where BC is extended past C.","s8Exterior",[87,39,1,1],126,
  "Identify the two remote angles before calculating.","The left part equals B by alternate angles and the middle part is A.","Their sum gives the exterior angle ~39°+87°=126°~.");

section("Five angles at a point",reader,6,[16,18,19],"Decide whether a group of angles makes half a turn or a full turn. Test a claim with a counterexample.",
  ["Do not count an angle twice","At D, an exterior angle of 130° is split into 48° and 82°. When totalling the sectors around D, use the two pieces or the whole 130°, never both."]);
ask("Five sectors at D","Five sectors around D measure 65°, 76°, 89°, x° and x°. The 65° and 76° sectors together form an exterior angle of a triangle. Find that angle and then x.","s7Sectors",[0,65,76,89,2,1],[141,65],
  "The five sectors use one complete turn.","The combined exterior angle is 141°.","The two remaining equal sectors share ~360°-141°-89°=130°~, so x = 65.","ordered");
ask("A split exterior","Five sectors around D are 59°, 83°, 98° and two equal sectors. The equal pair together form the exterior of a triangle with one remote angle of 46°. Give one equal sector and the other remote angle.","s7Sectors",[0,59,83,98,2,1],[60,74],
  "The two equal sectors together fill the remaining gap.","The gap is ~360°-59°-83°-98°=120°~. Each sector is 60°.","The two remote angles total 120°, so the other one measures ~120°-46°=74°~.","ordered");
ask("A straight pair and three more","Two of five sectors at D form a straight angle. The other three are 43°, 55° and the exterior angle of a triangle. One remote interior angle is 36°. Find the other.","s7Sectors",[1,43,55,0,1,1],46,
  "Use just the half-turn containing three sectors.","The exterior angle is ~180°-43°-55°=82°~.","The missing remote angle is ~82°-36°=46°~.");
ask("Test a claim about parallels","A student sees two equal angles at D where two lines cross. The student concludes that a third line through another point must be parallel to one of them. What is missing?","s8Rails",[87,63,1,3],"A relationship involving the third line",
  "Try changing only the line at the second crossing.","Vertically opposite angles at D are equal independently of any other line.","A corresponding or alternate pair using the third line could establish parallelism. The information at D alone cannot.",["A relationship involving the third line","A larger drawing of D","The compass direction of the page"]);

section("Follow the exterior turns",reader,10,[20,22,23,25],"Take one exterior at each corner in the same turning direction. Move a cut and describe the angles that stay fixed.",
  ["Three changes of direction","At each vertex, the interior angle plus its exterior equals 180°. The three exterior angles together are ~3\\times180°-180°=360°~. On a smaller triangle cut off by a parallel, the corresponding angles stay the same."]);
ask("A complete walk","A robot walks once around a triangle, changing direction by the exterior angle at each corner. It turns 131° and then 84°. What is its third turn in the same direction?","s8Exterior",[49,96,0,0],145,
  "A walk around a triangle changes direction by one complete turn.","The turns already made total 215°.","The third turn measures ~360°-215°=145°~.");
ask("Three equal turns?","A student reports three exterior angles of 115° each on a triangular path. By how many degrees does their total fall short of a complete walk?","s8Exterior",[60,60,0,1],15,
  "Calculate the proposed total before comparing it with 360°.","The three proposed turns total ~3\\times115°=345°~.","That leaves a shortfall of 15°. Three equal correct turns would each be 120°.");
ask("Recover all three","Two interior angles of triangle ABC are A = 66° and B = 42°. Find the exterior angles at A, B and C in order.","s8Exterior",[66,42,0,1],[114,138,108],
  "At C you already know the two remote angles.","At A and B subtract the interior angles from 180°, giving 114° and 138°.","At C add 66° and 42° to get 108°. Check that the three turns total 360°.","ordered");
const cut="In triangle ABC, D is on AC and E is on BC with DE parallel to AB. ";
ask("Cut parallel to AB",cut+"Angles A and B are 54° and 71°. Find angle CDE and the exterior at E formed by extending DE past E.","s8ParallelCut",[54,71,45,0],[54,109],
  "Look for corresponding angles at A and D, then B and E.","The angle at D is 54° and the interior at E is 71°.","The adjoining exterior angle measures ~180°-71°=109°~.","ordered");
ask("Move the cut",cut+"A measures 48° and B measures 62°. Make a second cut parallel to DE nearer C. Give the exterior angles beside the two base corners of the new top triangle, on AC and BC respectively.","s8ParallelCut",[48,62,35,1],[132,118],
  "Repeat the corresponding-angle argument for the second cut.","The interior angles at the ends of the new cut are 48° and 62°.","Their supplements are 132° and 118°. The distances between cuts do not enter the calculation.","ordered");
ask("Does size matter?",cut+"Move DE towards C while keeping it parallel to AB. What happens to the exterior angle beside the corner E of triangle CDE?","s8ParallelCut",[61,73,52,0],"It stays the same",
  "Change the cut height without changing either base angle.","The angle DEC continues to equal B because DE stays parallel to AB.","The exterior angle is always ~180°-B~.",["It doubles","It decreases","It stays the same"]);

section("Use a diagonal",reader,5,[26,28],"Work inside one of the two triangles at a time and state which side you extended.",
  ["A diagonal creates two triangles","In ABCD, diagonal AC splits angle A into 25° and 45°. If angle ACB is 42°, the exterior at B in triangle ABC uses only BAC and ACB. It is ~25°+42°=67°~."]);
ask("Only part of the corner","AC divides quadrilateral ABCD. Angle BAC is 36°, CAD is 57° and BCA is 49°. Find the exterior angle at B in triangle ABC.","quadSum",[36,49,57,32,1],85,
  "Mark the two angles inside ABC and away from B.","Angle CAD belongs to the other triangle.","The exterior is ~36°+49°=85°~.");
ask("Two paths out","Diagonal AC splits a convex quadrilateral. BAC = 41°, BCA = 59°, CAD = 32° and ACD = 48°. Find the exterior angles at B and D in order.","quadSum",[41,59,32,48,1],[100,80],
  "Separate the two angles belonging to each triangle.","Triangle ABC gives ~41°+59°=100°~ at B.","Triangle ACD gives ~32°+48°=80°~ at D.","ordered");
ask("A parallelogram shortcut","Diagonal AC of parallelogram ABCD makes angles BAC = 35° and CAD = 47°. Use the parallels to find the exterior at B.","quadSum",[35,47,47,35,1],82,
  "AD and BC are parallel. Which angle matches CAD?","Alternate angles give ~\\angle BCA=47°~.","The exterior at B equals ~\\angle BAC+\\angle BCA=35°+47°=82°~.");

section("From two triangles to three",reader,6,[29,31,33],"Use a diagonal or a fan of triangles to keep track of the complete corners.",
  ["Count each piece once","A diagonal AC makes two triangles in ABCD. The exterior at B equals the two remote parts at A and C in triangle ABC. Adding the exterior at D collects the other two parts. The result equals the full angles A and C added together."]);
ask("A pair of opposite corners","In convex ABCD the exterior angles at B and D are 87° and 123°. Find the sum of the interior angles at A and C.","quadSum",[40,47,62,61,1],210,
  "Draw AC and pair the two exterior-angle rules.","The exterior at B collects one part at A and one at C. The exterior at D collects the remaining parts.","The two whole corners together measure ~87°+123°=210°~.");
ask("Recover the fourth corner","A convex quadrilateral has A = 99°. Its exterior angles at B and D are 82° and 107°. Find the interior angle at C.","quadSum",[39,43,60,47,1],90,
  "The two exterior angles together equal A + C.","Their total is ~82°+107°=189°~.","After subtracting A, C measures ~189°-99°=90°~.");
ask("Trace a pentagon","Draw the two diagonals from one vertex of a convex pentagon. Give the number of triangles and then the total of all five interior angles.","polyFan",[5,1,1],[3,540],
  "Follow the fan from the first side to the last.","The two diagonals make three triangles without overlap.","Every part of each original corner appears once. The sum is ~3\\times180°=540°~.","ordered");
ask("Walk the same pentagon","A pentagon is split into three triangles from one vertex. Give the total of five straight angles and then the sum of the five exterior angles, one per corner.","polyFan",[5,2,1],[900,360],
  "Each straight angle consists of one interior and one exterior angle.","Five straight angles total ~5\\times180°=900°~.","The interiors total 540°, leaving 360° for the exterior turns.","ordered");
ask("Two missing corners","In a convex pentagon three interior angles are 96°, 127° and 113°. The other two are equal. Find each missing interior angle and its exterior angle.","polyFan",[5,1,1],[102,78],
  "The three triangles give 540° altogether.","Subtracting 336° leaves 204° for two equal angles. Each is 102°.","The turn beside either is ~180°-102°=78°~.","ordered");

section("Five tips of a star",reader,5,[34,36],"Trace a five-point star without turning at a crossing. Check the result by finding two exterior angles in the drawing.",
  ["Two full turns","Join five points in circular order by visiting every second point. Walk A, C, E, B, D, A. At each of the five tips the turn and the tip angle total 180°. The direction rotates twice, through 720°. The tips therefore total ~900°-720°=180°~."]);
const star="Label five points A, B, C, D, E clockwise on a circle. Draw the star A–C–E–B–D–A. ";
ask("One equal tip",star+"If the points are evenly spaced and the five equal turns total 720°, how large is each inside tip angle?","s8TipWalk",[0,0,0,0],36,
  "The turn is the supplement of the tip angle.","Each turn measures ~720°/5=144°~.","Each tip measures ~180°-144°=36°~.");
ask("Stretch the star",star+"The five tips still total 180°. Four of them measure 26°, 40°, 36° and 36°. Find the last tip.","s8TipWalk",[12,-8,1,0],42,
  "The turns are no longer equal, but still make two complete rotations.","The four named tips total 138°.","The last tip is ~180°-138°=42°~. Step through all five turns to check.");
ask("Prove the tip sum",star+"Let L and R be the crossings of EB with AD and AC respectively. The tips at B and D are 32° and 36°. Those at E and C are 30° and 36°. Find angles ALR, ARL and the tip at A in order.","s8TipWalk",[-12,8,0,1],[68,66,46],
  "Draw triangle ALR. Angle ALR is an exterior of triangle DLB, and ARL is an exterior of triangle CRE.","The exterior sums give ~\\angle ALR=36°+32°=68°~ and ~\\angle ARL=36°+30°=66°~.","In ALR, ~A=180°-68°-66°=46°~. Each of the other four tips appeared exactly once, proving the sum.","ordered");

section("Exit · trace the extension",reader,4,[37,38,39],"Use the rule forwards, backwards and at the end of a parallel cut.");
ask("Exit · add the remote angles",extend+"The angles at A and B are 63° and 54°. Find ACD.","s8Exterior",[63,54,0,0],117,
  "The extension is at C.","A and B are the angles opposite the exterior.","They add to ~63°+54°=117°~.");
ask("Exit · undo a sum",extend+"Angle ACD is 104° and B is 39°. Find A.","s8Exterior",[65,39,0,1],65,
  "The exterior equals A plus B.","Write ~A+39°=104°~.","Subtract 39° to obtain 65°.");
ask("Exit · a parallel cut",cut+"Angle A is 56° and angle C is 49°. What is the exterior angle of triangle CDE formed by extending DE beyond E?","s8ParallelCut",[56,75,40,0],105,
  "Copy the angle at A to the smaller triangle.","Corresponding angles give ~\\angle CDE=56°~. The angle at C remains 49°.","The exterior at E measures ~56°+49°=105°~.");

export const triangleTurnsDeck=assemble(lowerLessons[111],groups,cards,{model:"s8Exterior",seed:[42,65,0,1]},{
  hook:"Cover the angle beside a straight extension. Can you find the outside angle without uncovering it?",
  objective:"Derive and use the exterior angle rule for triangles, then follow the same reasoning through parallel cuts, diagonals and a star.",
  success:"I can identify the two remote angles, explain why their sum works and recognise an exterior angle inside a more complicated diagram.",
  codes:"8Gg.10 · 8Gg.11",
  homework:"Draw a scalene triangle. Extend each side once around the triangle and find the three exterior angles in two ways. Draw a five-point star and use two exterior angles to justify its tip sum.",
  examples,notes:[
    ["Extension","Continue one side through a vertex. The outside angle beside the interior angle is its supplement."],
    ["Remote angles","The two interior angles away from the extension add up to the exterior angle."],
    ["Reverse","Subtract one remote angle from the exterior to recover the other."],
    ["Diagonals","Name the triangle before using the rule. A remote angle may be just part of a larger corner."],
    ["Walks","One walk around a convex polygon turns through 360°. The five-point star turns through 720°."]
  ]
});
