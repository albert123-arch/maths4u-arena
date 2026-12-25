import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-equations-limits";

const ray="s8Ray",range="s8Range",both="s8Both",mirror="iqMove",graph="s9CompareRules";
const integer=" Give the smallest and largest integer solutions in that order.";
section("Why the sign changes",reader,15,[1,3,4,5,6,8,9],
  "On a number line, smaller numbers are farther left. Negating two different numbers reflects them in zero and swaps their order. Multiplying or dividing by any negative number reverses an inequality. Adding or subtracting the same value preserves the order.",
  ["Check either side","Solve ~7-2x>1~. Subtracting 7 gives ~-2x>-6~. Divide by −2 and reverse the sign to get ~x<3~. At x = 2 the left side is 3. At 3 it equals 1, so the boundary is excluded."]);
ask("At least","A tank must contain at least 6 litres. Which inequality describes the allowed volumes x in litres?",ray,[5,1,0,6],"x ≥ 6",
  "Can the tank contain exactly 6 litres?","At least allows equality and every larger value.","Use a solid point at 6 and an arrow to the right.",["x > 6","x ≥ 6","x ≤ 6"]);
ask("Read a ray","A number line has a ring at −3 and shading towards smaller numbers. Give the greatest allowed integer.",ray,[-3,0,0,-3],-4,
  "An open ring excludes its own value.","The rule is x < −3.","The first integer to the left of −3 is −4.");
ask("Reflect in zero","Start with ~-7<-2~. Reflect both values in zero and keep the images in their original written order. Which statement is now true?",mirror,[-7,-2,-1,0],"7 > 2",
  "Multiply each value by −1.","The left point moves to 7 and the right point to 2.","Seven lies to the right of two, so the sign reverses.",["7 < 2","7 > 2","−7 > −2"]);
ask("A positive divisor","Solve ~4x+3<27~. Choose the complete set of real solutions.",graph,[2,4,3,0,27,0,0],"x < 6",
  "Subtract 3 on both sides.","4x < 24. Division by positive 4 preserves the order.","x < 6. At 6 the two sides are equal.",["x ≤ 6","x > 6","x < 6"]);
ask("A negative divisor","Solve ~9-3x\\leq 24~. Choose the complete solution.",graph,[0,-3,9,0,24,1,0],"x ≥ −5",
  "First subtract 9.","−3x ≤ 15. Divide both sides by −3 and reverse the inequality.","x ≥ −5 includes the input that gives exactly 24.",["x ≤ −5","x ≥ −5","x > −5"]);
ask("Variables on both sides","Solve ~2x+11>5x-1~. Give the greatest integer satisfying the result.",graph,[2,2,11,5,-1,2,0],3,
  "Subtract 2x, then add 1.","12 > 3x, so x < 4.","The integer 3 works. At 4 both sides give 19.");
ask("A floor panel","A rectangle has length 6 m and width (x + 1) m, where x is positive. The area must be no more than 48 m². Select the area constraint.",graph,[3,6,6,0,48,1,0],"6(x + 1) ≤ 48",
  "The length multiplies the complete width.","No more than includes the maximum.","The area is 6(x + 1), so it must be at most 48.",["6x + 1 ≤ 48","6(x + 1) ≤ 48","6(x + 1) > 48"]);
ask("Bound the parameter","For a positive x satisfying ~6(x+1)\\leq48~, draw the full solution interval. Which notation matches it?",range,[0,6,0,0,5,0],"0 < x ≤ 7",
  "Solve the area constraint and retain positivity.","x + 1 ≤ 8 gives x ≤ 7.","Combine x > 0 with x ≤ 7. Use a ring at zero and a filled point at 7.",["0 ≤ x < 7","0 < x ≤ 7","0 < x ≤ 8"]);
ask("A feasible width","A floor panel 6 m long has width (x + 1) m. Its area must be at most 48 m². Find the largest possible width in metres.",graph,[4,6,6,0,48,1,0],8,
  "Do you need the width or the parameter?","The maximum value of x is 7.","The width is then 7 + 1 = 8 m. Check 6 × 8 = 48.");

section("From algebra to a number line",reader,19,[10,11,12,15,16,19,20,21,22],
  "Sketch each answer first. A hollow endpoint excludes equality and a filled endpoint permits it. For a double inequality apply the operation to all three parts. If the order reverses, read the result from the smaller end again.",
  ["Two reversals","From ~-3<5-2x\\leq11~, subtract 5 to give ~-8<-2x\\leq6~. Divide all three parts by −2. Now ~4>x\\geq-3~, or ~-3\\leq x<4~. Test both ends."]);
ask("When order disappears","Start with 2 < 7 in the transformation lab. Which common multiplier makes the images equal, so the original order cannot be recovered?",mirror,[2,7,-2,0],0,
  "Find when 2k = 7k.","Subtracting gives 5k = 0.","Only k = 0 collapses both points to the same value.");
ask("First ray","Solve ~3x-5\\geq10~ for all real x.",graph,[0,3,-5,0,10,3,0],"x ≥ 5",
  "Add 5 before dividing.","3x ≥ 15.","Dividing by 3 gives x ≥ 5.",["x ≥ 5","x > 5","x ≥ 15"]);
ask("Draw the first ray","Sketch the solution to ~3x-5\\geq10~. How should the endpoint and arrow appear?",ray,[4,0,0,5],"Filled at 5, arrow right",
  "Test x = 5 and x = 6.","Both satisfy the inequality, but x = 4 fails.","The endpoint is included and the ray extends to larger values.",["Open at 5, arrow right","Filled at 5, arrow right","Filled at 5, arrow left"]);
ask("Second ray","Solve ~-4x+1>13~ for all real x.",graph,[0,-4,1,0,13,2,0],"x < −3",
  "Take 1 from both sides.","−4x > 12. Divide by −4.","The inequality reverses, giving x < −3.",["x < −3","x > −3","x ≤ −3"]);
ask("Inspect the second ray","Draw the solution to ~-4x+1>13~. Which pair of inputs both lie on the shaded part?",ray,[-2,0,1,-3],"−5 and −4",
  "The endpoint is −3.","Strictly smaller inputs work. At −3 the left side is exactly 13.","Both −5 and −4 lie to the left of the open endpoint.",["−3 and −2","−5 and −4","−4 and −3"]);
ask("Collect on the right","Solve ~2x-6\\leq5x+6~.",graph,[1,2,-6,5,6,1,0],"x ≥ −4",
  "Move the smaller multiple to the right.","Subtract 2x and 6 from each side, giving −12 ≤ 3x.","−4 ≤ x means x ≥ −4.",["x ≤ −4","x ≥ 4","x ≥ −4"]);
ask("Test the closed endpoint","Draw the ray for ~2x-6\\leq5x+6~. Evaluate the common value of the two expressions at its endpoint.",ray,[-4,1,1,0],-14,
  "Where do the two expressions agree?","Solve −12 = 3x to obtain x = −4.","2(−4) − 6 = −14 and 5(−4) + 6 = −14.");
ask("Enter a strip","Solve ~-7<2x+1<11~.",range,[-2,6,0,1,0,0],"−4 < x < 5",
  "Use the same operation on all parts.","Subtract 1 to obtain −8 < 2x < 10.","Divide by 2. The strict signs exclude both endpoints.",["−3 < x < 6","−4 < x < 5","−4 ≤ x ≤ 5"]);
ask("Mark its integers","Draw ~-7<2x+1<11~ and count the allowed integers.",range,[-4,5,0,0,1,0],8,
  "Mark the open ends before counting.","−4 < x < 5 allows −3 through 4.","There are 4 − (−3) + 1 = 8 integers including zero.");
ask("One closed end","Solve ~-11\\leq3x+1<7~.",range,[-3,3,0,1,1,0],"−4 ≤ x < 2",
  "Subtract 1 throughout.","−12 ≤ 3x < 6.","Divide by positive 3, keeping equality at the lower end.",["−4 < x ≤ 2","−4 ≤ x < 2","−4 ≤ x ≤ 2"]);
ask("Locate the included end","Draw the solution to ~-11\\leq3x+1<7~. Give the coordinate of the filled point.",range,[-4,2,0,0,1,0],-4,
  "Equality is allowed at the lower limit.","Solve 3x + 1 = −11.","x = −4 is included. The point x = 2 is open.");
ask("A decreasing middle expression","Solve ~-4<8-2x\\leq12~.",both,[-4,4,1,1,0,0],"−2 ≤ x < 6",
  "Subtract 8 then divide every part by −2.","−12 < −2x ≤ 4 becomes 6 > x ≥ −2.","Read from smaller to larger. The closed endpoint is now on the left.",["−2 < x ≤ 6","−2 ≤ x < 6","−6 ≤ x < 2"]);
ask("Integer endpoints","Draw the interval for ~-4<8-2x\\leq12~."+integer,both,[-2,6,1,0,1,0],[-2,5],
  "Test x = −2 and x = 6 separately.","At −2 the expression equals 12. At 6 it equals −4.","The interval includes −2 and stops just before 6. Its greatest integer is 5.","ordered");

section("Combine constraints",reader,20,[23,24,25,27,29,30,31],
  "Translate each phrase separately. Use the common part of the solutions when both conditions must hold. Decide whether the context allows fractions and whether a boundary can actually be reached.",
  ["A shared budget","A ticket costs x dollars and a seat upgrade costs another 4 dollars. Two upgraded tickets may cost at most 30 dollars. Then ~2(x+4)\\leq30~, so ~x\\leq11~. Two tickets at the top price use the full budget."]);
ask("Two grants","A club can spend at most 29 dollars on two awards. The larger award is 6 dollars more than the smaller. Cents are allowed. Give the maximum smaller and larger awards in dollars, in that order.",graph,[8,2,6,0,29,1,0],[11.5,17.5],
  "Let the smaller award be x.","Then 2x + 6 ≤ 29, so x ≤ 11.50.","The larger amount is at most 17.50. The two maxima together cost exactly 29 dollars.","ordered");
ask("A falcon display","A keeper feeds a falcon 2x grams in the morning and 5 grams later. The total must exceed 17 grams but be at most 23 grams. Select the rule.",both,[5,9,0,1,6,0],"17 < 2x + 5 ≤ 23",
  "Read the two verbal limits separately.","Exceed means strictly greater. At most includes the upper value.","Use a strict sign next to 17 and allow equality at 23.",["17 ≤ 2x + 5 < 23","17 < 2x + 5 ≤ 23","17 < 2(x + 5) ≤ 23"]);
ask("Whole measures","For the falcon display, ~17<2x+5\\leq23~ and x is a whole number. Give all possible values of x.",both,[6,9,0,1,7,0],[7,8,9],
  "Remove the extra 5 grams.","12 < 2x ≤ 18 gives 6 < x ≤ 9.","The values 7, 8 and 9 give 19, 21 and 23 grams.");
ask("An operating range","A sensor reads 3x − 2. It must read at least −8 and less than 10. Find the interval of x.",both,[-2,5,0,0,2,0],"−2 ≤ x < 4",
  "Write the constraint as one chain.","−8 ≤ 3x − 2 < 10 gives −6 ≤ 3x < 12.","Divide by 3 to obtain −2 ≤ x < 4.",["−2 < x ≤ 4","−2 ≤ x < 4","−2 ≤ x ≤ 4"]);
ask("A fractional reading","A sensor reads 3x − 2 and needs a reading in the range ~-8\\leq3x-2<10~. Which of these values of x is acceptable?",both,[-2,4,1,0,2,0],"3.75",
  "Try each value by substitution.","The interval for x is −2 ≤ x < 4.","At 3.75 the reading is 9.25. The other inputs give a reading outside the range.",["−2.25","3.75","4"]);
ask("Two gate checks","A game accepts x when ~4x+1>9~ and ~3x-4\\leq14~. Which pair of conditions is equivalent?",both,[1,7,1,1,3,0],"x > 2 and x ≤ 6",
  "Solve each condition independently.","The first gives 4x > 8. The second gives 3x ≤ 18.","Keep both x > 2 and x ≤ 6.",["x ≥ 2 and x < 6","x > 2 and x ≤ 6","x > 2 and x ≥ 6"]);
ask("Count the settings","How many integer settings satisfy both ~4x+1>9~ and ~3x-4\\leq14~?",both,[2,6,0,1,2,0],4,
  "Mark the common part of the rays.","2 < x ≤ 6.","The allowed integers are 3, 4, 5 and 6.");
ask("Competing machines","Press A prints 7x + 8 sheets and press B prints 4x + 32 sheets after x complete minutes. From which whole minute has A printed strictly more than B?",graph,[4,7,8,4,32,2,0],9,
  "Equality is too early.","7x + 8 > 4x + 32 gives 3x > 24, so x > 8.","At minute 9 the totals are 71 and 68. At 8 they are equal.");
ask("The enclosure","A rectangular pen 5 m wide has length (x + 2) m, where x is a positive whole number. Area must be at least 30 m² and perimeter must be less than 30 m. Give all possible x.",both,[4,8,1,0,4,0],[4,5,6,7],
  "Area and perimeter impose different conditions.","5(x + 2) ≥ 30 gives x ≥ 4. Also 2(5 + x + 2) < 30 gives x < 8.","Only the integers 4, 5, 6 and 7 meet both restrictions.");

section("Exit check",reader,6,[32,33,34],
  "Explain the reversal in words. Label endpoints carefully, then decide whether your answer fits the context.");
ask("Exit · A negative coefficient","Solve ~5-4x\\geq17~. Choose the whole ray.",graph,[0,-4,5,0,17,3,0],"x ≤ −3",
  "Subtract 5 and examine the multiplier.","−4x ≥ 12. Divide by −4 and reverse the direction.","x ≤ −3 includes the boundary because equality is permitted.",["x ≥ −3","x ≤ −3","x < −3"]);
ask("Exit · Integer span","Solve ~-5\\leq2x-1<9~."+integer,both,[-3,5,0,1,0,0],[-2,4],
  "Add 1 to all three parts.","−4 ≤ 2x < 10, so −2 ≤ x < 5.","Take −2 at the closed end and 4 as the last integer below 5.","ordered");
ask("Exit · Room on the shelf","A shelf has 83 cm free. Reserve 11 cm for a sign. Each file occupies 8 cm. What is the greatest number of files that fit if at least 1 cm must remain unused?",graph,[4,8,11,0,82,1,0],8,
  "Account for every centimetre, including the gap.","8x + 11 ≤ 82, so x ≤ 71/8 = 8.875.","Eight files fit. Nine files and the sign would leave no gap.");

export const bounds9Deck=assemble(lowerLessons[221],groups,cards,{model:mirror,seed:[-6,3,-1,0]},{
  hook:"When two numbers change places on a number line, which part of the inequality must change too?",
  objective:"Translate conditions into linear inequalities, justify a sign reversal and combine solutions on a number line.",
  success:"I can test a boundary, draw a complete interval and distinguish a real range from the feasible whole numbers in it.",
  codes:"9Ae.07",
  homework:"Choose two price plans with different fixed charges and different rates per hour. Decide when the first is cheaper. Draw your solution and test a value on each side of the boundary. Repeat for whole hours only.",
  examples,notes:[
    ["Strict","An open ring excludes equality."],
    ["Inclusive","A filled point allows the boundary."],
    ["Reflect","A negative multiplier or divisor reverses the order."],
    ["Intersection","Keep only inputs that pass both checks."],
    ["Context","Decide whether a limit can be attained and whether fractions make sense."]
  ]
});
