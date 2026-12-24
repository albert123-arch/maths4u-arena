import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-solids-volume",views="lower-0862-s7-views-surface";

section("Build a record of the changes",reader,17,[1,2],"Draw a solid made of unit cubes. Record its volume, its outside area and the parts visible in each view.",
  ["What to record","For a 2 by 2 by 2 cube there are 8 unit cubes but 24 exposed square faces. On paper make columns for cubes removed, old faces lost, new faces uncovered and final totals. Use a fresh solid for each trial."]);
ask("Set up the investigation","Build a 3 by 3 by 3 cube of 1 cm cubes. Record its volume in cm³, area of one large face in cm² and total surface area in cm². Sketch its front, top and right views.","s7CutLab",[3,0,328,0,0],[27,9,54],
  "All three views should have the same square outline.","Three layers each contain nine cubes. The volume is 27 cm³.","Each large face covers 9 cm². Six faces give 54 cm². All three views show nine occupied squares.","ordered");
ask("Take a corner away","Remove the top front right unit cube from a fresh 3 by 3 by 3 block. Give the number of old square faces lost, new square faces uncovered and the new surface area in cm². Explain why it is no longer a cuboid.","s7CutLab",[3,1,330,0,0],[3,3,54],
  "Turn the block. Check the three squares touching the removed cube inside the original solid.","The removed corner showed a top, front and right face. Three neighbours now each show a new face.","The area is ~54-3+3=54~ cm². The indentation prevents the solid from having six flat rectangular faces.","ordered");

section("Test the position of the cut",views,19,[3,4],"Make a conjecture about the position of a missing cube. Test it against the face count and the three views.",
  ["Count what is hidden","If a unit cube touches four neighbours, two of its six faces were visible. Removing it takes away two squares but reveals four new squares. Record the change as ~4-2=2~ square units."]);
ask("Compare cuts along an edge","Remove just the middle cube of the top front edge of a 3 by 3 by 3 cube. Give its new volume in cm³ and surface area in cm². Which has changed compared with the corner trial?","s7CutLab",[3,2,335,0,0],[26,56],
  "Start from the complete cube again. Count how many neighbours the middle cube touched.","Removing one cube leaves 26 cm³ in both trials.","Here two squares disappear and four appear, giving 56 cm². The volume matches the corner trial but the area is larger.","ordered");
ask("A hollow or a hole?","Remove the central cube of the top face of a new 3 by 3 by 3 cube. Give its surface area in cm². Then make a vertical tunnel through the centre instead. Give the number of occupied squares in the tunnel's front view, then in its top view.","s7CutLab",[3,3,28,0,0],[58,9,8],
  "For a hollow count the new floor too. For the tunnel look straight down. Select cut 5 for the tunnel.","A shallow hollow loses one face and uncovers five, giving 58 cm².","The tunnel leaves all nine front positions occupied. From above the central square is empty, leaving eight positions. A shallow hollow still has a floor.","ordered");

section("Justify a general rule",views,16,[5,6],"Explain another case using neighbours. Use a sketch or the face counter as evidence for a partner.",
  ["Neighbours matter","A unit cube has six faces. If it shows ~e~ outside squares and all other faces touch cubes, removing it loses ~e~ squares and reveals ~6-e~. The change in surface area is ~6-2e~."]);
ask("Two neighbouring cubes","In a 4 by 4 by 4 cube, remove two neighbouring unit cubes from the middle of the top face, both away from the edges. Which statements are true? Explain why the two cuts cannot be counted as separate hollows.","s7CutLab",[4,4,330,0,0],"The volume falls by 2 cm³.|Eight faces become exposed.|The final area is 102 cm².",
  "Count two floor squares and the upright walls around a 2 by 1 opening. Each small cube still has edge 1 cm.","The two missing cubes shared a face. Two outside squares go, two floor squares and six wall squares appear.","Starting with 96 cm² gives ~96-2+8=102~ cm². Two separate hollows would have two more wall squares.",
  ["The volume falls by 2 cm³.","Eight faces become exposed.","The surface grows by 8 cm².","The final area is 102 cm²."]);
ask("Present your rule","For a 5 by 5 by 5 solid of 1 cm cubes, predict the surface areas in cm² after three separate one-cube cuts. Give the corner case, the middle of an edge and an inside position on a face, in order. Test your rule on a different size.","s7CutLab",[5,1,320,0,0],[150,152,154],
  "For the edge case any position between the corners gives the same count. Begin with six 5 by 5 faces.","A corner has three exposed faces, an edge position two and a face interior one. They uncover three, four and five faces respectively.","Starting from 150, add 0, 2 and 4. Only the starting area changes for another size with the same kind of cut.","ordered");

section("Exit · defend the evidence",reader,8,[7,8,9],"Apply the rule independently and explain why the same view can hide a different volume.");
ask("Exit · a larger corner","One corner unit cube is removed from a 6 by 6 by 6 cube. Give the remaining volume in cubic units and the surface area in square units.","s7CutLab",[6,1,320,0,0],[215,216],
  "Do separate calculations for volume and surface area.","The volume falls from 216 to 215.","The original area was 216 square units and the three lost faces have three replacements.","ordered");
ask("Exit · unseen from above","A 4 by 4 by 4 cube loses one cube from the interior of its top face. Give the volume in cubic units and number of occupied squares seen from directly above.","s7CutLab",[4,3,332,0,0],[63,16],
  "Is there a cube below the missing one?","One cube is missing, leaving 63.","Every column still has a cube, so all 16 positions are occupied.","ordered");
ask("Exit · all the way through","Drill out a one-cube-wide vertical column away from the edges of a 4 by 4 by 4 cube. All four cubes in the column go. Give the remaining volume in cubic units and the new surface area in square units.","s7CutLab",[4,5,330,0,0],[60,110],
  "Two openings remove two squares. Count four inside walls.","Four cubes go from 64, leaving 60. The shaft has four walls each of area four.","The area changes from 96 to ~96-2+16=110~ square units.","ordered");

export const removingCubesDeck=assemble(lowerLessons[80],groups,cards,{model:"s7CutLab",seed:[3,0,330,0,0]},{
  hook:"Can you make a solid smaller and give it more surface to paint? Predict the best place to remove one cube and convince someone with a drawing.",
  objective:"Investigate changes to properties, views, volume and exposed area when unit cubes are removed.",
  success:"I can distinguish faces lost from faces uncovered and explain how equal volumes can have different surface areas.",
  codes:"7Gg.06 · 7Gg.07 · 7Gg.08 · 7Gg.09",
  homework:"Make a poster comparing two ways to remove two cubes from a 5 by 5 by 5 block. Include front and top views, both volumes and surface areas. Explain the effect of a shared face.",
  examples,notes:[
    ["Record","Start each experiment with a whole cube of the same size."],
    ["Volume","Every unit cube removed lowers the volume by one cubic unit."],
    ["Surface","Subtract exposed faces lost and add faces newly uncovered."],
    ["Views","A missing cube can be hidden by another cube on the same line of sight."],
    ["Evidence","Test a prediction on another size and explain the result using neighbours."]
  ]
});
