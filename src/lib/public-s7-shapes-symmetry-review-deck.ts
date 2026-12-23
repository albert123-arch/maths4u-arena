import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-polygons-symmetry",shapes="lower-0862-s7-shapes-lines",solids="lower-0862-s7-solids-volume",views="lower-0862-s7-views-surface";

section("Design the museum badge",reader,17,[1,2],"Draw two designs on paper. Mark successful mirrors with dashed lines and give a reason for each matching turn. Use the models only after making predictions.",
  ["The border counts","A regular pentagon has five mirrors and order 5. Place a single dot at one vertex and only the mirror through that vertex remains. A turn smaller than 360° would move the dot."]);
ask("A twelve-sided frame","Sketch a regular twelve-sided badge. Draw the mirrors through vertices in one colour and the rest in another. Enter the number of each kind in that order, then the smallest positive matching turn and the size of one inside angle, both in degrees. Explain why the badge is a polygon even if it looks round.","s7PolygonFacts",[12,0,0],[6,6,30,150],
  "Match opposite vertices in pairs. Repeat for side midpoints. Connect one vertex to the next by a turn about the centre.","Twelve vertices give six lines through opposite pairs. The twelve midpoints give six further lines. Each step around the centre turns through ~360/12=30~ degrees.","At each corner the 30° outside turn leaves a 150° inside angle. The twelve straight edges and corners distinguish the badge from a circle.","ordered");
ask("Design a rotating emblem","Draw a six-tip star with evenly spaced tips and centred notches. For a second version shift every notch by the same small clockwise turn about the centre. Compare both using a tracing. Choose every correct observation and mark a feature that rules out a mirror for the second version.","s7StarTurn",[6,0,2,0],"Both have order 6|The first has six mirrors|The second has no mirror",
  "Look at the edge length on either side of an outer tip. Then follow a whole tip-to-tip section.","Both versions consist of six identical sections repeated at 60° intervals. The original has three lines through opposite tips and three through opposite notches.","Shifting the notches puts the shorter edge consistently on one side of each tip. Reflection would reverse this feature. The second star keeps order 6 but loses every mirror.",["Both have order 6","The first has six mirrors","The second has no mirror","The second has order 1","Twelve edges guarantee twelve mirrors"]);

section("Match the display panels",shapes,10,[3],"Trace and label two triangular panels. Use the matching letters to account for every side and angle before adding lengths.",
  ["A mirrored pair","If A, B, C correspond to M, N, P, then CB matches PN. Its name can be reversed to NP without changing its length. The angle BCA has its vertex at C and therefore matches NPM."]);
ask("Reflect a bracket","Triangle ABC has AB = 15 cm, AC = 20 cm and a right angle at A. A reflected bracket is congruent, with A, B, C matching N, M, P. Side MP is 25 cm. Draw and label both triangles. Enter NP in cm, angle MNP in degrees and the length in cm of trim needed round both panels. Explain why flipping preserves the trim length.","s7CornerPartners",[1,3,117,1,3,0],[20,90,120],
  "Label each pair of vertices first. Include both full perimeters.","NP corresponds to AC and measures 20 cm. The angle at N matches the right angle at A. MP matches BC, so the three lengths are 15, 20 and 25 cm.","Reflection reverses orientation but preserves every length. Each panel needs 60 cm, giving ~2\\times60=120~ cm of trim.","ordered");

section("Identify the hidden base",solids,8,[4],"Name a solid from its features. Compare the counts with a pyramid on the same base.",
  ["Three groups of edges","A triangular prism has 3 edges round each end and 3 joining them. A triangular pyramid has one base with 3 edges and 3 edges up to its apex."]);
ask("The display stand","A stand has two matching parallel polygonal ends joined by rectangular faces. It has 14 vertices. Identify the solid and sketch a net. Enter the number of sides on each end, the number of rectangular joining faces, the total number of edges and the number of vertices on a pyramid with the same base.","netCount",[7,0,310],[7,7,21,8],
  "Half the vertices belong to each end. A pyramid replaces one whole end with a single apex.","Each end has seven vertices, so this is a heptagonal prism. Draw seven rectangles in a strip with a heptagon attached on each side of the strip. The edge count is ~7+7+7=21~.","The corresponding pyramid has the seven base vertices plus one apex, making eight vertices.","ordered");

section("Check the architect’s sketches",views,13,[5],"Make three separate drawings on squared paper. Test whether another arrangement could produce all the same drawings.",
  ["Look along each row","Stack heights 1, 3, 1 seen from the right give one column of height 3. Adding a cube to the shortest stack need not change that view. Check the front and top as well before deciding that the change is hidden."]);
ask("Hide an extra exhibit","Build front row 2, 1, 4 and back row 1, 3, 0. Draw the front, right and top views. Add one cube on the front middle stack. Enter the original number of cubes, then the counts of visible unit squares on the original front, right and top drawings. Finally enter the number of drawings changed by the extra cube. Justify your last answer.","s7BlockViews",[2,1,4,1,3,0,324,0],[11,9,7,5,0],
  "Compare the front middle height with its partner behind it, then with the tallest stack in its row.","There are eleven cubes. Front heights 2, 3, 4 give nine squares. Right heights 4 and 3 give seven. The top has five occupied places with the back right empty.","Changing 1 to 2 leaves it below both 3 and 4. The footprint stays fixed and no drawing changes. This gives two different models with the same views.","ordered");

section("Independent check",reader,12,[6,7,8],"Work independently, then use one of the models to show how you checked a conclusion.");
ask("Exit · first return","A plain regular polygon matches for the first time at 40°. Give the number of sides, the number of mirrors and the number of parallel side pairs.","s7PolygonFacts",[9,0,0],[9,9,0],
  "Find how many 40° turns fill a complete revolution.","Nine turns give 360°. This is a regular nonagon with nine mirrors.","Its side count is odd. No side has a parallel opposite partner.","ordered");
ask("Exit · a single change","A square of side 6 cm is compared with a rhombus of the same side length whose smallest angle is 75°. Find the change needed to increase that angle to give a congruent shape. Enter the increase in degrees and the perimeter in cm of the adjusted rhombus.","s7SquarePair",[6,6,75,35,0],[15,24],
  "Keep all four lengths fixed. A square needs right angles.","The smallest angle must increase by ~90-75=15~ degrees. With the rhombus still having four equal sides it is now a square.","Its perimeter stays ~4\\times6=24~ cm. Turning or sliding can now produce an exact fit.","ordered");
ask("Exit · compare two views","A triangular prism has its right-angled end facing you. That end is 5 cm wide and 4 cm high. The prism is 9 cm deep. Draw three views. Enter the number of sides on the front outline, the width of the right view and the width of the top view, both widths in cm.","s7ViewStudio",[2,5,9,4,29,0],[3,9,5],
  "Height disappears in the top view. Width disappears in the right view.","The front outline is a triangle with three sides. The right view is a 9 by 4 rectangle.","The top is a 5 by 9 rectangle. Its width is 5 cm.","ordered");

export const shapesSymmetryReviewDeck=assemble(lowerLessons[43],groups,cards,{model:"s7BlockViews",seed:[2,1,4,1,3,0,324,0]},{
  hook:"A museum needs a badge, a pair of matching brackets and a display of stacked cubes. Which properties can you check from a single drawing?",
  objective:"Use symmetry and regularity to check designs, match congruent shapes and describe solids using properties, nets and three views.",
  success:"I can justify a matching turn, check corresponding lengths and use three drawings to explain which features are hidden.",
  codes:"7Gg.10 · 7Gg.01 · 7Gg.02 · 7Gg.06 · 7Gg.08 · TWM.05",
  homework:"Design an exhibit of your own with a polygonal badge, two congruent supports and two different cube arrangements with the same three views. Mark the successful mirrors and a pair of corresponding angles. Draw a plan and both elevations, and identify the stack that changed.",
  examples,notes:[
    ["Pattern","The outline and every internal mark must coincide. Count the complete turn once."],
    ["Regular polygon","Check both equal side lengths and equal inside angles. An even number of sides gives opposite parallel pairs."],
    ["Congruence","A flip changes the order seen on the page. Corresponding sides and angles still match."],
    ["Solid","Separate the two parallel ends of a prism from the joining faces. Count shared edges once."],
    ["Projection","Keep a fixed front direction. Compare row and column maxima with the occupied places on the floor."]
  ]
});
