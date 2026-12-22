import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {chain,solve,type InequalitiesModel} from "./public-inequalities-tools";

const {groups,cards,examples,section,ask}=lessonCards<InequalitiesModel>();
const rays="inequalities-one-sided-number-line",both="inequalities-bounded-number-line";
const algebra="inequalities-solving-linear",combined="inequalities-chained-inequalities";
section("One boundary",rays,6,[1,6],"Use open or filled circles and identify the correct side.",
  ["Read a ray","A hollow circle at 4 and an arrow to the left represent x < 4. The number 3.99 is included, but the boundary 4 is excluded. Filling the circle changes the condition to x ≤ 4."]);
ask("A strict start","A number line has an open circle at −3 and is shaded to the right. Which inequality describes it?",
  "iqRay",[-3,1,0,-4],"x > −3","Read the direction and then the endpoint.","Numbers to the right are larger.","The hollow circle excludes −3. The result is x > −3.",["x < −3","x ≥ −3","x > −3","x ≤ −3"]);
ask("An included end","A line is shaded left from a filled circle at 6. Which inequality describes it?",
  "iqRay",[6,0,1,12],"x ≤ 6","A filled circle includes its value.","All smaller numbers are shaded.","The value 6 is also allowed, so x ≤ 6.",["x ≤ 6","x < 6","x ≥ 6"]);
ask("At least","A reading x is at least −5. Select the correct number line.",
  "iqRay",[-5,1,1,-10],"Filled at −5, shaded right","Can x equal −5?","At least −5 means −5 or more.","Include −5 and shade larger values.",["Open at −5, shaded right","Filled at −5, shaded right","Filled at −5, shaded left"]);
ask("Reverse the reading","Which inequality with x written first has the same meaning as 2 > x?",
  "iqRay",[2,0,0,0],"x < 2","Read the statement in words.","Two is greater than x.","Equivalently, x is less than 2. Equality is excluded.",["x > 2","x ≥ 2","x < 2","x ≤ 2"]);
ask("Test negative values","Select every value satisfying x ≤ −2.",
  "iqRay",[-2,0,1,-4],"−7|−2.5|−2","Smaller negative numbers lie further left.","Both −7 and −2.5 lie to the left of −2.","The boundary −2 is included. The number −1.9 is too large.",["−7","−2.5","−2","−1.9","0"]);
ask("Reals and integers","Which statement about x > 3 is true?",
  "iqRay",[3,1,0,7],"There is a smallest integer solution but no smallest real solution","Consider 3.5 and then 3.25.","The least integer greater than 3 is 4.","For any real solution, its midpoint with 3 is a smaller solution.",["4 is the least real solution","3 is the least integer solution","There is a smallest integer solution but no smallest real solution"]);
ask("Just below zero","What is the greatest integer satisfying x < 0?",
  "iqRay",[0,0,0,-2],-1,"Test zero first.","Zero is excluded.","The next integer to the left is −1.");

section("Read both ends",both,6,[8,14],"Intersect two conditions and check values at both boundaries.",
  ["Inside a strip","For −2 < x ≤ 1 the left end is hollow and the right end filled. The integers are −1, 0 and 1. Real values such as −1.8 also belong."]);
ask("Mixed endpoints","A segment runs from a filled circle at −4 to an open circle at 1. Choose its inequality.",
  "iqBetween",[-8,2,1,0,0],"−4 ≤ x < 1","Identify which endpoint is allowed.","The value −4 is included. The value 1 is excluded.","The interval is −4 ≤ x < 1.",["−4 < x ≤ 1","−4 ≤ x < 1","−4 ≤ x ≤ 1","−4 < x < 1"]);
ask("A strict strip","Select every real number in −1 < x < 2.",
  "iqBetween",[-2,4,0,0,0],"−0.9|0|1.99","Reject both endpoints.","−0.9 and 0 lie strictly between the limits.","1.99 is also below 2, but −1 and 2 are excluded.",["−1","−0.9","0","1.99","2"]);
ask("Combine two tests","Choose a single condition equivalent to x > −2 and x ≤ 5.",
  "iqBetween",[-4,10,0,1,0],"−2 < x ≤ 5","Write the smaller value first.","The left endpoint is excluded and the right endpoint included.","Both conditions together give −2 < x ≤ 5.",["−2 ≤ x < 5","−2 ≤ x ≤ 5","−2 < x ≤ 5"]);
ask("Both ends filled","What is the distance between the endpoints of −3.5 ≤ x ≤ 2?",
  "iqBetween",[-7,4,1,1,0],5.5,"Calculate right endpoint minus left.","2 − (−3.5) = 2 + 3.5.","The distance is 5.5 units.");
ask("One point only","Which interval has exactly one real solution?",
  "iqBetween",[4,4,1,1,0],"2 ≤ x ≤ 2","The endpoints must coincide and both must be included.","The condition x ≥ 2 and x ≤ 2 forces equality.","Only 2 ≤ x ≤ 2 has exactly one solution, x = 2.",["2 < x ≤ 2","2 ≤ x ≤ 2","2 < x < 3","2 ≤ x < 2"]);
ask("An empty interval","How many real solutions does 1 ≤ x < 1 have?",
  "iqBetween",[2,2,1,0,0],0,"Test the common boundary.","The left condition allows 1. The right condition excludes 1 and everything larger.","There are no values satisfying both, so the count is 0.");
ask("Numbers between ticks","For 1 < x < 2, which description is correct?",
  "iqBetween",[2,4,0,0,0],"Infinitely many reals and no integers","Think about halves and quarters.","The adjacent integers 1 and 2 are both excluded.","There are infinitely many real values in between, for instance 1.5 and 1.75.",["No real solutions","Exactly one real solution","Infinitely many reals and no integers"]);

section("List integers",both,6,[15,18],"Find the first and last allowed integers before counting.",
  ["Negative boundaries","For −4.2 < n < −1 with n an integer, the first possible number is −4 and the last is −2. The complete list is −4, −3, −2."]);
ask("All the integers","List every integer n with −3 ≤ n < 2.",
  "iqBetween",[-6,4,1,0,0],[-3,-2,-1,0,1],"Begin at the included endpoint.","The least integer is −3. The greatest is 1 because 2 is excluded.","The list is −3, −2, −1, 0, 1.");
ask("End before zero","List the integers satisfying −5 < n ≤ −2.",
  "iqBetween",[-10,-4,0,1,0],[-4,-3,-2],"Move one step right from −5.","Begin at −4 and include −2.","The list is −4, −3, −2.");
ask("Halfway boundaries","Give the first and last integers in −2.5 < n < 4.5, in order.",
  "iqBetween",[-5,9,0,0,0],[-2,4],"Locate the closest integers inside the segment.","The first integer to the right of −2.5 is −2.","The last integer to the left of 4.5 is 4.","ordered");
ask("Count across zero","How many integers satisfy −6 < n ≤ 3?",
  "iqBetween",[-12,6,0,1,0],9,"Count zero once.","There are five negative integers from −5 to −1.","Add zero and three positive integers to obtain 9.");
ask("Odd choices","List the odd integers satisfying −5 ≤ n ≤ 4.",
  "iqBetween",[-10,8,1,1,1],[-5,-3,-1,1,3],"Use steps of two.","The lower endpoint −5 qualifies. Continue through −3 and −1.","The positive choices are 1 and 3, giving five in all.");
ask("A single integer","Which integer satisfies −1.5 < n ≤ −0.5?",
  "iqBetween",[-3,-1,0,1,0],-1,"The segment is wholly negative.","−2 is below the segment and 0 is above it.","Only −1 lies inside.");
ask("Recover a missing end","The integers satisfying −2 < n ≤ k are −1, 0, 1, 2 and 3. The number k is an integer. Find k.",
  "iqBetween",[-4,6,0,1,0],3,"The upper endpoint is included.","The list includes 3 so k is at least 3.","Since 4 is missing and k is integral, k = 3.");

section("Translate a rule",both,4,[22],"Read conditions in words and interpret an error interval.",
  ["A temperature rule","A chamber must be warmer than −1 °C and no warmer than 3 °C. The rule is −1 < T ≤ 3. Zero and 3 qualify, while −1 fails."]);
ask("Workshop tolerance","A width w in mm must be at least 4 but below 7. Select the permitted range.",
  "iqBetween",[8,14,1,0,0],"4 ≤ w < 7","Decide whether equality is permitted at each end.","At least 4 includes 4. Below 7 excludes 7.","The result is 4 ≤ w < 7.",["4 < w < 7","4 ≤ w < 7","4 ≤ w ≤ 7"]);
ask("An age band","An activity is open to children aged 6 or more but under 9 years. List all accepted ages in completed years.",
  "iqBetween",[12,18,1,0,0],[6,7,8],"Completed years are integers.","Start at 6 and stop before 9.","The accepted ages are 6, 7 and 8.");
ask("A rounded label","A measured mass reads 5 kg to the nearest kg, with halfway cases rounded up. Choose its interval in kg.",
  "iqBetween",[9,11,1,0,0],"4.5 ≤ m < 5.5","Half the rounding unit is 0.5 kg.","The lower boundary 4.5 rounds to 5 and the upper boundary 5.5 rounds to 6.","Use a filled point at 4.5 and a hollow one at 5.5.",["4.5 < m ≤ 5.5","4 ≤ m < 6","4.5 ≤ m < 5.5"]);
ask("Precision across zero","A value x must be within 2 units of 0, including the endpoints. Select every permitted value.",
  "iqBetween",[-4,4,1,1,0],"−2|−1.5|2","Use the same distance on both sides of zero.","The rule is −2 ≤ x ≤ 2.","Both ends qualify and −1.5 lies inside. Neither −2.1 nor 2.2 qualifies.",["−2.1","−2","−1.5","2","2.2"]);

section("Extended · reverse the order",algebra,5,[26,29],"Explain the effect of each operation before solving.",
  ["A reflection","Start with 2 < 6. Multiplying both sides by −3 gives −6 > −18. Reflection switches left and right. Adding 4 to both sides gives −2 > −14 and keeps that new order."]);
ask("Reflect two points","Start with 3 < 7. Which statement results from multiplying both sides by −2?",
  "iqMove",[3,7,-2,0],"−6 > −14","Compute each product before comparing.","The products are −6 and −14.","−6 lies to the right of −14, so −6 > −14.",["−6 < −14","−6 > −14","6 > 14"]);
ask("Translate together","Start with −5 < 2. Add −3 to each side. Give the two new numbers in their original order.",
  "iqMove",[-5,2,1,-3],[-8,-1],"Move both points left by three.","−5 − 3 = −8 and 2 − 3 = −1.","The order remains −8 < −1.","ordered");
ask("Multiply by zero","If both sides of −3 < 4 are multiplied by zero, which comparison of the results is true?",
  "iqMove",[-3,4,0,0],"0 = 0","Both points land at the same place.","Both products are zero.","The original strict order has been lost. Multiplication by zero is not reversible.",["0 < 0","0 > 0","0 = 0"]);
ask("Operations that reverse","Select all operations that reverse a strict inequality when applied to both sides.",
  "iqMove",[-2,4,-1,0],"Multiply by −3|Divide by −2","The sign of the factor matters.","Multiplication and division by a negative number reverse the order.","Subtracting 5 only translates the values. Multiplying by a positive number keeps the order.",["Subtract 5","Multiply by −3","Divide by −2","Multiply by 3"]);
ask("Two successive changes","A circle starts at −2 and a square at 5. Both numbers are multiplied by −3 and then increased by 1. Give the circle value followed by the square value.",
  "iqMove",[-2,5,-3,1],[7,-14],"Multiply before adding.","The circle moves to 6 + 1 = 7.","The square moves to −15 + 1 = −14. The original order is reversed.","ordered");

section("Extended · solve a single inequality",algebra,7,[32,35,38],"Undo additions and multiplications and check the direction with a test value.",
  ["Undo in order","For 11 − 3x < 2 subtract 11 to get −3x < −9. Divide by −3 and reverse the sign. The solution is x > 3. For example x = 4 gives −1 < 2."]);
function choose(i:number,title:string,first:string,last:string,trial:number,original?:string){
  const p=solve(i),prompt=original??p.statement;
  const edge=p.answer.split(" ").at(-1)!;
  const choices=["<","≤",">","≥"].map(sign=>"x "+sign+" "+edge);
  ask(title,"Solve "+prompt+". Choose the complete solution.",
    "iqSolve",[i,trial*2,0],p.answer,"Find the boundary by replacing the comparison with equality. Then test one side.",
    first,last,choices);
}
choose(1,"Move a constant","Subtract 4 from both sides to obtain x < 6.","The boundary is excluded. The test x = 5 gives 9 < 10.",5);
choose(2,"A negative threshold","Add 6 to both sides. This leaves x ≥ −3.","At x = −3 the two sides are equal, so include the endpoint.",-3);
choose(3,"Divide by a positive number","Divide both sides by 3. The direction stays the same.","The solution is x ≤ 5. At x = 6 the left side is 18, which fails.",6);
choose(4,"Undo two steps","Subtract 5 to obtain 2x > 8. Divide by 2.","This gives x > 4. At x = 4 the two sides are equal, so exclude it.",4);
choose(5,"Divide by a negative number","Divide by −2. The sign reverses to give x > −4.","The test x = 0 works since 0 < 8. It lies to the right of −4.",0);
choose(6,"Subtract before dividing","Subtract 7 to get −3x ≥ −6. Divide by −3 and reverse.","The solution is x ≤ 2. Substitution of 2 gives equality.",2);
choose(7,"A negative endpoint","Add 5 to both sides to get −4x ≤ 8. Divide by −4.","The result is x ≥ −2. The test x = −3 gives 7 ≤ 3, which is false.",-3);
choose(8,"Leave the fraction exact","Subtract 2 to obtain 5x > 7. Divide by 5.","The result is x > 7/5. Both 1.5 and 2 work, so rounding the boundary up to 2 would lose solutions.",1.5);

section("Extended · variables on both sides",algebra,6,[40,45],"Collect x terms before dividing. Recognise an always true or impossible result.",
  ["Either direction works","For 2x + 8 ≥ 4x, subtract 2x from both sides to get 8 ≥ 2x. Divide by 2 and write x ≤ 4. No negative division was needed."]);
choose(9,"Collect to the left","Subtract 2x and then 2 to obtain 3x < 12.","Divide by 3 to get x < 4. Equality at 4 fails the strict comparison.",4);
choose(10,"Collect to the right","Subtract 2x, then add 3. This gives 12 ≥ 3x.","Divide by 3 to get 4 ≥ x, which is x ≤ 4.",4);
choose(11,"A variable on each side","Subtract x and 6. Then −10 ≤ 2x.","Divide by 2 to get −5 ≤ x. In the requested order that is x ≥ −5.",-5);
choose(12,"A larger term on the right","Subtract x and 7 to get −3x > −6.","Dividing by −3 reverses the sign and gives x < 2. The value 0 works.",0);
choose(13,"An exact lower limit","Subtract x, then add 5. This leaves 3x ≥ 8.","The solution is x ≥ 8/3. The smallest integer solution is 3.",3);
choose(14,"Negative coefficients on both sides","Add x to each side and subtract 2. This leaves −2x < 7.","Divide by −2 to get x > −7/2. The value −3 works but −4 fails.",-3);
ask("The variable disappears","Solve 7x + 2 < 7x + 6 over the real numbers.",
  "iqSolve",[15,0,0],"All real numbers","Subtract 7x on both sides.","The statement becomes 2 < 6.","This is true independently of x, so all real numbers satisfy it.",["No solution","Only x = 0","All real numbers"]);
ask("A strict impossibility","Which values satisfy 4x + 1 > 4x + 1?",
  "iqSolve",[16,4,0],"No solution","Compare the expressions term by term.","Subtracting the same expression from both sides gives 0 > 0.","The strict inequality is false for every x.",["No solution","All real numbers","All positive numbers"]);

section("Extended · brackets and fractions",algebra,5,[48,51],"Keep signs when expanding. Clear a numerical denominator with a positive factor.",
  ["An outside minus","For −2(x − 4) > 2 expand to −2x + 8 > 2. Subtract 8 and divide by −2. This gives x < 3. Check that x = 2 makes 4 > 2."]);
choose(17,"Expand and solve","Expand to 3x − 6 ≤ 12. Adding 6 gives 3x ≤ 18.","Divide by 3. Hence x ≤ 6, including equality.",6,"3(x − 2) ≤ 12");
choose(18,"A negative bracket","Expansion gives −2x + 6 > 15, then −2x > 9.","Division by −2 gives x < −9/2. At −5 the left side is 16.",-5,"−2(x − 3) > 15");
choose(19,"Expand both sides","Expand to 3x + 6 < 2x − 4. Subtract 2x from both sides.","Subtract 6. The solution is x < −10. At −11 the sides are −27 and −26.",-11,"3(x + 2) < 2(x − 2)");
choose(20,"Positive denominator","Multiply by 3 to get 2x − 1 ≥ 9. Then 2x ≥ 10.","Divide by 2 to get x ≥ 5. Substitution gives equality at 5.",5,"~\\frac{2x-1}{3}\\geq 3~");
choose(21,"Fractional upper limit","Multiply by 4 to obtain 3x + 2 ≤ −8. Then 3x ≤ −10.","The solution is x ≤ −10/3. Its greatest integer is −4.",-4,"~\\frac{3x+2}{4}\\leq -2~");

section("Extended · chained inequalities",combined,6,[52,54],"Act on all three parts, then write the smaller endpoint first.",
  ["Keep both conditions","For 1 < 5 − 2x ≤ 9 subtract 5 to get −4 < −2x ≤ 4. Division by −2 gives 2 > x ≥ −2. Reorder this as −2 ≤ x < 2."]);
ask("Three parts", "Solve −5 < 2x + 1 ≤ 9.",
  "iqChain",[1,0,0],chain(1).answer,"Subtract 1 from all three parts.","This gives −6 < 2x ≤ 8.","Divide by 2 to obtain −3 < x ≤ 4.",["-3 ≤ x < 4","-3 < x ≤ 4","-3 < x < 4","-2 < x ≤ 5"]);
ask("Inside the chain","List all integers satisfying 2 ≤ 3x − 1 < 11.",
  "iqChain",[2,2,0],[1,2,3],"Add 1 to all parts and divide by 3.","The result is 1 ≤ x < 4.","The permitted integers are 1, 2 and 3. Four makes the expression equal to the excluded upper limit.");
ask("Two signs reverse","Solve −2 < −2x + 4 ≤ 10.",
  "iqChain",[3,0,0],chain(3).answer,"First subtract 4 throughout.","From −6 < −2x ≤ 6, divide by −2 to get 3 > x ≥ −3.","Write the lower end first to obtain −3 ≤ x < 3.",["-3 < x ≤ 3","-3 ≤ x ≤ 3","-3 ≤ x < 3","-3 < x < 3"]);
ask("First and last integer","For 1 ≤ 7 − 3x < 16, give the least and greatest integer solutions in order.",
  "iqChain",[4,-4,0],[-2,2],"Subtract 7, then divide by −3.","−6 ≤ −3x < 9 becomes 2 ≥ x > −3.","The first integer is −2 and the last is 2.","ordered");
ask("Both ends count","How many integer solutions satisfy −7 ≤ 4x + 1 ≤ 9?",
  "iqChain",[5,0,0],5,"Subtract 1 and divide by 4.","The result is −2 ≤ x ≤ 2.","Both endpoints count. The five solutions are −2, −1, 0, 1 and 2.");

section("Extended · practical limits",combined,4,[57,59],"Distinguish a maximum from a minimum and justify a whole-number decision.",
  ["Seats for a trip","A group of 47 uses vehicles with 8 seats each. If n is the number of vehicles, 8n ≥ 47, so n ≥ 47/8. Five vehicles fail and six provide 48 seats."]);
ask("Maximum order","An order costs $9 for delivery plus $4 per item. Spending must not exceed $52. What is the greatest number of items possible?",
  "iqSolve",[22,20,0],10,"Form a non-strict upper limit.","4x + 9 ≤ 52 gives x ≤ 43/4 = 10.75.","Ten items cost $49 while eleven cost $53. At most ten can be bought.");
ask("Minimum sessions","A player has 11 points and earns 3 for every complete session. At least 40 points are required. What is the fewest extra sessions?",
  "iqSolve",[23,18,0],10,"Write a lower limit on the score.","3x + 11 ≥ 40 implies x ≥ 29/3.","Nine sessions give 38 points. Ten give 41, so ten are necessary.");
ask("Battery reserve","A sensor starts with 80 units of energy and uses 6 each hour. More than 25 units must remain. How many complete hours can it run at most?",
  "iqSolve",[24,18,0],9,"Strictly more than 25 excludes equality.","80 − 6x > 25 gives −6x > −55, so x < 55/6.","After 9 hours 26 units remain. After 10 only 20 remain.");
ask("Below the mark","A frame uses a fixed 7 cm strip plus two strips of equal length x cm. The combined length is below 18 cm. Give the greatest possible whole number of centimetres for x.",
  "iqSolve",[25,10,0],5,"The two equal strips contribute 2x.","2x + 7 < 18 gives x < 11/2.","Five gives a total of 17 cm. Six would give 19 cm.");

section("Independent check",combined,5,[61,62,63],"Interpret a ray, solve through a negative and find all valid integers.");
ask("Exit · endpoint","A ray starts at a filled circle on −6 and extends left. Select the correct rule.",
  "iqRay",[-6,0,1,-12],"x ≤ −6","Decide whether −6 itself works.","A filled circle includes −6 and the left ray contains smaller values.","The rule is x ≤ −6.",["x < −6","x ≥ −6","x ≤ −6","x > −6"]);
ask("Exit · negative coefficient","Solve 3 − 5x ≤ 18.",
  "iqSolve",[26,-6,0],"x ≥ -3","Subtract 3 before dividing.","−5x ≤ 15. Divide by −5 and reverse the sign.","The solution is x ≥ −3. At −3 the left side equals 18.",["x ≤ -3","x ≥ -3","x > -3","x < -3"]);
ask("Exit · integer interval","List the integers satisfying 0 < 2x − 3 ≤ 8.",
  "iqChain",[6,6,0],[2,3,4,5],"Add 3 everywhere and divide by 2.","The result is 1.5 < x ≤ 5.5.","The integers are 2, 3, 4 and 5.");

export const inequalitiesDeck=assemble(course[75],groups,cards,{model:"iqRay",seed:[2,1,0,4]},{
  hook:"Does a value exactly on the limit pass the test? Try opening and filling the same circle.",
  objective:"Interpret inequalities on a number line and, for Extended, construct and solve linear and chained inequalities.",
  success:"I can test an endpoint and an interior value, explain a reversal and justify which whole numbers are allowed.",
  codes:"C2.6 / E2.6 · C1.10 / E1.10",
  homework:"Draw three different intervals whose only integer solutions are −2, −1, 0 and 1. For Extended, write a chained inequality with a negative coefficient for one of your intervals and solve it.",
  examples,notes:[
    ["Core and Extended","Open circles exclude endpoints. Filled circles include endpoints. Test one value on either side to decide where to shade."],
    ["Integer solutions","Look for the first and last allowed integers. Count both of these and any integers between them. Real solutions can exist even when there is no integer solution."],
    ["Extended · direction","Adding or subtracting the same amount preserves order. Multiplying or dividing by a negative number reverses it. Division by zero is undefined."],
    ["Extended · chains","Apply the same valid operation to all three parts. Reverse both comparisons when dividing by a negative number and write the lower bound first."],
    ["Extended · decisions","Compare the two nearest integers in the original problem. Check units and whether equality is acceptable."]
  ]
});
