import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-linear-systems";

const board="s9RowOps",bars="s9SupplyRows";
const rows=(a:number,b:number,c:number,d:number,e:number,f:number)=>[a,b,c,d,e,f,1,1,0,0];
section("Prepare a matching column",reader,24,[1,2,3,4,6,7,8],
  "Multiply every term, including the total, by the same non-zero number. Add opposite coefficients or subtract equal ones. Check the solution in both original equations. For pairs give x then y.",
  ["Scale once","For x + 2y = 11 and 3x + y = 13, triple the first to get 3x + 6y = 33. Subtract the second equation. Then 5y = 20 gives y = 4 and x = 3. Check 9 + 4 = 13."]);
ask("Copy the entire row","For 2x − y = 7 and 6x + 5y = 13, triple the first equation. Give its x coefficient, y coefficient and total.",board,rows(2,-1,7,6,5,13),[6,-3,21],
  "Multiply all three entries by 3.","The left side becomes 6x − 3y.","The same operation gives 3 × 7 = 21 on the right.","ordered");
ask("Use the scaled row","Solve 2x − y = 7 and 6x + 5y = 13.",board,rows(2,-1,7,6,5,13),[3,-1],
  "Use the second equation minus three copies of the first.","Then 8y = 13 − 21 = −8, so y = −1.","Now 2x + 1 = 7 gives x = 3. Check 18 − 5 = 13.","ordered");
ask("Double and add","Solve x + 3y = 13 and 4x − 6y = −2.",board,rows(1,3,13,4,-6,-2),[4,3],
  "Double the first row to produce +6y.","Adding gives 6x = 24, hence x = 4.","Now 3y = 9 gives y = 3. Check 16 − 18 = −2.","ordered");
ask("Scale the second","Solve 8x + 3y = −4 and 2x − y = −8.",board,rows(8,3,-4,2,-1,-8),[-2,4],
  "Multiply the second row by 4.","Subtract 8x − 4y = −32 from the first row. Then 7y = 28 gives y = 4.","The second rule gives 2x = −4, so x = −2. Check −16 + 12 = −4.","ordered");
ask("Keep both signs","Solve −3x + 2y = −9 and 6x + 5y = 9. Use an exact fraction where needed.",board,rows(-3,2,-9,6,5,9),["7/3",-1],
  "Double the first equation and add the second.","This gives 9y = −9, hence y = −1.","Then −3x − 2 = −9 gives x = 7/3. Check 14 − 5 = 9.","ordered");
ask("Work across zero","Solve 5x − 2y = 7 and x + 4y = −3.",board,rows(5,-2,7,1,4,-3),[1,-1],
  "Use twice the first plus the second.","Then 11x = 14 − 3 = 11 and x = 1.","Now 1 + 4y = −3 gives y = −1. Check 5 + 2 = 7.","ordered");
ask("Two opposite y terms","Solve 3x + 2y = 5 and 6x − 4y = 2.",board,rows(3,2,5,6,-4,2),[1,1],
  "Multiply the first equation by 2.","Adding gives 12x = 12 and x = 1.","Now 2y = 5 − 3 = 2 and y = 1. Check 6 − 4 = 2.","ordered");
ask("One scaling, two choices","Solve 2x + y = 8 and 6x − 2y = 9.",board,rows(2,1,8,6,-2,9),[2.5,3],
  "Double the first row to eliminate y or triple it to eliminate x.","Doubling and adding gives 10x = 25, hence x = 2.5.","Then y = 8 − 5 = 3. Check 15 − 6 = 9.","ordered");

section("Turn information into equations",reader,14,[9,10,11,13],
  "Name the two unknowns. Translate one independent condition at a time. Opposite sides of a rectangle are equal. Check that lengths are positive and any digits are whole numbers from 0 to 9.",
  ["A frame","A rectangle has perimeter 30 cm and length twice its width. With length x and width y, x + y = 15 and x = 2y. Hence 3y = 15. The dimensions 10 cm by 5 cm satisfy both conditions."]);
ask("Measure the frame","A rectangle has perimeter 38 cm. Two lengths and one width total 31 cm. Give the length then the width in cm.",bars,[8,5,2,2,2,1,0,0],[12,7],
  "Both long edges and both short edges count in the perimeter.","Subtract 2x + y = 31 from 2x + 2y = 38 to obtain y = 7.","Then 2x = 24 gives x = 12. Check 24 + 14 = 38.","ordered");
ask("A second rectangle","Three lengths and two widths total 41 cm. The perimeter is 30 cm. What is the area in square centimetres?",bars,[7,3,3,2,2,2,0,0],44,
  "Compare 3x + 2y with 2x + 2y.","Subtract the perimeter to find x = 11. Then 2y = 30 − 22 = 8 and y = 4.","The area is 11 × 4 = 44 square centimetres.");
ask("A number puzzle","Two numbers x and y sum to 17. Twice x exceeds y by 4. Give x then y.",board,rows(1,1,17,2,-1,4),[7,10],
  "Write 2x − y = 4.","Add x + y = 17 to obtain 3x = 21, so x = 7.","Then y = 10. Check 14 − 10 = 4.","ordered");
ask("Place value","The digits of a two-digit number sum to 11. With tens digit x and units digit y, 2x + 3y = 26. Find the number.",board,rows(1,1,11,2,3,26),74,
  "Subtract twice the digit sum from the second equation.","This gives y = 26 − 22 = 4, then x = 7.","The number is 10x + y = 74. Check 14 + 12 = 26.");
ask("Check a proposed model","The cost of a ticket x is $3 more than twice a pass price y. Which equation models this?",board,rows(1,-2,0,1,1,15),"x − 2y = 3",
  "Start with twice the pass price and add 3.","The statement gives x = 2y + 3.","Subtract 2y from both sides to get x − 2y = 3.",["2x − y = 3","x − 2y = 3","x + 2y = 3"]);
section("Test a design",reader,14,[14,15,16,17,18],
  "Use one variable for each unit price or tile area. Each strip shows a combination of the same two quantities. Adjust both values to test your algebra.",
  ["Packing strips","Two long strips and three short strips span 18 cm. A long and a short span 8 cm. Remove twice the second combination from the first to leave a short strip of 2 cm. Each long strip measures 6 cm."]);
const cafe=[4,3,2,3,1,1,1,0],tiles=[5,2,3,2,1,4,2,0];
ask("Café receipts","Two wraps and three juices cost $18. A wrap and a juice cost $8. Find the price in dollars of a wrap, then a juice.",bars,cafe,[6,2],
  "Double the second order.","Compare 2x + 3y = 18 with 2x + 2y = 16. The additional juice costs $2.","Then a wrap costs $6. Check 12 + 6 = 18.","ordered");
ask("Order for a team","Two wraps and three juices cost $18, and one of each costs $8. What will four wraps and five juices cost in dollars?",bars,cafe,34,
  "Combine one larger order with two smaller orders.","The counts become 2 + 2 wraps and 3 + 2 juices.","The total is 18 + 2 × 8 = 34 dollars.");
ask("Two tile panels","Three long tiles and two short ones cover 30 unit squares. One long and four short cover 20. Give the areas of one long and one short tile in that order.",bars,tiles,[8,3],
  "Double the first count to match four short tiles.","Subtract the second equation from 6x + 4y = 60. Thus 5x = 40 and x = 8.","Then 4y = 12, so y = 3. Check 24 + 6 = 30.","ordered");
ask("Check a proposed border","Panels with counts (3 long, 2 short) and (1 long, 4 short) cover 30 and 20 unit squares. How many unit squares do five long and one short tile cover?",bars,tiles,43,
  "First recover the individual areas.","Twice the first panel less the second gives five long tiles covering 40. Each long covers 8 and each short covers 3.","So five long and one short cover 40 + 3 = 43.");
ask("Repeated information","Two long and three short tiles cover 25 squares. Four long and six short cover 50. Does this determine the two areas uniquely if positive real areas are allowed?",bars,[5,3,2,3,4,6,2,0],"No",
  "Compare the counts and the totals.","All three entries of the second equation are double the first.","Both (8, 3) and (5, 5) work. Even with distinct areas, (11, 1) also works.",["Yes","No"]);
section("Exit check",reader,8,[19,20,21],"Scale, solve and check whether a model is possible.");
ask("Exit · Scale","The second rule is 3x − 2y = 11. To match the x coefficient in 9x + y = 12, what must its right side become?",board,rows(9,1,12,3,-2,11),33,
  "Find the factor taking 3 to 9.","Multiply every term by 3.","The new row is 9x − 6y = 33.");
ask("Exit · Eliminate","Solve 3x − y = 4 and 2x + 3y = 10 in x, y order.",board,rows(3,-1,4,2,3,10),[2,2],
  "Triple the first equation and add.","Then 11x = 22, so x = 2.","From 6 − y = 4 get y = 2. Check 4 + 6 = 10.","ordered");
ask("Exit · Receipts","One wrap and two juices cost $12. Two wraps and four juices are charged at $25 with no fees. How many dollars too high is the second charge?",bars,[6,3,1,2,2,4,1,0],1,
  "The second order is twice the first.","Twice the first total is $24.","The charge is $25 − $24 = $1 too high. No fixed price pair fits both receipts.");
export const scaledRows9Deck=assemble(lowerLessons[237],groups,cards,{model:bars,seed:cafe},{
  hook:"How can you make two orders comparable without changing a single price?",
  objective:"Scale one equation before eliminating and model independent conditions using two unknowns.",
  success:"I can scale every term, solve the system and explain whether the result makes sense in context.",
  codes:"9Ae.06 · TWM.07",
  homework:"Write two receipts for the same two products. Make one item count three times its count on the other receipt. Solve your system and explain how to spot a dependent pair of receipts.",
  examples,notes:[
    ["Scale","Multiply every column by the same non-zero factor."],
    ["Eliminate","Match one column, then add or subtract as appropriate."],
    ["Geometry","A rectangle has two copies of each dimension."],
    ["Units","Keep item counts and costs distinct."],
    ["Critique","A multiple of a known condition gives no new information."]
  ]
});
