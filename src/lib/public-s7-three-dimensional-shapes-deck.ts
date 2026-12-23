import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-solids-volume",views="lower-0862-s7-views-surface";

section("Name the solid from clues",reader,10,[1,2,3,4,5,6],"Turn each solid and describe a combination of properties that identifies it. Count a shared edge once, even when both its faces are visible.",
  ["A square end is not enough","A cube and a box measuring 4 cm by 4 cm by 7 cm can both have a square end. Check the other faces. The box has four non-square faces. A cube has six equal square faces."]);
ask("A pair of triangles","A closed solid has two parallel congruent triangular ends and three rectangular faces joining corresponding sides. Which solid is it?","netCount",[3,0,27],"Triangular prism",
  "Look for an identical end opposite the first one.","The triangular ends match. The three rectangles connect their corresponding edges.","The repeated triangular cross-section makes this a triangular prism.",["Triangular pyramid","Triangular prism","Square-based pyramid","Cuboid"]);
ask("One peak","A model has one square face and four triangular faces meeting at a single point above that square. Name the solid.","netCount",[4,1,36],"Square-based pyramid",
  "Which face lies opposite the meeting point?","The square is the base. Its four edges each support a triangular face.","The triangles meet at one apex, giving a square-based pyramid.",["Square-based pyramid","Triangular prism","Cone","Cube"]);
ask("No straight edges","A solid has two flat parallel circular ends of the same size linked by one curved surface. Identify it.","svCylinder",[4,10,2,22],"Cylinder",
  "Check the number of circular ends.","The curved surface joins two equal circles. The distance across the cylinder stays constant along its length.","A cone narrows to a point and a sphere has no flat end. This solid is a cylinder.",["Sphere","Cone","Cylinder","Hexagonal prism"]);
ask("Rolled paper","A circular base is joined to a point directly above its centre by a single curved surface. Name the solid.","svCone",[5,9,30],"Cone",
  "Is the base a polygon?","The base has a circular boundary. The curved surface narrows to one apex.","A pyramid would have flat triangular sides. The described solid is a cone.",["Triangular pyramid","Cylinder","Cone","Sphere"]);
ask("Smooth all round","Every point on the outside of a ball is equally far from its centre. Which solid has this property?","svSphere",[6,0,32],"Sphere",
  "Turn the model. Can you find a flat base?","The entire surface is curved, with no flat base and no vertex.","All surface points are one radius from the centre, which identifies a sphere.",["Cone","Cylinder","Hemisphere with a flat base","Sphere"]);
ask("Check every face","All six faces of a box are congruent squares. Give its most specific name.","s7ViewStudio",[1,4,4,4,26,0],"Cube",
  "Compare all three dimensions, not just the two you see from the front.","The square faces force width, depth and height to agree.","This is a cube. It is also a cuboid because squares count as rectangles.",["Cuboid with unequal edges","Cube","Square-based pyramid","Triangular prism"]);

section("Fold, turn and classify",reader,9,[7,8,9],"Draw two copies of a net on squared paper. Fold one model and annotate the flat copy with opposite faces and three views.",
  ["Opposite faces","For a box 5 by 3 by 2, opposite rectangles match in pairs. Sketch two rectangles of each size, 5 by 3, 5 by 2 and 3 by 2. Only a net whose faces cover the box without overlapping will work."]);
ask("The folded net","Draw four equal squares A, B, C and D in a row. Put E above B and F below B. Fold the net. Give the number of faces, edges and vertices on the finished shape, in that order.","netHinge",[1,45,37,2],[6,12,8],
  "Each of six square faces has four edges, but every edge is shared by two faces.","The six squares make six faces. Count ~6\\times4\\div2=12~ edges.","There are four corners on the top face and four on the bottom face, making eight vertices.","ordered");
ask("Make a cuboid poster","Draw a strip of four rectangles of height 2 cm, with widths 5, 3, 5 and 3 cm in order. Add a 5 by 3 rectangle above the first and one below it. Fold a copy. With a 5 by 2 front face, enter the widths in cm of the front, right and top views, then the number of square faces.","s7ViewStudio",[1,5,3,2,35,0],[5,3,5,0],
  "Top outlines show width and depth. At the right you see depth and height.","The front is 5 by 2, right is 3 by 2 and top is 5 by 3. The visible widths are 5, 3 and 5 cm.","All three dimensions differ, so none of the six faces is square. Label the three opposite pairs on your flat net.","ordered");
ask("Always or sometimes?","Which statement describes cubes and cuboids correctly? Change only the depth of a cube to test the alternatives.","s7ViewStudio",[1,5,3,5,25,0],"Every cube is a cuboid",
  "Does every square satisfy the definition of a rectangle?","A square has four right angles, so a cube has six rectangular faces and is a cuboid.","A 5 by 3 by 5 cuboid has two square faces but is not a cube. The converse fails.",["Every cuboid is a cube","Every cube is a cuboid","A cube has fewer edges than a cuboid","One square face forces a cube"]);

section("Make a prism rule",reader,9,[10,11,12,13],"Separate the two matching end faces from the faces between them. Develop a counting rule that includes parts hidden at the back.",
  ["Count in groups","A prism with four-sided ends has two ends and four walls, so it has six faces. Each end has four edges and four more edges join them. That makes twelve edges. The two sets of corners give eight vertices."]);
ask("A five-sided end","A right prism has pentagonal ends. Give its number of faces, edges and vertices in order. Turn to check the hidden parts.","netCount",[5,0,42],[7,15,10],
  "Separate the two pentagons and the five connecting faces.","Two ends and five rectangular walls give seven faces. Two sets of five edges plus five joining edges give fifteen.","Each end supplies five vertices, so there are ten vertices.","ordered");
ask("Choose the counting rule","The end of a prism has n straight sides. Which rule gives the number of edges? Explain what each part of the count represents.","netCount",[6,0,15],"Three times n",
  "How many edges do both ends contribute together?","The two end polygons contain ~2n~ edges. A further ~n~ edges join the corresponding vertices.","The total is ~2n+n=3n~. Adding two to n would count faces.",["Twice n","Two more than n","Three times n","One more than n"]);
ask("Work backwards","A prism has 24 edges. Enter the number of sides on one end, then the number of vertices and finally the number of faces.","netCount",[8,0,67],[8,16,10],
  "Share the edge count between the first end, the second end and the joins.","~24/3=8~ sides lie on one end. Both ends together have 16 vertices.","Two octagonal ends and eight joining faces give ten faces.","ordered");
ask("Same base, new solid","Replace a hexagonal prism by a pyramid on the same hexagonal base. Count how many fewer faces, edges and vertices the pyramid has, in order.","netCount",[6,1,24],[1,6,5],
  "List the three counts for each solid before taking differences.","The prism has 8 faces, 18 edges and 12 vertices. The pyramid has one base and six triangles, six base edges and six sloping ones, and six base vertices plus an apex.","The pyramid has 7 faces, 12 edges and 7 vertices. The decreases are 1, 6 and 5.","ordered");

section("Choose the viewing direction",views,11,[14,15,16,17,18,19],"Look straight at a face or down from above, without perspective. Use the marked original front even after spinning the model.",
  ["Which lengths survive?","A cuboid is 6 units wide, 4 deep and 3 high. From the front draw a 6 by 3 rectangle. From the right draw a 4 by 3 rectangle. From above draw a 6 by 4 rectangle."]);
ask("Identify a drawing","A crate is 7 units wide, 4 deep and 2 high. A drawing is a rectangle 4 units across and 2 high. Which of the three views is shown?","s7ViewStudio",[1,7,4,2,320,0],"Right",
  "Look for the measurement that is missing.","The width of 7 does not appear. You can see the depth of 4 and height of 2.","Of the three options the right view shows those measurements.",["Front","Right","Top"]);
ask("A square from one direction","A box is 6 cm wide, 3 cm deep and 6 cm tall. Which view is a square?","s7ViewStudio",[1,6,3,6,30,0],"Front only",
  "Compare the two dimensions shown in each view.","The front shows width and height, both 6 cm. The right shows 3 cm by 6 cm.","The top shows 6 cm by 3 cm. Only the front is square.",["Right only","Top only","Front only","All three"]);
ask("A triangular end","A right triangular prism stands with a triangular end facing you. Its equal end faces are 7 cm apart. Which outline do you see from the front?","s7ViewStudio",[2,4,7,3,32,0],"Triangle",
  "Look along the length of the prism.","The back triangle is directly behind the front one.","The two outlines coincide in this view, giving a triangle.",["Triangle","Pentagon","Rectangle","Circle"]);
ask("Look down on the ramp","A triangular prism has its triangular end at the front, 4 cm wide and 3 cm high. The prism extends straight back 7 cm. Which top outline should be drawn?","s7ViewStudio",[2,4,7,3,310,0],"4 cm by 7 cm rectangle",
  "The height is hidden from above.","The top view shows the 4 cm width and the full 7 cm depth.","The slope projects down onto a rectangle. A 4 by 3 triangle is the front view.",["4 cm by 3 cm triangle","3 cm by 7 cm rectangle","4 cm by 7 cm rectangle","Square of side 7 cm"]);
ask("A pointed roof","A right square-based pyramid stands on its base with one base edge facing you. Which choice lists the outside outlines from the front, right and top in order?","s7ViewStudio",[3,6,6,5,25,0],"Triangle, triangle, square",
  "Ignore internal lines when identifying the outside boundary.","From front and right the two sloping edges run up to the apex, making triangles.","From above the apex lies over the centre. The four base edges make the square outline.",["Square, square, triangle","Triangle, triangle, square","Triangle, square, circle","Three triangles"]);
ask("An upright drum","A closed cylinder stands on one circular end. Which of the front, right and top views have rectangular outlines?","svCylinder",[3,8,2,330],"Front and right",
  "View the curved wall from straight ahead. Then look along the axis.","From the front or right, the visible width is the diameter and the height is the full height of the drum.","These two outlines are rectangles. From above you see a circle.",["Front and right","Top only","Right and top","All three"]);

section("Draw three views",views,14,[20,21,22,23,24,25],"On squared paper use one square per cube face. Read each row of heights from left to right as seen from the front. Zero means an empty place. All stacks start on the floor.",
  ["Hidden stacks","The front row is 2, 1, 0 and the back row is 1, 3, 1. The front drawing has heights 2, 3, 1. The right drawing reads 2, 3 from front to back. The top drawing has five occupied squares, with the front row at the bottom."]);
ask("Read the front","The front row is 1, 2, 1 and the back row is 3, 1, 0. Which list describes the heights seen from the front?","s7BlockViews",[1,2,1,3,1,0,337,0],"3, 2, 1",
  "Look at the taller stack in each front-to-back pair.","From the left, the taller heights in the three pairs are 3, 2 and 1.","Adding paired heights would count cubes hidden behind other cubes.",["4, 3, 1","3, 2, 1","1, 2, 1","3, 1, 0"]);
ask("Stand on the right","The front row is 1, 1, 2 and the back row is 0, 4, 1. In the right view the front is on your left. What do the two columns look like from left to right?","s7BlockViews",[1,1,2,0,4,1,322,0],"2 high, then 4 high",
  "From the right the three front positions line up with each other.","The tallest front stack is 2. The tallest back stack is 4.","The front appears on the left, so draw 2 squares followed by 4.",["4 high, then 2 high","1 high, then 1 high","2 high, then 4 high","4 high, then 5 high"]);
ask("Sketch a stepped display","Draw the three views for front row 1, 3, 0 and back row 2, 1, 2. Enter the three front heights from left to right, followed by the two right heights from front to back. Mark the missing square in the top drawing.","s7BlockViews",[1,3,0,2,1,2,28,0],[2,3,2,3,2],
  "Keep the two rows aligned. A zero in the front does not hide the stack behind it.","The tallest stacks in the three front columns are 2, 3 and 2. Each row contributes one height to the right drawing, 3 then 2.","The top drawing fills five positions. The bottom right square, at the front, is empty.","ordered");
ask("Count squares in each drawing","For front row 3, 0, 1 and back row 1, 2, 4, draw three views. Enter the number of shaded unit squares on each drawing in front, right, top order.","s7BlockViews",[3,0,1,1,2,4,325,0],[9,7,5],
  "The top view counts each occupied stack once, whatever its height.","The front heights are 3, 2 and 4, giving nine squares. The right heights are 3 and 4, giving seven squares.","The front middle is empty. The other five positions each use a square on the top drawing.","ordered");
ask("A change nobody sees","Draw three views of front row 3, 2, 2 and back row 1, 3, 0. Raise the back left stack from 1 to 3. Enter the old cube count, the new cube count and how many of the three drawings change.","s7BlockViews",[3,2,2,1,3,0,319,0],[11,13,0],
  "Does the taller back left stack rise above the highest stack in its row or column?","The original count is ~3+2+2+1+3=11~. Two cubes raise the count to 13. The front heights stay 3, 3, 2 and right heights stay 3, 3.","The same five places remain occupied. None of the three drawings changes, so these views alone cannot give an exact count.","ordered");
ask("Recover a missing height","Front row 1, 0, 2 and back row 2, an unknown height, 1 give front heights 2, 3, 2. Draw the right and top views. Enter the missing height, the two right-view heights and the number of occupied top squares.","s7BlockViews",[1,0,2,2,1,1,25,0],[3,2,3,5],
  "Only the back middle stack can explain the middle height of 3.","With nothing in front of it, the back middle stack must be 3 high. The tallest front and back stacks are now 2 and 3.","There are five occupied places. Leave the bottom middle square blank in the top view.","ordered");

section("Independent check",views,7,[26,27,28],"Check one counting rule, one choice of dimensions and one skyline without peeking at a fixed view.");
ask("Exit · seven-sided ends","A closed prism has heptagonal ends. Enter the number of faces, edges and vertices.","netCount",[7,0,15],[9,21,14],
  "Begin with seven sides on each of the two ends.","There are ~7+2=9~ faces. There are three groups of seven edges.","The two ends have seven vertices each. The counts are 9, 21 and 14.","ordered");
ask("Exit · a hidden dimension","The front of a cuboid is 8 cm wide and 3 cm high. Its right view is 5 cm across and 3 cm high. Enter the top view width and depth in cm in that order.","s7ViewStudio",[1,8,5,3,28,0],[8,5],
  "Both given drawings include the height.","The first drawing gives width 8 cm. The right drawing gives depth 5 cm.","The top view leaves out the 3 cm height. It is 8 cm by 5 cm.","ordered");
ask("Exit · draw, then count","For front row 0, 4, 2 and back row 1, 1, 3 draw all three views. Enter the three front heights in order and then the number of cubes in the solid.","s7BlockViews",[0,4,2,1,1,3,318,0],[1,4,3,11],
  "The front drawing takes maxima. The cube count adds all heights.","The front shows 1, 4 and 3. The right shows 4 then 3. In the top view only the front left is empty.","There are ~0+4+2+1+1+3=11~ cubes. The front drawing has just eight visible squares.","ordered");

export const threeDimensionalDeck=assemble(lowerLessons[42],groups,cards,{model:"s7BlockViews",seed:[2,1,0,1,3,1,320,0]},{
  hook:"Can you hide two extra cubes so that the front, right and top drawings all stay the same?",
  objective:"Identify solids from combinations of properties, explain prism counts and draw front, right and top views of single and compound solids.",
  success:"I can distinguish a cube from other cuboids, account for hidden edges and use stack heights to draw and check three views.",
  codes:"7Gg.06 · 7Gg.08",
  homework:"Make a poster with two copies of a cuboid net on a centimetre grid. Cut out one net and fold it. On the other label pairs of opposite faces and draw the front, right and top views to scale. Add a prism or pyramid and compare the faces, edges and vertices.",
  examples,notes:[
    ["Identify","Use several properties together. Knowing one face shape alone may leave several possibilities."],
    ["Cube","Every cube is a cuboid. For a cuboid to be a cube its three dimensions must be equal."],
    ["Prism","For ends with n sides, count n plus 2 faces, 3n edges and 2n vertices."],
    ["Views","The front shows width and height. The right shows depth and height. The top shows width and depth."],
    ["Stacks","Use the tallest stack in each line of sight. The top view shows the footprint. The three views may still hide cubes."]
  ]
});
