import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-solids";

section("One object, several views",reader,5,[1,2,3],"Inspect a solid from several directions. Count physical corners, faces and edges only once, including hidden ones.",
  ["A square outline","A cuboid 3 units wide, 5 deep and 3 high looks square from the front. The plan is a 3 by 5 rectangle. A single view cannot always identify a solid."]);
ask("Which way are you looking?","A box is 7 units wide, 4 deep and 5 high. Which view shows a 4 by 5 rectangle?","s7ViewStudio",[1,7,4,5,35,0],"Right view",
  "Think about which dimension is hidden when you stand to the right.","The front shows width and height. The top shows width and depth.","Looking from the right hides the width and shows depth 4 and height 5.",["Front view","Right view","Top view"]);
ask("Hidden corners","A cube is viewed face on, with its front face hiding the back. Give the number of distinct corner positions on this flat view and the number of actual vertices.","s8CutCorner",[0,0,0,0],[4,8],
  "Mark the vertices and turn the cube slightly.","Four front corners line up with four back corners, so the view has four distinct positions.","The pairs separate as the cube turns. There are eight vertices.","ordered");
ask("Prism or pyramid?","The front outline is a triangle. The top is a non-square rectangle. The right outline is also a rectangle. Which solid fits?","s7ViewStudio",[2,6,9,4,36,0],"Triangular prism with an end at the front",
  "Look at the outline of each proposed solid from the front and above.","A square-based pyramid has a square plan. A cuboid has a rectangular front.","The triangular prism has a triangular end and rectangular projections from above and the side.",["Square-based pyramid","Cuboid","Triangular prism with an end at the front"]);

section("Count without missing an edge",reader,6,[4,6,9],"Record the number of vertices V, faces F and edges E in that order. A face is a flat polygon and each edge belongs to two faces.",
  ["Two rings of corners","A prism with a seven-sided base has 14 vertices, two ends plus seven side faces, and three sets of seven edges. The counts are ~V=14, F=9, E=21~."]);
const count="Give V, F and E in that order.";
ask("A triangular prism","A prism has three-sided ends. "+count,"s8SolidCount",[3,0,32,21,0],[6,5,9],
  "Count two sets of corners and one set of joining edges.","Two triangles give six vertices. Three side faces join the two ends to give five faces.","Six edges on the triangles and three joining edges give nine edges.","ordered");
ask("A square-based pyramid","A single apex stands above a four-sided base. "+count,"s8SolidCount",[4,1,12,24,0],[5,5,8],
  "The apex is shared by four triangles.","Four base corners and one apex give five vertices. Four triangles and the base give five faces.","There are four base edges and four edges to the apex, giving eight edges.","ordered");
ask("A hexagonal prism","A prism has a hexagon at each end. "+count,"s8SolidCount",[6,0,24,-29,0],[12,8,18],
  "Trace the hidden edges under the prism.","Two groups of six give twelve vertices. Six rectangles plus two ends give eight faces.","The two sets of six base edges and six joins make eighteen edges.","ordered");
ask("A tower roof","A roof model is a closed octagonal pyramid including its base. "+count,"s8SolidCount",[8,1,31,15,0],[9,9,16],
  "Only one vertex is outside the base.","Eight plus one gives nine vertices and also nine faces.","Two sets of eight edges give sixteen.","ordered");
ask("A box before cutting","A closed cube has square faces. "+count,"s8CutCorner",[0,35,28,0],[8,6,12],
  "Count opposite pairs of faces.","Eight corners belong to six faces, arranged in three opposite pairs.","The six faces have 24 sides in all. Halve this to count twelve different edges.","ordered");
ask("Make a triangular cut","Cut off exactly one cube corner with a plane crossing only its three incident edges. "+count,"s8CutCorner",[7,329,25,1],[10,7,15],
  "One corner disappears. The three shortened edges still exist.","Replacing one vertex by three gives ~8-1+3=10~. One triangular face raises the count to seven.","The three edges of the cut triangle are new, giving ~12+3=15~ edges.","ordered");

section("Test Euler’s formula",reader,8,[10,11,13,14],"Compare the totals for closed convex polyhedra. Use ~V+F-E=2~ to check a count or recover a missing one.",
  ["A missing entry","A convex polyhedron has 12 vertices and 20 faces. Euler’s formula gives ~E=12+20-2=30~. As a check, ~12+20-30=2~."]);
ask("Before and after a cut","Evaluate ~V+F-E~ first for a cube and then after one corner is cut off to form a triangular face.","s8CutCorner",[0,326,22,0],[2,2],
  "Predict whether the extra edges balance the changes to V and F.","Before cutting, ~8+6-12=2~.","Afterwards, ~10+7-15=2~. Increasing the cut size within the same edges preserves the counts.","ordered");
ask("Recover the number of edges","A closed convex polyhedron has 16 vertices and 10 faces. How many edges does it have?","s8SolidCount",[8,0,42,14,0],24,
  "Subtract two from the sum of V and F.","~16+10-E=2~.","The edge count is ~26-2=24~. An octagonal prism is one example.");
ask("Recover the number of faces","A convex polyhedron has 18 edges and 10 vertices. Find F.","s8SolidCount",[9,1,28,21,0],10,
  "Add the edge count to both sides of Euler’s formula.","~10+F=18+2~.","Subtract ten to give ~F=10~.");
ask("Can you use the formula?","Which object is outside the class of closed convex polyhedra because its surface includes a curved part?","s8SolidCount",[12,0,17,16,1],"Cylinder",
  "A polygonal prism can look almost round. Inspect its edges.","Even a twelve-sided prism has flat faces and straight edges. A pyramid also has polygonal faces.","A cylinder has a curved surface, so the polyhedron counting rule used here does not apply.",["Dodecagonal prism","Cylinder","Hexagonal pyramid"]);
ask("Add one side to each end","A prism changes from pentagonal to hexagonal ends. Give the changes in V, F and E, in that order.","s8SolidCount",[5,0,21,27,0],[2,1,3],
  "Check the two end polygons and the connections.","Each end gains a corner. One more side face is needed, so V grows by two and F by one.","Two new end edges and one joining edge give three extra edges. The change in ~V+F-E~ is zero.","ordered");

section("From metres to paper",reader,8,[15,17,18,20],"On squared paper draw a plan from above and elevations looking straight from the front and right. Divide actual lengths by the number of metres represented by 1 cm.",
  ["A common scale","A building is 18 m wide, 12 m deep and 6 m high. If 1 cm represents 3 m, the front is 6 by 2 cm, the right is 4 by 2 cm and the plan is 6 by 4 cm. Align matching edges on your page."]);
const sketch="Sketch the view. Enter its horizontal and vertical dimensions on paper in cm.";
ask("Front of a store","A flat-roofed store is 16 m wide, 10 m deep and 6 m high. Draw its front at 1 cm for 2 m. "+sketch,"s8Elevation",[16,10,6,0,2,33,1],[8,3],
  "The front view uses width and height.","The scaled width is ~16/2=8~ cm.","The height is ~6/2=3~ cm. Depth is hidden.","ordered");
ask("End wall","A workshop is 12 m wide, 21 m deep and 9 m high. Draw the right view at 1 cm for 3 m. "+sketch,"s8Elevation",[12,21,9,0,3,22,2],[7,3],
  "From the right you look along the width.","The horizontal dimension is the scaled depth, ~21/3=7~ cm.","The vertical dimension is ~9/3=3~ cm.","ordered");
ask("From directly above","A studio is 14 m wide, 9 m deep and 5 m high. At scale ~1:200~, draw its plan with the front at the bottom. "+sketch,"s8Elevation",[14,9,5,0,2,35,3],[7,4.5],
  "A length of 200 cm is 2 m.","The width becomes ~14/2=7~ cm.","Depth runs up the page and becomes ~9/2=4.5~ cm.","ordered");
ask("Correct a proposed plan","A flat-roofed 20 m wide, 12 m deep, 8 m high hall is drawn at 1 cm for 4 m. A learner draws a plan 5 cm wide and 2 cm deep. Give the correct depth in cm and the extra depth to add in cm.","s8Elevation",[20,12,8,0,4,29,3],[3,1],
  "The 2 cm measurement represents height.","The actual depth of 12 m should occupy ~12/4=3~ cm.","The plan needs ~3-2=1~ extra centimetre of depth.","ordered");
ask("Two proposals","At scale ~1:300~, the proposed plan of a shed is 5 by 7 cm and the front is 5 by 2 cm. Give the actual depth and actual height in m.","s8Elevation",[15,21,6,0,3,26,3],[21,6],
  "The two widths match. Read the other measurements separately.","One centimetre represents 3 m. The plan gives depth ~7\\times3=21~ m.","The front gives height ~2\\times3=6~ m.","ordered");
ask("A scale that fits","A square building has side 24 m. A plan must fit a 9 cm square. Which scale gives the largest drawing that fits?","s8Elevation",[24,24,8,0,3,24,3],"1 cm for 3 m",
  "Compare the scaled sides with 9 cm.","The proposed scales give 12 cm, 8 cm and 6 cm sides.","The 12 cm side is too long. The largest that fits is 8 cm at 1 cm for 3 m.",["1 cm for 2 m","1 cm for 3 m","1 cm for 4 m"]);

section("Changes of height",reader,7,[21,23,25,26],"Keep the viewing direction fixed while you change a dimension. In a stack model, the tallest column along a line of sight determines the outside height.",
  ["Look along the rows","From the front a tower of height 4 hides the upper outline of a tower of height 2 directly behind it. They give a column of height 4 in the front elevation and two occupied cells in plan."]);
ask("Raise only the roofline","A flat roof rises from 5 m to 8 m without changing the footprint. Which of the three views stays exactly the same?","s8Elevation",[12,8,5,0,1,21,3],"Top",
  "Only one view omits height.","The front and right views both become taller.","The top view shows the same width and depth.",["Front","Right","Top"]);
ask("Double the depth","The depth of a rectangular store doubles from 9 m to 18 m. Width and height stay fixed. Which view keeps both dimensions unchanged?","s8Elevation",[14,9,7,0,1,22,1],"Front",
  "Check which two drawings show depth.","Depth occurs across the right view and up the plan.","The front uses only width and height.",["Front","Right","Top"]);
ask("Count the grid intervals","A wall rises by 5 m. On paper 1 cm represents 2 m. By how many centimetres does the top edge of its elevation rise?","s8Elevation",[8,12,5,0,2,30,1],2.5,
  "Scale the change by the same factor as the original wall.","Divide 5 m by 2 metres per centimetre.","The increase is 2.5 cm.");
ask("Square from one side","A flat-roofed building is 9 m wide, 15 m deep and 9 m high. Which view has a square outline?","s8Elevation",[9,15,9,0,3,24,2],"Front",
  "Look for equal actual measurements.","Width equals height, so the front is 3 cm by 3 cm at the displayed scale.","Both the right and top views include the 15 m depth. Only the front is square.",["Top","Front","Right"]);
ask("Stepped display","Three stacks in the front row have heights 1, 2, 3. The back row has heights 3, 1, 2. Give the three front elevation heights from left to right.","s7BlockViews",[1,2,3,3,1,2,32,0],[3,2,3],
  "Compare aligned stacks in pairs.","The left pair reaches 3 and the middle pair reaches 2.","The right pair reaches 3. The elevation reads 3, 2, 3.","ordered");
ask("Container house","A modular house consists of cube rooms, each 3 m high. Stack heights across the front are 1, 1, 2 and across the back 3, 2, 1. At 1 cm for 3 m, give the right elevation heights in cm from front to back.","s7BlockViews",[1,1,2,3,2,1,25,0],[2,3],
  "From the right, read the tallest stack in each row.","The front row reaches two rooms, or 6 m. The back row reaches three rooms, or 9 m.","On paper these heights are 2 cm then 3 cm.","ordered");

section("Roofs, prisms and a hall",reader,9,[27,28,30,31,32],"A roof ridge runs away from the front. Show where a vertical wall meets the roof and keep the true perpendicular height.",
  ["Front of a hall","A 12 m wide hall has 5 m walls and a roof rising another 3 m. At 1 cm for 2 m, draw the walls 2.5 cm high, a 6 cm base and a peak at 4 cm, centred above the base."]);
ask("End of a triangular prism","A tent is 6 m across, 10 m deep and 4 m high with a triangular front. At 1 cm for 2 m give the front triangle’s base and perpendicular height in cm.","s8Elevation",[6,10,0,4,2,23,1],[3,2],
  "The entrance is the triangular end.","Scale the base to ~6/2=3~ cm.","Scale the perpendicular height to ~4/2=2~ cm.","ordered");
ask("Look along the tent","A triangular tent has width 6 m, depth 10 m and height 4 m. Its ridge goes from front to back. Which is the right elevation?","s8Elevation",[6,10,0,4,1,35,2],"A 10 by 4 rectangle",
  "Only the end elevation shows the full triangle.","In the right view, every point along the 10 m depth reaches the same ridge height of 4 m.","The result is a 10 by 4 rectangle.",["A 6 by 4 triangle","A 10 by 4 rectangle","A 6 by 10 rectangle"]);
ask("Plan of a canopy","A triangular prism canopy spans 8 m and extends 18 m from front to back. The ridge is centred. At 1 cm for 2 m give the ridge length on the plan and its distance from the left edge in cm.","s8Elevation",[8,18,0,3,2,25,3],[9,2],
  "Draw a rectangle and mark the middle of its width.","The scaled depth is ~18/2=9~ cm, which is the ridge length.","The width becomes 4 cm, so the central ridge lies 2 cm from the left edge.","ordered");
ask("A visible change","A hall has 6 m walls and a roof rising a further 4 m. In the right view at 1 cm for 2 m, how many cm above the base should the horizontal line where the wall meets the roof be drawn?","s8Elevation",[12,20,6,4,2,28,2],3,
  "The join is at the top of the wall.","Use the wall height alone for this line.","~6/2=3~ cm. The ridge is higher, at 5 cm.");
ask("Pentagonal front","The front of a hall is 18 m wide, with 8 m walls and an extra 5 m rise to the ridge. Draw its outline at 1 cm for 2 m. Give paper width and total height in cm.","s8Elevation",[18,24,8,5,2,20,1],[9,6.5],
  "Put the triangular part above the rectangle.","Width becomes ~18/2=9~ cm.","The 13 m total height becomes 6.5 cm. Mark the eaves at 4 cm.","ordered");
ask("From a net to a side view","A triangular prism net contains a triangular end of base 6 m and perpendicular height 4 m. The sloping sides each measure 5 m. The prism is 12 m long. With the 6 m edge on the floor, what is the height in m of the right elevation?","s8Elevation",[6,12,0,4,1,20,2],4,
  "The view looks horizontally at the sloping roof.","The 5 m roof edge appears shortened in projection.","The elevation measures the vertical height, 4 m.");

section("Build from rows of cubes",reader,6,[33,35,37,38],"Each list gives stack heights left to right. The first row is nearest you. Zero means empty. There are no gaps under cubes. Draw the plan above the front view.",
  ["A row with a gap","For front heights 2, 0, 1 and back heights 1, 3, 0 the front skyline is 2, 3, 1. From the right, front to back, the heights are 2 and 3. Four positions are occupied in plan."]);
ask("First skyline","Front row 2, 1, 0. Back row 1, 3, 4. Give front heights from left to right.","s7BlockViews",[2,1,0,1,3,4,20,0],[2,3,4],
  "Compare the front and back stack at each position.","The first column reaches 2 and the second reaches 3.","The last front position is empty, revealing 4 behind. Enter 2, 3, 4.","ordered");
ask("Right-hand skyline","Front row 1, 2, 1. Back row 4, 0, 2. Give right-view heights from front to back.","s7BlockViews",[1,2,1,4,0,2,35,0],[2,4],
  "Compare the heights along each row.","The largest front height is 2.","The back row reaches 4, so enter 2, 4.","ordered");
ask("Plan versus total","Front row 3, 0, 1. Back row 0, 4, 2. Give the number of occupied plan squares and the total number of cubes.","s7BlockViews",[3,0,1,0,4,2,37,0],[4,10],
  "A plan square can have several cubes below the one you see.","Four heights are positive, so the plan uses four squares.","Adding all heights gives ~3+1+4+2=10~ cubes.","ordered");
ask("Area of each elevation","Front row 2, 4, 1. Back row 3, 0, 2. Give the number of unit squares in the front elevation, then in the right elevation.","s7BlockViews",[2,4,1,3,0,2,35,0],[9,7],
  "Add the visible column heights in each projection.","The front heights are 3, 4, 2. They total 9.","The right heights are 4 and 3, giving 7 squares.","ordered");
ask("Missing middle stack","The front row is 3, x, 1 and the back row is 1, 1, 2. The front skyline must be 3, 4, 2. Give x and the resulting total number of cubes.","s7BlockViews",[3,1,1,1,1,2,33,0],[4,12],
  "Only one stack can give the required middle height.","The stack behind has height one, so x must be four.","Add the six heights to obtain ~3+4+1+1+1+2=12~ cubes.","ordered");
ask("Minimum build","The only occupied cells in plan are front left, front right and back middle. The front view heights are 2, 3, 1. Give the cube total and the height of the back row in the right view.","s7BlockViews",[2,0,1,0,3,0,20,0],[6,3],
  "Each column of the front elevation corresponds to exactly one stack.","The stacks must contain ~2+3+1=6~ cubes.","The only back stack is the middle one, with height 3.","ordered");

section("What the outline hides",reader,6,[39,41,42,44],"Use front, right and top views as constraints. Explain what must be true and what can still change.",
  ["A bound from two views","If the front elevation limits a position to height 2 and the right view limits it to 4, the smaller bound wins. Use an occupied plan square to supply a lower bound of one cube."]);
ask("A concealed stack","Front row 4, x, 1. Back row 1, 4, 3. All six plan cells are occupied and no stack exceeds four. Give the lowest and highest possible x that preserve front heights 4, 4, 3 and right heights 4, 4.","s8HiddenTower",[1,32,0],[1,4],
  "Identify the tall stack hiding x in each projection.","The back middle 4 sets the front height. The front left 4 sets the front row maximum.","The plan requires at least one. Every height from 1 to 4 works.","ordered");
ask("A range of totals","Front row 4, x, 1. Back row 1, 4, 3. The middle tower has height 1 to 4 inclusive. Give the minimum and maximum cube totals.","s8HiddenTower",[2,28,0],[14,17],
  "Count the five stacks that stay fixed.","The fixed stacks hold ~4+1+1+4+3=13~ cubes.","Adding one to four gives totals from 14 to 17.","ordered");
ask("Take one away","For the same front row 4, x, 1 and back row 1, 4, 3, lower x from 1 to 0. Give the new number of occupied plan cells and the number of the three views whose outlines change.","s8HiddenTower",[1,21,3],[5,1],
  "Test each view in turn.","The plan loses its front middle square and retains five.","The front and right heights are unchanged. Only the top outline changes.","ordered");
ask("Check a scaled drawing","A building is 12 m wide and 18 m deep. Its front and right elevations both reach 8 m. At 1 cm for 2 m give the common height and the horizontal length of the right view in cm.","s8Elevation",[12,18,8,0,2,32,2],[4,9],
  "Use depth for the horizontal length on the right.","The common scaled height is ~8/2=4~ cm.","The right elevation spans ~18/2=9~ cm.","ordered");
ask("Swap the rows","Front row 1, 2, 0. Back row 4, 1, 3. After interchanging the complete rows, give the new right elevation heights from front to back.","s7BlockViews",[1,2,0,4,1,3,30,0],[4,2],
  "Take the maximum of each row after the exchange.","The old back row becomes the front, reaching 4.","The old front row reaches 2, so the new heights are 4, 2.","ordered");
ask("Restore a missing total","A model contains 16 cubes. Its front row is 4, x, 1 and its back row is 1, 4, 3. Give x and the number of cubes that are hidden directly below another cube when viewed from above.","s8HiddenTower",[1,25,0],[3,10],
  "Find the unknown height before counting visible top squares.","The five known stacks contain 13 cubes, so ~x=16-13=3~.","Six top faces are visible. The other ~16-6=10~ cubes lie below them.","ordered");

section("Exit · count, project and justify",reader,5,[45,46,47],"Check a count, draw an elevation to scale and explain why a set of views can hide information.");
ask("Exit · a convex solid","A convex polyhedron has 14 vertices and 9 faces. Find the number of edges.","s8SolidCount",[7,0,24,17,0],21,
  "Use Euler’s formula.","~14+9-E=2~.","The edge count is ~23-2=21~.");
ask("Exit · a hall elevation","A hall is 15 m wide and 21 m deep. The walls are 6 m high and the roof rises a further 3 m. At 1 cm for 3 m give the width and total height of the front elevation in cm.","s8Elevation",[15,21,6,3,3,23,1],[5,3],
  "Draw the triangular roof above the rectangular wall.","The width is ~15/3=5~ cm.","The height is ~(6+3)/3=3~ cm.","ordered");
ask("Exit · a possible reconstruction","A model has front heights 4, 4, 3 and right heights 4, 4. All six plan cells are filled. Which pair of different front rows could give these same views with back row 1, 4, 3?","s8HiddenTower",[2,27,0],"4, 1, 1 and 4, 3, 1",
  "Keep the first front height at four and keep every stack positive.","Changing the middle front stack from 1 to 3 leaves it behind a height of 4 in the front view. The right view still has two heights of 4.","The other pairs lose a plan square or change the leftmost front height.",["4, 1, 1 and 4, 3, 1","4, 1, 1 and 4, 0, 1","4, 2, 1 and 2, 2, 1"]);

export const solidViews8Deck=assemble(lowerLessons[126],groups,cards,{model:"s8CutCorner",seed:[0,332,22,0]},{
  hook:"Cut one corner from a cube. Can removing part of a solid give you more corners? Later, test whether three drawings always reveal every cube.",
  objective:"Use Euler’s formula for closed convex polyhedra and draw scaled front, right and top views from 3D models.",
  success:"I can audit a count, show changes in roof height to scale and use several views to find possible stack heights.",
  codes:"8Gg.05 · 8Gg.07",
  homework:"Draw a 12 m wide, 20 m deep hall with 6 m walls and a 2 m roof rise at 1 cm for 2 m. Align its three views. Make two different cube models with identical projections. Give a count that distinguishes them.",
  examples,notes:[
    ["Euler","For a closed convex polyhedron, ~V+F-E=2~. A curved surface is outside this counting model."],
    ["Count","A prism on an n-sided polygon has ~2n~ vertices, ~n+2~ faces and ~3n~ edges. A pyramid has ~n+1~, ~n+1~ and ~2n~."],
    ["Fixed views","Front uses width and height, right uses depth and height, top uses width and depth. Draw the edges visible from the stated direction."],
    ["Scale","If 1 cm represents k metres, divide the actual measurement in metres by k to get the paper length in cm."],
    ["Stacks","Each line of sight shows a maximum height. A plan shows occupied positions. Hidden heights can vary within those limits."]
  ]
});
