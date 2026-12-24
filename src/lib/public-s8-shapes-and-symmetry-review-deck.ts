import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-polygons-circles",solids="lower-0862-s8-solids";

section("Test the shape clues",reader,12,[1,2,4,5],"Predict each answer before revealing a family path. Explain an always claim with a definition, or refute it with one counterexample.",
  ["Can both names fit?","A quadrilateral with four equal sides is a rhombus. Add a right angle and all its angles become right angles. The shape is now a square, and it still meets the rhombus definition."]);
ask("Cut a seal","A regular 15-sided seal has no decoration. Give its number of lines of symmetry and its smallest positive matching turn in degrees.","s8FoldTurn",[15,0,1,0,0],[15,24],
  "Generalise from a pentagon and an octagon.","Each vertex gives a different mirror line because the side count is odd. There are fifteen lines.","The first turn moves each vertex one step, through ~360°/15=24°~.","ordered");
const decide="For each statement enter 1 if always true, 0 otherwise.";
ask("A pair of definitions","Every rhombus is a parallelogram. Every parallelogram is a rhombus. "+decide,"s8FamilyTree",[4,1,0],[1,0],
  "Compare the family tree with a stretched parallelogram.","A rhombus has both pairs of opposite sides parallel.","A parallelogram can have adjacent lengths of 3 and 8. The reverse fails. Enter 1 and 0.","ordered");
ask("Equal diagonals","Every square has equal diagonals. Every quadrilateral with equal diagonals is a square. "+decide,"quadFamily",[2,3],[1,0],
  "Test a non-square rectangle.","The diagonals of a square have equal lengths by symmetry.","The diagonals of a long rectangle are also equal. The rectangle supplies the counterexample. Enter 1 and 0.","ordered");
ask("Crossing at right angles","A parallelogram has perpendicular diagonals. It must be a rhombus. It must be a square. "+decide,"quadCross",[6,6,3,3,90],[1,0],
  "Draw four triangles at the meeting point.","The diagonals bisect each other. The four right triangles have matching leg lengths, hence equal hypotenuses. The sides form a rhombus.","Diagonal lengths 12 and 6 disprove the square claim. The entries are 1 and 0.","ordered");
ask("Count every family","A set contains one square, two non-square rectangles, three non-square rhombuses and one kite with two different side lengths. Give the number of rectangles, then the number of parallelograms.","s8FamilyTree",[1,1,0],[3,6],
  "The square qualifies in both counts.","One square and two other rectangles give three rectangles.","Include the three other rhombuses as well to get six parallelograms. The kite does not qualify.","ordered");

section("Round only at the end",reader,10,[6,7,8],"Decide whether the question gives distance across, around or from the centre. Use a short estimate as a check.",
  ["A circular pen","A pen of diameter 18 m has perimeter ~18\\pi~ m. Six panels each covering one sixth of the boundary need ~3\\pi~ m of curved edging per panel."]);
ask("A route round a pool","A circular pool has radius 11 m. Give the exact coefficient of π in the distance for one lap in metres and the distance for five laps in metres to two decimal places.","s8RollRim",[22,0,0],[22,345.58],
  "Double the radius for one diameter.","One lap is ~22\\pi~ m.","Five laps give ~110\\pi\\approx345.58~ m. Enter 22 and 345.58.","ordered");
ask("A larger tyre","A tyre’s diameter changes from 40 to 46 cm. Give the extra travel in cm per full turn, to two decimal places, then the percentage increase.","s8RollRim",[40,360,0],[18.85,15],
  "Compare the two exact circumferences.","The extra distance is ~(46-40)\\pi=6\\pi\\approx18.85~ cm.","The ratio of increase to original is ~6/40=0.15~, or 15 per cent.","ordered");
ask("Measure a pipe","A tape wrapped around a circular pipe reads 88 cm. Use calculator π. Give the outside diameter then the radius, both in cm to two decimal places.","s8UndoRim",[88,0,0],[28.01,14.01],
  "Keep both divisions at full precision.","~d=88/\\pi=28.0112\\ldots~ cm gives 28.01 cm.","~r=44/\\pi=14.0056\\ldots~ cm gives 14.01 cm.","ordered");

section("Read a projection",solids,7,[9,10],"Draw each requested view on a grid. Decide which dimensions or heights can be read from that view.",
  ["From the side","A 10 m wide hall with 14 m depth and total height 6 m has a right elevation 14 m across and 6 m high. The front elevation is 10 m across and has that same height."]);
ask("Roof on a plan","A building is 12 m wide, 20 m deep and 9 m high at the ridge. A central roof ridge runs front to back. How long is the ridge on a top view at scale 1 cm for 4 m, in cm?","s8Elevation",[12,20,6,3,4,31,3],5,
  "The plan shows the full depth.","The ridge extends over 20 m. Height has no effect on its plan length.","On paper it measures ~20/4=5~ cm.");
ask("Behind the nearest row","Stack heights from left to right are 2, 3, 1 in front and 4, 1, 0 behind. How many unit squares are in the front elevation?","s7BlockViews",[2,3,1,4,1,0,36,0],8,
  "Find the maximum for each aligned pair of stacks.","The greatest heights are 4, 3 and 1.","The front outline contains ~4+3+1=8~ unit squares.");

section("Audit a model",solids,10,[11,12,14],"Check a physical count by a second method. Give a reason for every change you predict.",
  ["Recover a missing count","A convex polyhedron with 9 vertices and 15 edges has ~F=2+15-9=8~ faces. To verify, compute ~9+8-15=2~."]);
ask("Predict a prism","A closed right prism has 10 faces, including its two polygonal ends. Give the number of sides on one end and the number of edges of the prism.","s8SolidCount",[8,0,27,18,0],[8,24],
  "Each face between the two ends corresponds to one side of an end.","There are ~10-2=8~ rectangular side faces on this right prism.","The two octagons have sixteen edges altogether. Eight joins make 24 edges.","ordered");
ask("Does this count fit?","A convex solid has 11 vertices and 11 faces. A learner reports 21 edges. Give the correct edge count and the amount by which the report is too high.","s8SolidCount",[10,1,31,27,0],[20,1],
  "Use the two given counts in Euler’s formula.","~11+11-E=2~ gives ~E=20~.","The reported count exceeds this by ~21-20=1~.","ordered");
ask("Enlarge the cut face","A plane cuts off a cube corner. Enlarge the cut without reaching another vertex, crossing the same three edges. Which counts change after the first cut?","s8CutCorner",[5,330,20,1],"None of V, F or E",
  "Track the three new vertices as they move along the original edges.","No edge disappears and no additional face is created while the triangle grows.","The counts remain V = 10, F = 7 and E = 15. Only sizes and positions change.",["V only","F and E","All three","None of V, F or E"]);
ask("Can three views fix a count?","Front stack heights are 4, x, 1 and back heights are 1, 4, 3. All six positions are occupied. The front and right elevations have maximum height four. How many different integer values can x take without changing any outline?","s8HiddenTower",[1,21,0],4,
  "Check what stops x from being zero or five.","Zero removes a plan square and five changes both elevations.","One, two, three and four are all hidden by the other tall stacks in the side projections. There are four possibilities.");

section("Design a display stand",reader,14,[15,16,18,19],"Use one scale consistently. Label the exposed edges of a model sign, check a cord order and decide how a design change affects the total.",
  ["From a sketch to a cut list","At 1 cm for 20 cm, an arched sign 6 cm wide on paper is 120 cm wide in real life. The semicircular top needs ~60\\pi~ cm of edging. The join between arch and rectangle is inside."]);
ask("Draw the sign","An arched sign is 80 cm wide. Each vertical edge rises 50 cm to a semicircular top of diameter 80 cm. On paper 1 cm represents 10 cm. Give drawing width and total height in cm.","s8OuterEdge",[80,50,3,0],[8,9],
  "Add a radius to the wall height.","The scaled width is ~80/10=8~ cm.","The total actual height is ~50+40=90~ cm. Draw it 9 cm high.","ordered");
ask("Edging for one sign","The same 80 cm wide sign has two 50 cm sides. Give the straight part of the outside border and the coefficient of π in the curved part, in cm.","s8OuterEdge",[80,50,3,0],[180,40],
  "Omit the horizontal line through the centre of the arch.","Two sides and a base give ~50+50+80=180~ cm.","Half a circle of diameter 80 cm gives ~40\\pi~ cm. Enter 180 and 40.","ordered");
ask("Order the cord","Each sign requires ~180+40\\pi~ cm of cord. How many whole metres of cord must be bought for seven complete signs if the cord can be cut freely?","s8OuterEdge",[80,50,3,3],22,
  "Use the total length before rounding up.","~7(180+40\\pi)/100=21.396\\ldots~ m.","Twenty-one metres is insufficient. Buy 22 m.");
ask("A design change","Keep the width of the 80 cm sign. Replace the one semicircle by two side-by-side semicircles of diameter 40 cm each. What happens to the required cord length?","s8OuterEdge",[80,50,5,2],"It stays the same",
  "The sides and base are unchanged. Compare just the top arcs.","The original top uses ~40\\pi~ cm. Each new arc uses ~20\\pi~ cm.","Two new arcs require exactly the original length.",["It halves","It doubles","It stays the same","It increases by 40 cm"]);
ask("Mirror lines of the design","A rectangular panel is 80 cm wide with 50 cm high sides, a straight base and two equal upward semicircles across the top. Give the number of mirror lines and the rotational order of the entire outline.","s8OuterEdge",[80,50,5,0],[1,1],
  "Use the two-arc model for the top edge only. Include the rectangular panel below it.","A vertical line swaps the two arcs and matches the sides. No other line preserves the base and the top.","A half-turn would move the straight base to the top. Only a full turn matches, so both entries are 1.","ordered");

section("Exit · three short arguments",solids,7,[20,21,22],"Use a general rule, interpret a circle calculation and make a scaled side view.");
ask("Exit · mirror types","A regular polygon has 14 mirrors. How many of them pass through opposite side midpoints?","s8FoldTurn",[14,2,0,1,0],7,
  "The mirror count gives the side count.","Fourteen sides form seven opposite pairs.","Each pair of midpoints gives a mirror, making seven.");
ask("Exit · around the rim","A hoop has radius 18 cm. Find its circumference in cm to one decimal place.","s8RollRim",[36,0,0],"113.1",
  "Use the full diameter.","~C=36\\pi=113.097\\ldots~ cm.","This rounds to 113.1 cm.","precision");
ask("Exit · two measurements","A rectangular hall is 15 m wide, 24 m deep and 9 m high. At 1 cm for 3 m, give the horizontal and vertical dimensions of its right view in cm.","s8Elevation",[15,24,9,0,3,24,2],[8,3],
  "Identify the dimension concealed from the right.","Draw the depth horizontally, ~24/3=8~ cm.","The vertical dimension is ~9/3=3~ cm.","ordered");

export const shapeReview8Deck=assemble(lowerLessons[127],groups,cards,{model:"s8FoldTurn",seed:[15,0,1,0,0]},{
  hook:"Can you replace a large semicircular arch with two smaller arches and keep the same length of edging? Test this design after checking the geometry of some simpler objects.",
  objective:"Review regular symmetry, classification, circumference, Euler’s formula and scale views. Combine these ideas in a practical design.",
  success:"I can use a counterexample, reconstruct a length, check a solid’s counts and justify a design decision using exact measurements.",
  codes:"8Gg.09 · 8Gg.01 · 8Gg.02 · 8Gg.07 · 8Gg.05",
  homework:"Redraw the sign with a 72 cm width and sides of 45 cm. Compare one arch with three equal arches. Give exact border lengths, measure your scale drawing and explain any discrepancy.",
  examples,notes:[
    ["Symmetry","A regular n-gon has n mirror lines and its first matching turn is ~360°/n~."],
    ["Classification","Check every required property. A single counterexample is enough to refute an always statement."],
    ["Around","~C=\\pi d=2\\pi r~. Keep arc lengths exact until all parts have been added."],
    ["Solid check","For a convex polyhedron, ~V+F-E=2~."],
    ["Projection","Front and right elevations have a common height. Front and plan have a common width. Right and plan have a common depth."]
  ]
});
