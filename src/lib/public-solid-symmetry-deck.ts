import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const solid="geometry-solid-symmetry",vocab="geometry-solids-circle-terms",flat="geometry-plane-symmetry";

section("Test a plane of symmetry",solid,7,[1,2,3],"A mirror plane reflects every point of a solid onto the solid. Matching the volumes on either side is only a first check. Drag the model to inspect the same plane from several viewpoints.",
  ["A central cut","A rectangular brick has height 8 cm. Its horizontal plane at 4 cm exchanges the top and bottom faces. A layer 1 cm below the plane reflects to the identical layer 1 cm above it."]);
ask("Matching layers","A solid rectangular block stands 12 cm tall. Give the height of its horizontal mirror plane above the base, then the height of the image of a point 2 cm above the base. Give both in cm.",
  "ssPlane",[1,1,0,25,1],[6,10],"The top and bottom faces must be exchanged. Measure both point heights from the same base.",
  "The mirror is 12 ÷ 2 = 6 cm above the base. The point is 4 cm below it.",
  "Its image lies 4 cm above that plane, at 6 + 4 = 10 cm.","ordered");
ask("Shift the plane","A trial plane is parallel to two opposite faces of a cuboid. It is 3 cm from one face and 5 cm from the other. How far must it move to become a mirror, and how far will it then be from each face? Give both distances in cm.",
  "ssPlane",[1,2,0.15,35,1],[1,4],"Slide the trial back to the centre. Half the difference gives the movement.",
  "The faces are 8 cm apart. The central plane is 4 cm from each face.",
  "The plane moves 4 − 3 = 1 cm towards the more distant face. The new distance is 4 cm.","ordered");
ask("Reject a false mirror","A right square pyramid stands on its base. Select every plane that reflects it onto itself.",
  "ssPlane",[7,1,0,28,1],"Through apex and a base diagonal|Through apex and midpoints of opposite base sides","A valid plane must fix the apex and reflect the base square onto itself.",
  "A horizontal slice cannot send the base to a single point. A plane along one side face places the entire interior on one side.",
  "Each diagonal or opposite-midpoint line on the base extends to a mirror plane through the apex.",
  ["Horizontal through half the height","Through apex and a base diagonal","Along one sloping face","Through apex and midpoints of opposite base sides"]);

section("Change the dimensions of a block",vocab,8,[4,5,6],"Count distinct planes by grouping them. Opposite faces may be swapped only if the rest of the solid also matches.",
  ["A square footprint","A square has two diagonal mirrors and two through opposite side midpoints. Extend each up the whole height of a right prism. Every horizontal layer then reflects onto itself."]);
ask("Three unequal lengths","A cuboid measures 8 cm by 5 cm by 3 cm, with height 3 cm. Give the number of vertical mirror planes, then the total number of mirror planes.",
  "ssPlane",[1,3,0,15,1],[2,3],"Try reflections in planes parallel to pairs of opposite faces. Check the proposed diagonal plane too.",
  "The non-square rectangle has two mirrors, giving two vertical planes. The unequal dimensions cannot swap.",
  "Add one horizontal plane halfway up. There are three in total.","ordered");
ask("A square column","A right prism has a 4 cm square base and a height of 9 cm. Give the number of vertical mirrors through opposite base vertices and then the total number of mirror planes.",
  "ssPlane",[2,3,0,18,1],[2,5],"Count both types of base mirror. Decide whether the top and bottom can be exchanged.",
  "Two diagonal planes contain opposite base vertices. Two more vertical planes contain opposite side midpoints.",
  "The horizontal middle plane works too, giving 2 + 2 + 1 = 5. The height differs from the base side.","ordered");
ask("All three lengths equal","For a cube, give the number of mirror planes parallel to a face, the number through opposite parallel edges and the total.",
  "ssPlane",[3,6,0,32,1],[3,6,9],"Inspect all nine trials at zero offset. Pair the twelve edges with their opposite parallel edges.",
  "There is one middle plane for each of the three pairs of opposite faces.",
  "The twelve edges give six distinct opposite-edge pairs. Their six planes give 3 + 6 = 9 in all.","ordered");

section("Extend a mirror through a prism",flat,9,[7,8,9,10],"For a right prism, extend every mirror of its end polygon along the length. A plane halfway between congruent ends exchanges the ends.",
  ["A prism with scalene ends","A scalene triangle has no mirror line. A right prism with those ends has no mirror running along it, but reflection halfway between the two triangles exchanges them. It has one mirror plane."]);
ask("Three-sided ends","For a right prism with equilateral triangular ends, give the number of planes containing the line joining the end centres and then the total number of mirrors.",
  "ssPlane",[4,2,0,37,1],[3,4],"Each vertex of an equilateral triangle defines one mirror through the midpoint of the opposite side.",
  "Three such lines extend to three planes containing the central line.",
  "The middle plane adds one more, giving four in total.","ordered");
ask("Five-sided ends","A right prism stands on a regular pentagon. Give the number of mirror planes perpendicular to its base, then the number parallel to that base.",
  "ssPlane",[5,5,0,25,1],[5,1],"Use the five vertex-to-midpoint mirrors.",
  "Each of the five mirrors in the pentagon gives one perpendicular plane.",
  "Only one parallel plane can exchange the end faces, the one halfway up.","ordered");
ask("Six-sided ends","A right prism has regular hexagonal ends. Give the number of mirror planes through opposite vertices of the lower base, then the number through opposite side midpoints of that base, then the total including the middle plane.",
  "ssPlane",[6,2,0,24,1],[3,3,7],"There are six vertices and six sides. Pair opposites before counting.",
  "The hexagon supplies three vertex-pair and three midpoint-pair mirrors.",
  "Adding the plane midway between the ends gives 3 + 3 + 1 = 7.","ordered");
ask("Recover the base","A right prism has a regular polygon base with more than four sides and exactly seven mirror planes. Give the number of sides of its base and the number of rectangular side faces.",
  "ssPlane",[6,1,0,5,1],[6,6],"Remove the one plane parallel to a base before counting its mirror lines.",
  "There are six remaining planes. A regular polygon with six mirrors is a hexagon.",
  "Each edge of the base produces one rectangular side face, so there are six.","ordered");

section("Pyramids and round solids",solid,6,[11,12,13],"An apex must stay fixed. For a circular base every diameter defines a possible vertical mirror, so the number can be infinite.",
  ["Compare a roof with a column","A right pyramid on a regular octagon has eight mirror planes through its apex. A right prism on that octagon has the same eight vertical planes and one extra plane exchanging its ends."]);
ask("Square roof","A right square pyramid stands on its base. Give the number of vertical mirrors and then the number of horizontal mirrors.",
  "ssPlane",[7,4,0,50,1],[4,0],"Determine what a reflection would have to do to the apex.",
  "Each of the four mirror lines of the square produces a plane through the apex.",
  "A horizontal plane cannot exchange the base with the apex. No such mirror exists.","ordered");
ask("Change the top","A right pentagonal prism and a right pentagonal pyramid have congruent regular bases. Give the total number of mirror planes for the prism, then for the pyramid.",
  "ssPlane",[8,2,0,30,1],[6,5],"Both solids inherit five mirrors from the base. Only one can exchange its ends.",
  "The prism has five vertical mirrors and one horizontal mirror.",
  "The pyramid has five mirrors through its apex, giving counts 6 and 5.","ordered");
ask("Round columns and cones","A right circular cylinder and a right circular cone stand on horizontal bases. Both have infinitely many vertical mirror planes. Give the number of horizontal mirrors for the cylinder and then the cone.",
  "ssPlane",[9,1,0,42,1],[1,0],"Switch between solids 9 and 10. Consider what lies at each end.",
  "The cylinder has equal ends. The plane halfway between them is its only horizontal mirror.",
  "The cone has a vertex at one end and a circular face at the other, so it has no horizontal mirror.","ordered");

section("Specify an axis",solid,9,[14,15,16,17],"The rotational order of a solid depends on the chosen line. Leave the axis fixed. Use the solid turn to move the object and drag only to change the view.",
  ["Through the ends","A right regular hexagonal prism rotates about the line joining the centres of its ends. The hexagon matches every 60°. Every layer does the same, giving order 6."]);
ask("Turn a cube on a face","A cube rotates about the line through the centres of two opposite faces. Give all matching angles greater than 0° and less than 360°, in degrees and in any order.",
  "ssRotate",[3,1,45,30,1],[90,180,270],"Look along the rotation axis at the square end. The tracking dot is not part of the solid.",
  "The square matches every quarter-turn. Every layer parallel to that square matches too.",
  "Excluding 0° and 360° leaves 90°, 180° and 270°.");
ask("Through opposite corners","A cube turns about a body diagonal joining opposite vertices. Give the first positive matching angle in degrees, then the order.",
  "ssRotate",[3,3,90,30,1],[120,3],"Trace the three edges meeting at the upper fixed corner.",
  "The three identical edge directions around that diagonal are equally spaced. A third of a turn cycles them.",
  "The first match is 360° ÷ 3 = 120°. This axis gives order 3.","ordered");
ask("Through edge midpoints","A cube turns about a line joining midpoints of opposite parallel edges. Give the first positive matching angle in degrees, then the order.",
  "ssRotate",[3,4,90,22,1],[180,2],"Look along the axis at the two ends of one fixed edge.",
  "The endpoints of that edge can swap in a half-turn. A smaller turn cannot map that edge back onto itself.",
  "The entire cube matches after 180° and 360°, giving order 2.","ordered");
ask("How many cube axes?","Count the different axes of a cube that join opposite face centres, opposite vertices and opposite edge midpoints, in that order. Count a line only once.",
  "ssRotate",[3,3,120,45,1],[3,4,6],"Six faces, eight vertices and twelve edges must each be paired.",
  "The face centres yield 6 ÷ 2 = 3 axes. The corners yield 8 ÷ 2 = 4.",
  "The edge midpoints give 12 ÷ 2 = 6 further axes.","ordered");

section("Read the end view",flat,8,[18,19,20,21],"Imagine looking along the central axis. For a right prism or a right regular pyramid the first repeat around that axis follows the symmetry of the base.",
  ["Check every layer","In a right square pyramid all sections parallel to its base are squares with the same centre line. A quarter-turn about that line matches each layer, including the apex."]);
ask("A triangular light fitting","A right prism has equilateral triangular ends. About the line through their centres, give the smallest positive matching angle in degrees and its order.",
  "ssRotate",[4,1,60,26,1],[120,3],"Think of the three vertices cycling.",
  "The base first matches after 360° ÷ 3 = 120°.",
  "Every layer matches after 120°, 240° and 360°. The order is 3.","ordered");
ask("Two views of a pentagonal prism","For a right regular pentagonal prism, give the order around the line joining base centres, then the order around a horizontal mid-height axis parallel to a base mirror line.",
  "ssRotate",[5,2,180,42,1],[5,2],"Try Axis 1, then Axis 2. A half-turn about the second axis interchanges the ends.",
  "About the central line a 72° turn sends each vertex to the next, giving order 5.",
  "About the second line a half-turn reflects the pentagon in its mirror direction and swaps the ends. Only 180° and 360° work.","ordered");
ask("Square column or block?","About the vertical line through base centres, give the order for a square prism, then for a cuboid with all three lengths different.",
  "ssRotate",[2,1,90,21,1],[4,2],"Change Solid from 2 to 1 at a 90° turn.",
  "The square first matches at 90°, giving order 4.",
  "An unequal rectangle needs a half-turn, giving order 2.","ordered");
ask("Five slopes on a roof","A regular pentagonal pyramid turns around the line through the apex and the centre of its base. Give the smallest positive matching angle and the third positive matching angle, in degrees.",
  "ssRotate",[8,1,72,33,1],[72,216],"Check how many equal faces surround the axis.",
  "There are five sloping faces, each moving onto the next. The first angle is 360° ÷ 5 = 72°.",
  "Three such turns total 216°.","ordered");

section("Continuous turns and limits",solid,7,[22,23,24],"A circular cross-section matches at any angle about its centre. There is no first positive matching angle for continuous rotational symmetry.",
  ["The sideways test","A cylinder tips end over end about a horizontal diameter halfway up. Only a half-turn or full turn matches the circular ends. The infinite order about its length does not apply to this axis."]);
ask("Test three angles","A right circular cylinder and a right circular cone each rotate about their own vertical central axis. At 17°, 121° and 301°, how many of these three tests give a match for the cylinder, then for the cone?",
  "ssRotate",[10,1,17,28,1],[3,3],"Think of horizontal circular sections. Ignore the guide dot and the fine lines of the drawing.",
  "Each horizontal circle matches at every angle. The cone’s apex remains fixed.",
  "All three angles work for each solid. There are infinitely many matching angles in total.","ordered");
ask("Tip the solids","Rotate each solid through one complete turn about a horizontal line halfway up through its central axis. Give the rotational order of the right circular cylinder, then of the right circular cone.",
  "ssRotate",[10,2,180,34,1],[2,1],"Switch from cone to cylinder without changing the axis. Watch the top and bottom.",
  "A half-turn exchanges the cylinder ends, giving order 2.",
  "The cone’s apex would move to the base. Only the complete turn works, giving order 1.","ordered");
ask("Change just the axis","A right square pyramid stands on its base. Give its order about the vertical line through its apex and the base centre, then its order about a horizontal line through the central axis at half height.",
  "ssRotate",[7,2,180,15,1],[4,1],"Only one line keeps the top vertex fixed for every turn.",
  "The vertical axis allows four matching quarter-turn positions.",
  "About the horizontal axis, any non-full turn moves the apex away from its unique position. The order is 1.","ordered");

section("Independent check",solid,6,[25,26,27],"Decide whether a question asks for planes, axes, order or an angle.");
ask("Exit · two counts","A right prism with a regular hexagonal base stands upright. Give the total number of mirror planes, then the rotational order around its vertical central axis.",
  "ssPlane",[6,4,0,34,1],[7,6],"The plane midway between the ends changes just one count.",
  "The base supplies six mirrors and the prism adds the middle plane, giving seven.",
  "The end polygon matches every 60° around the central axis, giving order 6.","ordered");
ask("Exit · compare two lines","For a cube, give the first positive matching angle about a body diagonal and then the first about a line joining opposite face centres, in degrees.",
  "ssRotate",[3,3,120,0,1],[120,90],"Compare the three edges around a corner with the four sides around a face centre.",
  "A body diagonal has order 3, so the angle is 360° ÷ 3 = 120°.",
  "The face-centre line has order 4, giving 90°.","ordered");
ask("Exit · prism to pyramid","A right regular pentagonal prism is replaced by a right regular pentagonal pyramid on the same base. How many mirror planes are lost? What is the pyramid’s order about its vertical central axis?",
  "ssRotate",[8,1,144,25,1],[1,5],"The new apex stops the top and bottom exchanging places.",
  "Six planes reduce to five because the horizontal one is lost.",
  "The five equal sides still repeat about the central axis. The answers are 1 and 5.","ordered");

export const solidSymmetryDeck=assemble(course[107],groups,cards,{model:"ssPlane",seed:[3,7,0,31,1]},{
  hook:"How can one cube have rotational orders 2, 3 and 4?",
  objective:"Identify mirror planes and determine rotational order about a specified axis of a solid.",
  success:"I can name the axis or plane, explain which parts exchange positions and distinguish discrete matches from continuous symmetry.",
  codes:"Extended · E4.5 · C4.1 / E4.1 · C4.5 as a base-shape check",
  homework:"Sketch a cube. Use a separate copy for a face-centre axis, a body diagonal and an opposite-edge axis. Label each first matching angle. Compare all mirror planes of a square prism and a square pyramid.",
  examples,notes:[
    ["Plane","A reflection pairs points at equal perpendicular distances and fixes every point on the plane. A cut into equal volumes can still fail this test."],
    ["Prisms","Base mirrors extend along the prism. Add the plane halfway between its ends. Check for extra planes when equal dimensions allow faces to exchange roles."],
    ["Pyramids","For a right regular pyramid with a unique apex, each base mirror and the apex give a mirror plane. A plane halfway up cannot exchange unlike ends."],
    ["Turn","Specify a line. For a finite order, divide 360° by the first positive matching angle. Counting axes is a separate question."],
    ["Round solids","A right circular cylinder and cone have infinitely many planes through their central axes. Only the cylinder has an extra horizontal plane. The models use sample planes and fine facets for curved surfaces."]
  ]
});
