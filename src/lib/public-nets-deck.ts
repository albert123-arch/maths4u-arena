import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {NetsModel} from "./public-nets-tools";

const {groups,cards,examples,section,ask}=lessonCards<NetsModel>();
const count="netCount",hinge="netHinge";
const terms="geometry-solids-circle-terms",draw="geometry-geometrical-constructions",net="geometry-nets-of-solids";

section("Look behind a face",terms,14,[1,2,3],"Sketch the hidden edges as broken lines. Turn each solid, compare with your drawing and explain how a shared edge is counted.",
  ["Start from one end","A triangular prism has two matching triangular ends and three connecting faces. Mark three edges around each end and three links between them. There are 5 faces, 9 edges and 6 vertices."]);
ask("Pentagon to pentagon","Sketch a right prism with pentagonal ends. Number the corners on each end and pair corresponding vertices. Enter the numbers of faces, edges and vertices, in that order.",count,[5,0,24],[7,15,10],
  "Make separate tallies for the two ends and the strip between them.","There are 2 pentagons and 5 rectangles. Two rings of 5 edges and 5 joining edges give 15 edges.",
  "Each end contributes 5 vertices. The counts are 7, 15 and 10. Check that 7 − 15 + 10 = 2.","ordered");
ask("A single apex","Draw a hexagonal pyramid. Shade the base and draw each edge to the apex, including hidden edges. Select every true statement.",count,[6,1,35],"Six triangular faces|Twelve edges|Seven vertices",
  "The triangular sides share a single point.","The six base edges each support one triangle. There are 6 base edges and 6 rising edges.",
  "Six base vertices and the apex make 7 vertices. The hexagonal base brings the total number of faces to 7.",
  ["Six triangular faces","Six faces in total","Twelve edges","Seven vertices","Two hexagonal ends"]);
ask("Design the sleeve","A right prism has 24 edges. Its regular base has side 2 cm and the prism is 5 cm long. Sketch a net with the rectangular faces in one straight strip. Enter the number of rectangles, their combined strip length in cm and the strip area in cm².",count,[4,0,15],[8,16,80],
  "For every side of the base there are three edges on the prism. Try Next base to test this.","Divide 24 by 3. The base is an octagon, with 8 rectangles in the strip. Each contributes 2 cm to its length.",
  "The strip is 16 cm by 5 cm, so it covers 80 cm². Attach one octagon at each long side of the strip to complete the net.","ordered");

section("Will the box close?",draw,15,[4,5,6],"Draw the three layouts on squared paper. Predict opposite faces and locate an overlap before folding.",
  ["Label the belt","In the flat net the letters A, B, C and D run from left to right. The strip wraps round four walls. The free ends A and D meet, and faces two positions apart become opposite."]);
ask("First layout","Draw four squares of side 2 cm in a row labelled A, B, C, D. Add E above B and F below B. Predict all opposite pairs. Fold to 90° and turn to check. Which pairs are opposite?",hinge,[1,0,0,2],"A and C|B and D|E and F",
  "Keep B as the front of the box.","A and C wrap to the left and right. D folds round the back, opposite B.",
  "E closes the top and F closes the bottom. Each face has just one opposite.",["A and D","A and C","B and D","B and E","E and F"]);
ask("Move the last flap","Copy the row A B C D with E above B. Draw F in each of the three positions shown by the layout buttons, one layout per sketch. Which positions give a closed cube without overlap?",hinge,[2,0,0,6],"Below B|Below D",
  "Trace the upper and lower edges of the row as it forms four walls.","E already covers the top. A square below B or below D closes the missing bottom.",
  "A square above D covers the top again. Two squares overlap and the bottom stays open.",["Below B","Below D","Above D"]);
ask("Glue budget","In the first layout, each of the six squares has side 3 cm. Keep every shared edge of the flat net as a hinge. Mark the pairs of free edges that meet. Give the number of hinges, the number of seams to tape and the total length of tape in cm if each seam is taped once.",hinge,[1,45,15,1],[5,7,21],
  "A closed cube has 12 edges. Some are already connected.","The row has 3 hinges. The top and bottom flaps add 2, making 5. The other 12 − 5 = 7 edges are seams.",
  "The 14 free edges of the flat net pair up. Seven lengths of 3 cm require 21 cm of tape.","ordered");

section("Match an edge and a vertex",net,20,[7,8,9],"Use the names top, left, right and bottom as they appear on the original flat drawing. Mark matching points before turning the model.",
  ["Two squares can meet along a third edge","With E above B and F below B, follow the top edge of C as C becomes the right wall. That edge touches the right edge of E. Both line segments represent the same edge on the closed box."]);
ask("Two marks on the lid","Draw A B C D in a row, E above B and F below B. Mark the top edge of E with a thick line and put a dot at its top left corner. Which edge of the flat net will meet the entire thick line?",hinge,[1,0,0,5],"Top of D",
  "The lower edge of E is attached to the front wall B. Where does the far edge reach?","D becomes the back wall. E folds away from B across the top.",
  "The far edge of E meets the top of D. The dot reaches the top right of D, reversing the endpoints.",["Top of A","Top of B","Bottom of D","Top of D"]);
ask("Three copies of one corner","In the layout A B C D with E above B and F below B, mark the top left corner of A. Select all other corners that meet this point. Use the labels on the flat drawing.",hinge,[1,0,0,1],"D top right|E top left",
  "Follow the left seam of A up to the lid.","The left edge of A meets the right edge of D. Their top ends are A top left and D top right.",
  "The left edge of E meets the top of A. Its top left completes this cube vertex. Exactly three faces meet there.",
  ["D top left","D top right","E top left","E bottom left","F bottom right"]);
ask("Turn the base around","Draw A B C D with E above B. Mark the top left corner of F when F lies below B. Now redraw F below D, keeping a dot at its own top left. Which corners meet the dot in this second layout? Explain the change on your sketch.",hinge,[2,0,0,6],"C bottom right|D bottom left",
  "First locate the hinge of F in the second layout.","The top of F is joined to the bottom of D. Its top left is already the bottom left of D.",
  "D is immediately to the right of C. The same point is C bottom right. In the first layout it belonged to A and B instead.",
  ["A bottom right","B bottom left","C bottom right","D bottom left","D bottom right"]);

section("Exit check",net,11,[10,11,12],"Draw and explain each answer independently. Fold only after recording your predictions.");
ask("Exit · change the base","A pyramid has a seven-sided base. Sketch the base and the edges to the apex. Give its numbers of faces, edges and vertices, in order.",count,[7,1,18],[8,14,8],
  "One triangular side rises from each base edge.","The base and 7 triangles give 8 faces. Seven base edges and 7 sloping edges make 14 edges.",
  "The 7 base corners and one apex give 8 vertices.","ordered");
ask("Exit · diagnose a net","Draw A B C D in a row with E above B and F above D. Which two faces try to cover the same side of the cube?",hinge,[3,0,0,5],"E and F",
  "Trace both flaps as the four walls close.","Both flaps are on the upper rim of the strip.","Both fold over the top. E and F coincide, leaving the base open.",["A and D","B and D","C and E","E and F"]);
ask("Exit · match the seam","Draw the row A B C D with E above B and F below D. Identify the partner of the top edge of A, using names on the flat net.",hinge,[2,0,0,1],"Left edge of E",
  "B is the front and A folds to the left.","E is attached to the top of B. Its left edge runs along the top of the left wall.",
  "The left edge of E therefore meets the top edge of A.",["Left edge of E","Right edge of E","Top edge of D","Bottom edge of F"]);

export const netsDeck=assemble(course[38],groups,cards,{model:"netHinge",seed:[3,45,25,6]},{
  hook:"Six connected squares can still leave a hole. Can you tell which two squares will reach the same side before the last fold?",
  objective:"Sketch and interpret prisms and pyramids, draw a working cube net and trace which edges and vertices meet.",
  success:"I can count hidden edges, identify a face that overlaps and justify a seam by following its endpoints on a flat drawing.",
  codes:"C4.1 / E4.1 · C4.2 / E4.2",
  homework:"Design a different cube net using 3 cm squares. Add matching symbols on every pair of edges to be joined. Predict the three faces at one corner, then cut out a paper copy and verify your prediction.",
  examples,
  notes:[
    ["Face, edge, vertex","A polyhedron has flat polygonal faces. Two faces meet at an edge. Edges meet at a vertex. Include the back of a solid when counting."],
    ["Prism","A prism has two parallel congruent polygonal ends. In a right prism the joining faces are rectangles. An n-sided base gives ~n+2~ faces, ~3n~ edges and ~2n~ vertices."],
    ["Pyramid","One polygonal base joins an apex through triangular faces. An n-sided base gives ~n+1~ faces, ~2n~ edges and ~n+1~ vertices."],
    ["Net","A net folds to cover every face exactly once. A hinge is an edge already shared on paper. The other edges pair up as the solid closes."],
    ["Corner marks","Name each edge and corner on the original flat drawing. A dot travels with its face, even if that face turns upside down. Three squares meet at every vertex of a cube."]
  ]
});
