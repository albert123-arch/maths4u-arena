import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-solids";

const plan="s8PackFaces",table="s8BoxContest";
section("Make a cutting brief",reader,10,[1,2],
  "Make a closed cuboid from a square sheet. Edges are positive whole centimetres. Cut six separate rectangular faces along the centimetre grid. You may turn pieces, but cannot overlap them. Ignore tabs, joins and the width of cuts. Try the cuts on paper before revealing the plan.",
  ["Six pieces","A 1 by 2 by 3 cuboid needs two 1 by 2, two 1 by 3 and two 2 by 3 faces. They cover ~2(2+3+6)=22~ cm² and enclose 6 cm³. The area tests the supply of card. The volume scores the design."]);
ask("Count all the card","On an 8 cm square sheet, plan a 2 by 3 by 4 cm cuboid. Sketch all six faces. How many square centimetres must be cut out?",plan,[8,2,3,4,36,0],52,
  "Write the three different pairs of edge lengths.","The face areas are 6, 8 and 12 cm², each used twice.","Double their sum to get 52 cm². Check the six pieces against the model.");
ask("Finish the first trial","Use an 8 cm square sheet for a 2 by 3 by 4 cm cuboid. Arrange the pieces and count the unused squares. Give the waste in cm² followed by the capacity in cm³.",plan,[8,2,3,4,32,0],[12,24],
  "Find the total area of the sheet, then check that the pieces fit.",
  "Two 3 by 4 faces fill a 6 by 4 strip. Put two 2 by 4 faces and two 2 by 3 faces side by side in the lower half.",
  "The spare area is ~64-52=12~ cm². The volume is ~2\\times3\\times4=24~ cm³.","ordered");
section("Test a tempting cube",reader,12,[3,4],
  "A large total area does not guarantee a layout. On an 8 by 8 grid draw vertical and horizontal lines at 2.5 and 5.5. Think about where a square with a whole-number starting point must lie.",
  ["A position test","A 3 cm grid-aligned interval on a ruler of length 8 can start at 0, 1, 2, 3, 4 or 5. The first three intervals contain 2.5 inside. The last three contain 5.5 inside. The same observation works vertically."]);
ask("Does it pass the area test?","A cube has edge 3 cm. Compare the area of its six faces with an 8 cm square sheet. How many cm² larger is the sheet than the required total area?",plan,[8,3,3,3,35,0],10,
  "This calculation tests only the quantity of card.","Six 3 by 3 squares have total area ~6\\times9=54~ cm².","The sheet has ~64-54=10~ cm² more than the required area.");
ask("Four marked points","Place four dots with both coordinates chosen from 2.5 and 5.5 on an 8 by 8 grid. How many separate grid-aligned 3 by 3 squares can fit at most? Use the dots to justify your answer.",plan,[8,3,3,3,32,0],4,
  "Show that each square must contain at least one dot strictly inside it.",
  "Every 3-unit span contains either 2.5 or 5.5. Each square therefore takes a different dot, so at most four fit.",
  "A 2 by 2 array of squares fits in a 6 by 6 corner. Four is achievable, but the cube needs six.");
section("Find the best volume",reader,16,[5,6],
  "List ordered edge lengths ~a\\le b\\le c~. With an 8 cm square the area limit is ~ab+ac+bc\\le32~ after dividing by two. For each a and b, try the greatest possible c. Record whether a cutting plan exists.",
  ["Eliminate a case","If a is 4, every face has area at least 16 cm². The six faces would need at least 96 cm². So possible shortest edges are 1, 2 and 3. For ~a=2,b=3~, solve ~6+5c\\le32~. The longest possible c is 5."]);
ask("Keep the shortest edge at two","For the 8 cm square sheet, fix a = 2 cm. Find the greatest possible c from the area test when b is 2, 3 and 4 cm. Enter the three lengths in that order.",table,[8,2,3,5,35,0,0],[7,5,4],
  "Use ~c\\le(32-ab)/(a+b)~ and round down to an integer. This step uses area only.",
  "For b equal to 2, 3 or 4 the upper bounds are ~28/4~, ~26/5~ and ~24/6~.",
  "The greatest integers are 7, 5 and 4. The first design still fails the grid layout test.","ordered");
ask("Prove the winner","Find the largest volume in cm³ possible from one 8 cm square sheet under the grid rules. Compare all shortest edges, then draw a working layout.",table,[8,2,4,4,29,0,0],32,
  "Test a = 1, 2 and 3 separately. Look for a bound and a way to reach it.",
  "For a = 1 the largest allowed volumes for b = 1, 2, 3, 4 are 8, 16, 21, 20. For a = 2 the bounds are 28, 30, 32. For a = 3 only the cube passes the area test, with volume 27.",
  "Put two 4 by 4 squares across the top half. Four 2 by 4 rectangles fill the bottom half. The 2 by 4 by 4 box reaches 32 cm³.");

section("Change the sheet",reader,16,[7,8,10],
  "Compare the best available designs on other square grids. Predict a winner, then check the face layout. The comparison table tries every valid grid position for each face, allowing quarter turns. A failed trial by hand alone does not prove a design impossible.",
  ["A useful record","For each design record a, b, c, surface area, volume and whether the six faces fit. Keep even the failures. A higher volume may need a layout that no grid allows."]);
ask("A smaller square","Under the same cutting rules use a 6 cm square sheet. Which is the greatest possible volume in cm³?",table,[6,2,2,2,36,0,0],12,
  "The sum of the three different face products can be at most 18. Try shortest edges 1 and 2.",
  "With shortest edge 1 the best area bound gives 10 cm³. With a = b = 2, c can reach 3. Larger b cannot pass with a = 2.",
  "Four 2 by 3 rectangles occupy two rows of two in a 4 by 6 strip. Put the two 2 by 2 squares in the remaining strip. Volume 12 cm³ is attainable.");
ask("A seven-centimetre sheet","On a 7 cm square sheet compare a 2 by 2 by 5 cm box with a 2 by 3 by 3 cm box. Use the layout search to decide which can be cut. What is the greater achievable volume in cm³ from these two options?",table,[7,2,2,5,31,0,0],18,
  "Both pass the area test. Check the two plans independently.",
  "The six faces of the 20 cm³ box do not all fit the grid. For the other box place two 3 by 3 squares in the top three rows.",
  "Below them put two upright 2 by 3 pieces together, then stack two 3 by 2 pieces beside them. This proves the 18 cm³ box fits.");
ask("Record a counterexample","Check the 9 cm square sheet. A 3 by 4 by 4 box appears to beat a 2 by 4 by 5 box. What is the volume in cm³ of the better feasible design of these two?",table,[9,3,4,4,30,0,0],40,
  "The first surface uses 80 cm² and the second 76 cm². Do the cuts work?",
  "The exhaustive grid check rejects the first set. Place two 4 by 5 faces side by side on top. In the remaining four rows, stack two 5 by 2 faces next to two upright 2 by 4 faces.",
  "The second layout fits, giving ~2\\times4\\times5=40~ cm³.");
ask("A larger sheet","On a 10 cm square sheet, prove the best volume in cm³. Test the 4 cm cube first. Then try a box with three consecutive edge lengths.",table,[10,4,4,4,35,0,0],60,
  "The only area candidate above 60 cm³ is the cube. Try four dots using coordinates 3.5 and 6.5.",
  "Each 4 by 4 grid square must contain a dot, so six cannot fit. The next candidate is 3 by 4 by 5. Use coordinates measured from the top left.",
  "Place 4 by 5 faces at (0,0), (6,4), 3 by 5 faces at (0,5), (3,5) and 3 by 4 faces at (4,0), (7,0). The six fit and enclose 60 cm³.");
section("Exit check",reader,6,[11,12,13],"Separate the area bound, the layout and the volume in each argument.");
ask("Exit · Face area","What is the combined area in cm² of the six faces of a closed 2 by 3 by 5 cm cuboid?",plan,[8,2,3,5,36,0],62,
  "Count equal opposite faces.","The face areas are 6, 10 and 15 cm², twice each.","The surface area is ~2(6+10+15)=62~ cm².");
ask("Exit · A sufficient check?","Is a combined face area below the sheet area always enough to prove that all six grid-aligned faces fit?",plan,[8,3,3,3,34,0],"No",
  "Return to the four dots in the cube investigation.","Six squares of side 3 have area 54, less than 64.","Only four such squares fit on the 8 by 8 grid. One counterexample settles the claim.",["Yes","No"]);
ask("Exit · A bigger offcut","A 2 by 4 by 5 cm cuboid is made from a 9 cm square sheet. How many square centimetres are unused?",plan,[9,2,4,5,30,0],5,
  "Subtract the surface area, not the volume.",
  "The six faces use ~2(8+10+20)=76~ cm².","The offcuts total ~81-76=5~ cm².");

export const biggestCuboid8Deck=assemble(lowerLessons[163],groups,cards,{model:plan,seed:[8,2,3,4,32,0]},{
  hook:"A sheet has more card than the total area of six squares. Why might you still be unable to make the cube?",
  objective:"Find and justify a largest-volume cuboid by testing surface area, arranging six grid-aligned faces and bounding the alternatives.",
  success:"I can give a cutting plan, identify an impossible proposal and explain why a larger volume cannot be achieved.",
  codes:"8Gg.08 · TWM.02",
  homework:"Investigate a 9 cm square sheet. List all ordered designs with volume at least 40 cm³ and enough total card. Show a layout for each feasible design. Explain how the answer might change if every face had to be connected in one net.",
  examples,notes:[
    ["Rules","Use six separate rectangular pieces with positive whole-number edges on grid lines."],
    ["Surface","~2(ab+bc+ca)~ square units of card."],
    ["Capacity","~abc~ cubic units inside."],
    ["Bound","Order the edges and eliminate designs with too much area."],
    ["Evidence","Give a layout for the winning design and rule out all larger volumes."]
  ]
});
