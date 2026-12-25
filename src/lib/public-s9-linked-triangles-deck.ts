import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-pythagoras";

const chain="s9LinkedSpan",cable="pyCable",twin="pyTwin";
const start="In triangle ABC the right angle is at B. A second triangle ACD has a right angle at C. ";
section("The same side has two jobs",reader,16,[1,2],
  "Mark both right angles. In triangle ABC the hypotenuse is AC. In triangle ACD that same AC is a leg. Write down its square once and use that exact value in the second calculation.",
  ["From AC to AD","Let AB = 6, BC = 8 and CD = 24 with right angles ABC and ACD. First ~AC^2=36+64=100~. Now ~AD^2=100+576=676~. Take a root just once to find AD = 26."]);
ask("Build a second triangle",start+"AB = 3 cm, BC = 4 cm and CD = 12 cm. Give the lengths AC and AD in cm, in order.",chain,[3,4,12,0,0],[5,13],
  "Calculate the first hypotenuse. Then make it a leg by building the second triangle.","~AC^2=3^2+4^2=25~, giving AC = 5 cm.","~AD^2=25+144=169~, giving AD = 13 cm.","ordered");
ask("An irrational link",start+"AB = 2 m, BC = 3 m and CD = 6 m. Enter the exact value of AC² in m², then AD in m.",chain,[2,3,6,1,0],[13,7],
  "There is no need to write AC as a rounded decimal.","~AC^2=4+9=13~. The shared length is irrational but its square is an integer.","~AD^2=13+36=49~. The second hypotenuse is 7 m.","ordered");
section("Work back or across",reader,13,[3,4],
  "Start with the triangle in which two lengths are known. Subtract squares to find a leg. Pass that square to the other triangle, then decide whether to add or subtract.",
  ["Work backwards","If AD = 17 and CD = 8, then ~AC^2=289-64=225~. If AB = 9, then ~BC^2=225-81=144~ and BC = 12."]);
ask("Find the final leg",start+"AB = 9 cm, BC = 12 cm and AD = 25 cm. How long is CD in cm?",chain,[9,12,10,1,0],20,
  "Use the first triangle to get the shared square. Adjust CD in the model to check your result.","~AC^2=81+144=225~. In ACD the hypotenuse is AD.","~CD^2=625-225=400~, so CD = 20 cm.");
ask("Across the mast","On level ground a vertical mast has a 15 m cable to an anchor 9 m left of its foot. A second cable runs from the same top to an anchor 16 m right of the foot. Find the second cable length in m.",cable,[9,144,16],20,
  "Draw the vertical leg common to the two triangles.","The squared height in m² is ~15^2-9^2=144~. The second cable has square ~144+16^2=400~.","The second length is 20 m.");
section("Keep precision in a design",reader,12,[5],
  "A length need not be a whole number. If the next equation uses its square, keep the integer or fraction already known. Only round the requested length.",
  ["A small rounding trap","With ~h^2=7~, rounding h to 2.6 and squaring gives 6.76. A run of 3 needs the exact ~h^2+9=16~, giving a length of 4."]);
ask("Avoid a rounded height","The peak of a triangular sign is directly above a point on its base. The left edge is 11 m. The base is split into 6 m on the left and 9 m on the right. Give the right edge length to two decimal places in metres.",cable,[6,85,9],"12.88",
  "The two triangles have the same perpendicular height. Keep its square.","The squared height is ~121-36=85~. The right edge has square ~85+81=166~.","~\\sqrt{166}=12.88409\\ldots~ m, giving 12.88 m.","precision");
section("Investigate a whole-number end",reader,13,[6],
  "Choose a target for the final length, square it and work backwards. Predict the effect of swapping the first two legs or changing their sizes. Check a conjecture against a second example.",
  ["Three squares","If the consecutive lengths are 4, 4 and 7 then the final square is ~16+16+49=81~. The final length is 9. Interchanging 4 and 7 changes the shared square but keeps the same total."]);
ask("Design a link",start+"AD must be 11 cm and CD must be 9 cm. AB and BC are positive whole numbers in cm with AB shorter than BC. Find AB and BC in order.",chain,[3,5,9,1,1],[2,6],
  "Find AC squared and list the positive square numbers smaller than it.","~AC^2=121-81=40~. Available squares are 1, 4, 9, 16, 25 and 36.",
  "Only ~4+36~ gives 40. The shorter leg is 2 cm and the longer one 6 cm. Check that ~4+36+81=121~.","ordered");
section("Exit check",reader,6,[7,8,9],"Label each right triangle separately and keep the shared square exact.");
ask("Exit · Two additions",start+"AB = 4 cm, BC = 12 cm and CD = 3 cm. Find AD in cm.",chain,[4,12,3,1,0],13,
  "Square all three given lengths.","The final square is ~16+144+9=169~.","The length AD is 13 cm.");
ask("Exit · Across a roof","A vertical support from a level base splits a roof into two right triangles with horizontal runs 5 m and 9 m. The slope over the 5 m run is 13 m long. How long in metres is the other slope?",twin,[5,12,9],15,
  "Subtract the known run squared from the first slope squared.","The squared height is ~169-25=144~. The second slope squared is ~144+81=225~.","The other slope is 15 m long.");
ask("Exit · Diagnose an error",start+"A pupil records AC² = 26 cm² and CD = 7 cm. Which expression in cm gives AD exactly?",chain,[1,5,7,1,0],"~\\sqrt{26+49}~",
  "The recorded value is already a square.","The second hypotenuse squared is ~AC^2+CD^2=26+49~.","Take the root of that sum, without squaring 26 again.",["~\\sqrt{26+49}~","~\\sqrt{26^2+49}~","~\\sqrt{49-26}~"]);
export const linkedTriangles9Deck=assemble(lowerLessons[177],groups,cards,{model:chain,seed:[4,4,7,0,0]},{
  hook:"Could a chain of two right triangles have an irrational shared length but a whole-number final length?",
  objective:"Link two right triangles through an exact squared length and work forwards or backwards from a target.",
  success:"I can identify the role of a shared side in each triangle and avoid errors from rounding an intermediate result.",
  codes:"9Gg.10 · TWM.01 · TWM.02",
  homework:"Build a chain with three positive whole-number legs, an irrational shared length and a final length of 15. Record the two equations. Swap two legs, test the result and explain what changes.",
  examples,notes:[
    ["Trace the link","Locate the right angles and identify the common side."],
    ["Use a square","If a length is used only through its square, carry that square directly."],
    ["Add or subtract","Add to find a hypotenuse squared. Subtract to find a leg squared."],
    ["Final check","Substitute into both triangle equations before rounding the final length."]
  ]
});
