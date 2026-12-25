import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-surface-symmetry";

const plane="ssPlane",build="s9BlockMirror";
const verdict=["Yes","No"];
section("Look for a reflected partner",reader,14,[1,2,4,5,6,7],
  "A plane of symmetry is a flat mirror that reflects the whole solid onto itself. Points on it stay fixed. Other points occur in pairs at equal perpendicular distances on opposite sides. Equal volume alone is insufficient. Turn the solid to inspect the back. All shapes here are unmarked and right prisms stand on their bases.",
  ["A rejected slice","A plane parallel to an end of a 12 cm prism, 4 cm from one end, leaves 8 cm at the other side. It cannot exchange those ends by reflection. Sliding it to 6 cm gives a mirror plane."]);
ask("A mirror test","Which single test establishes that a proposed plane is a mirror plane of a solid?",plane,[1,1,0.15,30,0],"Every point reflects onto the solid and the whole solid matches",
  "Think of points at equal perpendicular distances on opposite sides.","A cut can split a solid into equal volumes without matching the shapes by reflection.","Check that the entire reflection occupies exactly the original solid. Moving the camera alone cannot change the result.",["It passes through one vertex","The two volumes agree","The cut looks rectangular","Every point reflects onto the solid and the whole solid matches"]);
ask("A · Three unequal edges","A cuboid measures 7 cm by 5 cm by 3 cm. How many mirror planes are parallel to a pair of opposite faces?",plane,[1,1,0,22,0],3,
  "Name each pair of parallel faces once.","Each of the three pairs of opposite faces can exchange places across its middle plane.","There are three such planes. Each is parallel to its own pair of faces.");
ask("A · A diagonal proposal","For the same 7 by 5 by 3 cuboid, a vertical plane passes through the centre of its 7 by 5 base at 45° to the long edges. Can it be a mirror plane?",plane,[1,3,0,36,1],"No",
  "Compare the short and long dimensions under the proposed reflection.","That 45° mirror would have to exchange the width and depth directions, with extents 7 and 5. These are unequal.","The base cannot match. Only the three central face-parallel mirrors survive.",verdict);
ask("B · A square base","A right prism has a horizontal 4 cm square base and height 9 cm. How many vertical mirror planes does it have?",plane,[2,3,0,27,0],4,
  "Trace the line of each mirror in the base.","The square has two mirrors through opposite edge midpoints and two along the diagonals.","Each line extends through the full height, giving four planes.");
ask("B · Complete the count","How many mirror planes in total does a right prism of dimensions 4 cm by 4 cm by 9 cm have? Name one that was missing from the vertical list.",plane,[2,1,0,39,0],5,
  "A further plane can exchange the bases.","The plane halfway up is parallel to the square faces. It swaps equal cross-sections.","This adds one to the four vertical planes. The unequal height rules out further exchanges with the base dimensions.");
ask("C · Diagonal families","A cube has three mirror planes parallel to faces. How many other mirror planes are there? Group them by the pair of parallel faces they cut along diagonals.",plane,[3,6,0,32,0],6,
  "Choose one of the three pairs of opposite faces.","Either diagonal on the first face pairs with the corresponding parallel diagonal on the other.","There are two choices for each of three directions. That gives six more planes.");
ask("C · Total for a cube","Give the total number of distinct planes of symmetry of a cube. Turn a diagonal section and explain why counting its two viewing directions twice would be wrong.",plane,[3,8,0,26,1],9,
  "Count the actual planes rather than the views.","There are three central face-parallel planes and six diagonal planes.","The total is nine. Switching viewing sides leaves the same plane in space.");

section("Prisms, points and curves",reader,12,[8,9,10,11,12,13],
  "First locate the axis joining the centres of the bases, or joining the apex to the centre of the base. A mirror line in the base often extends along this axis. Test any additional crosswise plane against the two ends.",
  ["A regular pentagonal prism","Each of the five reflection lines of the pentagon extends through the length. One extra plane exchanges the matching ends. This gives six mirrors. A regular pentagonal pyramid loses the extra plane because its ends differ."]);
ask("D · Triangle to solid","A right prism stands on an equilateral triangular base. How many vertical mirror planes pass along its length?",plane,[4,2,0,27,0],3,
  "Which line through each corner reflects the triangle onto itself?","A line from a vertex to the midpoint of the opposite side is a mirror.","The three vertices give three distinct lines and hence three vertical planes.");
ask("D · Exchange the triangles","How many planes of symmetry does an equilateral triangular right prism have altogether?",plane,[4,1,0,24,0],4,
  "Can a plane parallel to both triangular ends work?","The plane halfway between them exchanges the two triangles. A triangular face cannot be reflected onto a rectangular side.","One crosswise and three lengthwise planes give four.");
ask("E · Square pyramid","A pyramid has a square horizontal base and an apex directly above its centre. How many planes of symmetry pass through the apex?",plane,[7,3,0,38,0],4,
  "Consider the four reflection lines of the square.","Each base line and the apex determine one mirror plane.","Two diagonal and two midpoint directions give four mirrors.");
ask("E · Check a cross-section","A horizontal slice halfway up a square pyramid is a square. Does that fact make this horizontal plane a mirror of the pyramid?",plane,[7,1,0,24,1],"No",
  "Follow the apex under reflection.","A horizontal reflection would take the single apex to a point near the base, and the base square would have to match a square at the top.","The two ends cannot match. The four planes through the apex are the only mirrors.",verdict);
ask("F · A continuous choice","A closed right circular cylinder stands on a circular base. How many mirror planes contain its axis? The model samples a few orientations.",plane,[9,3,0,46,0],"Infinitely many",
  "How many diameters can you draw through the centre?","Every diameter gives a vertical plane through the axis. The circle reflects onto itself in every such diameter.","The choices are continuous. A drawing with a finite number of panels represents a smooth surface.",["Four","Eight","One","Infinitely many"]);
ask("F · Slide the plane","How many horizontal mirror planes does an upright closed right circular cylinder have?",plane,[9,1,0.1,30,1],1,
  "Compare the distances to the two circular ends.","Only the plane exactly halfway between the equal bases exchanges them.","One horizontal plane works. An offset horizontal plane misses the end pairing.");

const plan="Use a full 3 by 3 layer of unit cubes. Rows are read from back to front with the camera at zero. ";
section("Build and break symmetry",reader,15,[14,15,16,17,18],
  "The nine buttons show tower heights. Each tap adds a cube up to height 3, then wraps to 1. Work with unmarked joined cubes. A mirror of these blocks must send every cube centre to another centre in the build. The model tests the three middle planes and the six diagonal directions of the bounding box.",
  ["A raised row","Raise the front row of a 3 by 3 layer by one cube in each stack. The left-right centre plane preserves the row. The front-back plane sends all three extra cubes to empty positions. The horizontal plane fails because the layers differ."]);
ask("Construct five mirrors",plan+"Leave every column at height 1. How many mirrors of the flat slab cut its square top along a line of symmetry?",build,[1,4,28,0],4,
  "Read the top as an unmarked square.","Two perpendicular centre lines and two diagonals are reflection lines.","They give four vertical planes. The extra horizontal plane takes the complete count to five.");
ask("Build a complete cube",plan+"How many more unit cubes must be added to make a solid cube of edge 3? Confirm the change from five to nine mirror planes.",build,[1,3,32,0],18,
  "The original slab is one of three equal layers.","A complete cube has 27 unit cubes. Nine are already present.","Add 18 cubes. The new equality of height, width and depth permits four additional inclined mirrors.");
ask("A tower in the centre",plan+"Add one cube above the centre cell. How many planes of symmetry does the new solid have? Check the horizontal plane as well.",build,[82,3,30,0],4,
  "The new upper cell lies on every vertical mirror of the square.","All four vertical mirrors survive. The full bottom layer and the one-cube top cannot be exchanged.","No inclined plane can exchange a width of 3 with a height of 2. The total is four.");
ask("A tower in one corner",plan+"Place just one extra cube above the front-right corner. How many mirror planes remain?",build,[6562,5,26,0],1,
  "Which original mirror contains that corner and the centre?","A single extra corner must be fixed in place. The diagonal from that corner through the centre does so.","Only the vertical plane through that diagonal survives. Other vertical planes move the extra cube to an empty position.");
ask("Two opposite towers",plan+"Add one cube to the middle cell of the front edge and one to the middle cell of the back edge. Count all the mirrors.",build,[2191,2,31,0],2,
  "Try the two centre lines of the top plan and then the diagonals.","The left-right plane fixes both extras and the front-back plane exchanges them. A diagonal sends them to unraised cells.","There is no matching upper layer for a horizontal reflection. The two centre planes are the complete list.");

section("Prove the list is complete",reader,13,[19,20,21,22,24],
  "A reflection of an axis-aligned block must match the directions of its outside faces. A grid mirror can reverse one direction, or exchange two directions of equal extent. Test any inclined plane on the side profile. One missing partner is enough to reject it.",
  ["Look end-on","A two-step profile made of three unit squares forms an L. Its mirror is diagonal, even though neither a horizontal nor a vertical mirror works. Extending the profile straight backwards produces an inclined mirror plane."]);
ask("A three-step profile","Build rows of heights 1,1,1 then 2,2,2 then 3,3,3. How many unit cubes are there altogether?",build,[19306,1,22,0],18,
  "Each row has three stacks.","The three rows use 3, 6 and 9 cubes.","There are 18. A plane between left and right halves preserves every row.");
ask("A hidden slope","In the build with three rows at heights 1, 2 and 3 from back to front, look from one side. How many mirrors does the six-square staircase end have?",build,[19306,8,90,1],1,
  "Draw the three rows of squares in the end view. Look for a diagonal of the 3 by 3 bounding square.","The diagonal joining the upper front corner to the lower back corner would interchange occupied and empty corners. Try the other diagonal.","The diagonal from upper back to lower front exchanges the two long outside edges and pairs the six squares. No other line works.");
ask("A second direction","The three-step solid has three identical staircase profiles side by side. How many planes of symmetry does the whole solid have?",build,[19306,8,37,0],2,
  "Count one along the chosen diagonal and one halfway through the repeated profiles.","The inclined plane reflects the entire stair profile. A side-to-side central plane exchanges the two outside profiles.","These two are the complete list. The full rectangular faces along the height and depth can exchange, but neither can match the stair-shaped ends.");
ask("Design with no mirror","The back and middle rows have heights 1,1,1. The front row has heights 1,2,3 from left to right. How many of the nine tested directions are mirrors? Explain using the two differently shaped outside corners.",build,[15310,1,33,0],0,
  "Compare the complete bottom layer with the vertical faces at the front and right.","Only the bottom fills a complete 3 by 3 square. A mirror must preserve that face, so only its four vertical mirror directions are candidates.","The unique highest corner rules out all but its diagonal. That diagonal reflects the neighbouring height 2 to height 1, so none work.");
ask("Restore a square pattern",plan+"Raise all four corners to height 2 and leave the other five stacks at height 1. How many planes work?",build,[7301,4,31,0],4,
  "Locate a partner for every raised corner.","The four vertical mirrors of a square preserve the set of raised corners.","The horizontal plane exchanges unequal layers and the height differs from the two base dimensions. Exactly four planes work.");
ask("A prism and a pyramid","A right prism with regular pentagonal bases and a regular pentagonal pyramid share the same base shape. Give their numbers of mirror planes, prism first. Explain the difference.",plane,[5,1,0,34,1],[6,5],
  "Extend the five lines of symmetry of the pentagon.","Both solids have five mirrors containing the central axis. A pyramid has no mirror exchanging its base with an apex.","The prism also has one midway between its bases. Their totals are six and five.","ordered");

section("Exit check",reader,6,[25,26,27],
  "Describe which part of the solid must remain fixed. Give a reason for each mirror you count and test at least one rejected direction.");
ask("Exit · Change the tip","An upright right circular cone has infinitely many planes through its axis. How many horizontal mirror planes can it have?",plane,[10,1,0,16,1],0,
  "Compare the circular base and the apex.","Any horizontal reflection preserving the cone would have to exchange its highest and lowest levels.","A single point cannot match a disc. There are zero horizontal mirrors.");
ask("Exit · Six-sided ends","Count the planes of symmetry of a right prism with regular hexagonal ends.",plane,[6,7,0,27,0],7,
  "Separate lengthwise planes from the one that exchanges ends.","The hexagon has three lines through opposite vertices and three through opposite edge midpoints.","The six lengthwise mirrors and one halfway plane make seven.");
ask("Exit · A single raised edge",plan+"Put one cube above the middle of the front edge. Give the number of unit cubes and then the number of mirror planes.",build,[2188,1,24,0],[10,1],
  "Draw the top plan and mark the only high stack.","The nine base cubes and the one extra give ten cubes. Only the left-right centre line preserves the raised position.","Its vertical plane works. The two layers are different, so there is no horizontal mirror.","ordered");

export const mirrorPlanes9Deck=assemble(lowerLessons[202],groups,cards,{model:build,seed:[19306,8,35,0]},{
  hook:"A staircase looks uneven from the front. Could it have a mirror that slopes through the steps?",
  objective:"Identify planes of reflection in three dimensions and construct solids with a specified number of mirror planes.",
  success:"I can turn a solid, locate a reflected partner, find a missing plane and show why no other directions work.",
  codes:"9Gg.06",
  homework:"Build three new nine-column solids with exactly zero, one and two mirrors. Record their height plans. Mark the successful planes on sketches, then give a missing reflected partner for one failed direction in each build.",
  examples,notes:[
    ["Mirror plane","Every point on the solid must have a matching reflection. Equal volume by itself cannot prove symmetry."],
    ["Right prism","Test the mirror lines of the end shape and the plane midway along the length. Equal dimensions may introduce extra planes."],
    ["Pyramid","A mirror of a regular square pyramid fixes the apex and cuts the square along a mirror line."],
    ["Cube","Three central face-parallel and six diagonal planes give nine."],
    ["Blocks","Use the top and side plans. Check inclined directions whenever two overall dimensions agree."]
  ]
});
