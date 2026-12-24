import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-polygons-circles";

section("Start with an awkward tile",reader,12,[1,2,3,4],"Draw a convex quadrilateral with four different side lengths. Label its corners A, B, C, D in order. Trace four exact copies. A tessellation covers a flat surface without gaps or overlaps.",
  ["First prediction","A rectangular tile works because four right angles meet at each interior corner. An irregular tile may need four different angles at one junction. Keep the lettering attached to each copy as you move it."]);
ask("A first junction","Four copies meet at a point, contributing angles of 68°, 117°, 82° and one unknown angle. Give the sum of the three known angles and the missing angle in degrees.","s8TilePatch",[8,0,2,1],[267,93],
  "Make one complete turn at the point.","The known angles total ~68°+117°+82°=267°~.","The gap measures ~360°-267°=93°~. Use the model to investigate the four-corner arrangement.","ordered");
ask("A side with no partner","A quadrilateral has four unequal sides. Can you guarantee a whole side match by placing side AB of one copy on side BC of another?","s8TurnTile",[8,0,90,1],"No, these edges have different lengths",
  "A full match requires both endpoints to coincide.","The side lengths of a copy are unchanged. Here AB and BC differ.","Only a side of the same length can match from end to end. Try AB against another AB.",["Yes, the tiles are congruent","No, these edges have different lengths","Yes, if the angles sum to 360°"]);
ask("Choose the pivot","Place a tracing over the original tile. About which point can a half-turn exchange A and B?","s8TurnTile",[8,0,0,0],"The midpoint of AB",
  "The centre is equally far from both endpoints and lies between them.","A half-turn sends A to the point directly opposite at the same distance from the centre.","The required point lies halfway along AB.",["A","The centre of the page","The midpoint of AB","Any point on AB"]);
ask("Turn the copy","Use the midpoint of AB as pivot. Which smallest positive turn exchanges both endpoints of AB? Give the angle in degrees.","s8TurnTile",[8,0,90,1],180,
  "Watch the dot at A. Its target is B.","A quarter-turn puts the endpoint off the edge.","A half-turn exchanges both endpoints and places the copy on the other side of the edge. It is a 180° turn.");
ask("Place the next tile","A half-turn about the midpoint of AB exchanges A and B. Which corner of the turned copy now meets the original A?","s8TurnTile",[8,0,180,1],"B",
  "Keep the labels on the tracing.","The move sends A to B and B to A.","The copy contributes its angle B at the original A.",["A","B","C","D"]);
ask("Complete the junction","At the original A you have placed corners A, B and D, one of each. Which remaining corner finishes the four-angle pattern?","s8TilePatch",[8,0,2,0],"C",
  "Switch on the corner letters.","The sum of all four angles of any convex quadrilateral is 360°.","The space left by A, B and D is exactly the angle at C.",["A","B","C","D"]);

section("Build and record a repeat",reader,12,[7,8,9,10],"Add a neighbour across each of the two sides at A. Fit the fourth tile. Extend the patch with identical pairs, matching whole edges at each join.",
  ["An edge becomes a join","Two four-sided tiles sharing one whole edge have eight side occurrences. Two are now inside, leaving six outside edge pieces. Keep neighbouring collinear pieces separate when counting."]);
ask("A pair of tiles","How many outside edge pieces are there in a pair of tiles joined along one whole edge? Count parts separately even if they line up.","s8TilePatch",[8,0,1,1],6,
  "The common edge appears on both original tiles.","The tiles have eight side occurrences before joining.","Removing both occurrences of the join leaves six outer pieces.");
ask("Four around a point","Four congruent tiles meet around an interior junction. Each shares one complete edge with each of its two neighbours. Give the number of shared edges counted once and the number of exposed edge pieces.","s8TilePatch",[8,0,2,1],[4,8],
  "Each shared edge belongs to two tiles.","The four tiles contribute eight shared side occurrences, making four joins.","From sixteen original side occurrences remove eight to leave eight outside pieces.","ordered");
ask("Two orientations","The first repeated patch contains three rows of three pairs. Each pair has an original and a half-turned tile. Give the number of tiles altogether and the number with the turned orientation.","s8TilePatch",[8,0,3,0],[18,9],
  "Use the two colours to track the orientations.","Three rows of three pairs give nine pairs.","There are eighteen tiles, nine of them half-turned.","ordered");
ask("Extend the border","Enlarge a three-by-three array of pairs to a five-by-five array of pairs. How many extra individual tiles are needed?","s8TilePatch",[8,0,3,0],32,
  "Find the difference in pair counts before doubling.","There are ~25-9=16~ extra pairs.","Two tiles per pair give 32 extra tiles.");
ask("Change the starting edge","A student chooses CD instead of AB for the first half-turn. Which part of the construction stays valid for the same convex tile?","s8TurnTile",[8,2,180,1],"Both endpoints still exchange",
  "A new midpoint is used on the new edge.","The half-turn sends C to D and D to C.","The rule works on either edge even if their lengths differ.",["Both endpoints still exchange","The pivot stays fixed at the midpoint of AB","CD must have the same length as AB"]);

section("Sort your examples",reader,10,[12,13,14],"Repeat the construction with a kite, a trapezium and a parallelogram. Make a table with columns for the tile, its parallel pairs, its equal sides and the result of the tiling test.",
  ["Separate the clues","A long rectangle tiles by simple slides. An irregular quadrilateral can also tile using half-turns. This suggests that having two parallel pairs is sufficient for a simple sliding construction, but may be unnecessary for tiling."]);
ask("The kite test","Card 5 is a kite with two pairs of equal adjacent sides of different lengths. Give the number of parallel pairs and the number of tiles at a four-corner junction.","s8TilePatch",[5,0,2,1],[0,4],
  "Check the original tile before looking at the pattern.","The kite on card 5 has no parallel pairs.","A half-turn still matches each side with a copy of itself. Four corners from four copies close the junction.","ordered");
ask("One parallel pair","A claim says a tile must be a parallelogram to work. Which tile supplies a counterexample in the half-turn construction?","s8TilePatch",[6,0,2,1],"A trapezium with one parallel pair",
  "The example must tile and must fail the parallelogram test.","Every rectangle and every rhombus already has two parallel pairs.","Card 6 tiles by half-turns with only one parallel pair, so it disproves the claim.",["A rectangle","A rhombus","A trapezium with one parallel pair"]);
ask("A special family","A parallelogram is turned 180° about its own diagonal intersection. Which outline do you see?","s8TurnTile",[4,0,180,2],"The original outline",
  "Compare the diagonal pivot with the midpoint of an edge. Which turn exchanges opposite corners?","The diagonals bisect each other. A half-turn about their intersection exchanges both pairs of opposite vertices.","The tile fits its own outline. For a parallelogram the neighbouring half-turned copy can also be made by a slide.",["The original outline","An outline twice as large","A triangle"]);
ask("Which condition matters?","The four sides of card 8 have different lengths. Why can it still cover an entire plane with copies?","s8TilePatch",[8,0,3,0],"Each edge can meet its own turned copy",
  "Look at one internal join from end to end.","The two sides at a join are copies of the same edge. They have equal lengths regardless of the other edges.","Half-turns therefore match all edges. One of each corner closes each four-tile junction.",["All sides become equal when turned","All angles become right angles","Each edge can meet its own turned copy"]);

section("Explain why it continues",reader,13,[16,17,18,19],"Label a patch and trace two successive half-turns. Use a slide to extend a row, then a second slide to start the next row. Check edges as well as angles.",
  ["A repeat along a diagonal","Turn a tile about the midpoint of AB. Next turn the new tile about the midpoint of its copy of BC. The second tile has the original orientation. Its C is now at the first A. This gives a slide from C to A. Repeating two turns in another direction gives a slide along the other diagonal."]);
ask("Two moves","Apply two half-turns about successive edge midpoints. Give the total angle turned in degrees, then the number of quarter-turns equivalent to that total.","s8TurnTile",[8,1,180,1],[360,4],
  "Keep the same turning direction both times.","Two turns of 180° total 360°.","That is four quarter-turns. The tile faces its original way again, usually in a new position.","ordered");
ask("Locate the repeated copy","The first turn exchanges A and B. The second exchanges B and C on that turned copy. Which corner of the second copy is now at the very first A?","s8TilePatch",[8,0,2,1],"C",
  "At the first A, identify which letter appears after the first turn.","After turning across AB, the new B is at the original A.","Turning across that copy’s BC sends its C to this B position. C now occupies the first A.",["A","B","C","D"]);
ask("A proof with two parts","Which argument checks both the sides and the corners of the repeating construction?","s8TilePatch",[8,1,3,0],"Half-turns match whole edges and four different corner labels give 360°",
  "A point can have a correct angle total while lengths along a join still fail to match.","A half-turn exchanges the endpoints and puts each convex copy across its edge. At every junction the corner labels are A, B, C and D.","Their sum is 360°. Repeating the pair by the two diagonal slides keeps the joins and junctions matched.",["Four copies have the same area","All four sides look almost equal","Half-turns match whole edges and four different corner labels give 360°"]);
ask("A faulty pattern","A drawing uses corners measuring 81°, 101°, 83° and 92° at a junction. Is there a gap or an overlap, and what is its size?","s8TilePatch",[8,0,2,1],"A gap of 3°",
  "Compare the four measurements with one full turn.","The angles add to ~81°+101°+83°+92°=357°~.","The 3° shortfall leaves a gap. Recheck the tracing and labels.",["A gap of 3°","An overlap of 3°","A gap of 7°","No gap or overlap"]);

section("Present and challenge",reader,7,[20,21],"Exchange labelled patches. Ask a partner to point out a matched edge, an interior junction and two repeat directions. Record a correction or a stronger explanation.",
  ["A useful challenge","A drawing with six tiles gives evidence for one example. For a general argument, identify where the edge exchange and the 360° angle sum arise for any convex quadrilateral."]);
ask("What does the picture prove?","A partner has tested all eight cards. Which extra step supports a claim for every convex quadrilateral?","s8TilePatch",[8,0,4,0],"Explain the construction for an arbitrary convex tile",
  "A larger sample still tests selected examples.","The midpoint construction works because the copies are congruent. The angle sum follows by splitting the quadrilateral into two triangles.","These facts hold for any convex quadrilateral. They support the repeat argument beyond the cards.",["Take one more screenshot","Explain the construction for an arbitrary convex tile","Draw the same tile in a different colour"]);
ask("Prepare a sample panel","A sample panel has seven rows of five pairs. One tile in each pair is shaded. Give the number of tiles in total and the number of shaded tiles.","s8TilePatch",[6,0,4,0],[70,35],
  "Use the pattern to identify the repeating pair. Extend it on paper.","Seven rows of five pairs give 35 pairs.","Two tiles in each pair give 70 tiles, with 35 shaded.","ordered");

section("Exit · reconstruct the argument",reader,6,[22,23,24],"Test a new pivot, complete a junction and identify a condition the construction does not need.");
ask("Exit · a different edge","A tile is turned 180° about the midpoint of DA. Which corner of the new tile lands at the old D?","s8TurnTile",[6,3,180,1],"A",
  "Write the two endpoint letters beside the pivot.","The midpoint is equally far from D and A.","The half-turn swaps them, so A lands on D.",["A","B","C","D"]);
ask("Exit · a new gap","The corners at one junction measure 78°, 124°, 91° and x°. Find x for a complete turn.","s8TilePatch",[6,0,2,0],67,
  "Subtract the three known angles from 360°.","~78+124+91=293~.","The missing angle is ~360°-293°=67°~.");
ask("Exit · a general conclusion","Which property is unnecessary for the half-turn construction with a convex quadrilateral?","s8TilePatch",[8,0,3,0],"Equal lengths on all four sides",
  "Compare the irregular tile with the square.","The construction needs congruent copies with complete joins and a full turn at each interior junction.","Equal lengths on the four different sides are unnecessary. Each edge matches a copy of itself.",["Equal lengths on all four sides","A full turn at each interior junction","A whole-edge match at each join"]);

export const tileProject8Deck=assemble(lowerLessons[128],groups,cards,{model:"s8TurnTile",seed:[8,0,0,1]},{
  hook:"A tile has no right angles, no parallel sides and no equal sides. Can copies of that single shape cover a floor? Find a construction and convince a sceptical partner.",
  objective:"Construct a tessellation from a convex quadrilateral. Use family properties, midpoint half-turns and the angle sum to justify the repeat.",
  success:"I can draw a labelled patch, show why its edges and angles match and explain how to repeat it in two directions.",
  codes:"8Gg.01",
  homework:"Design your own convex quadrilateral, record its properties and trace at least twelve copies. Mark a four-corner junction and two repeat directions. Explain why the construction still works after moving one vertex while keeping the tile convex.",
  examples,notes:[
    ["Tile","Work with congruent copies and keep the letters on their original corners."],
    ["Join","Turn a copy 180° about the midpoint of a shared side. The endpoints exchange and the copy lies across the edge."],
    ["Corner","One of each angle meets at an interior junction. Two triangles give ~A+B+C+D=360°~."],
    ["Repeat","Two consecutive half-turns restore orientation. Slide the pair along the two diagonal directions to repeat it."],
    ["Evidence","Check that every edge matches and each junction closes. The argument uses no special parallel or equal sides."]
  ]
});
