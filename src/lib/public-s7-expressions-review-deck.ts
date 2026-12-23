import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-algebra-basics",rules="lower-0862-s7-formulas",equations="lower-0862-s7-equations-inequalities";

section("From a story to an expression",rules,8,[1,2,3],"Decide what the letter represents and what has to be repeated. Read your expression back as a sentence. Test with a small number, then justify why it works in general.",
  ["An extra row","A tray holds x seeds in each of five rows plus one row of 7. There are ~5x+7~ seeds. Seven is added once."]);
ask("Team badges","Four teams each receive x metal badges. The organiser keeps six spare badges. Write an expression for the total number needed.","s7Ops",[5,4,6,0,0],"4x+6",
  "Are the six spares for each team or for the whole event?","Four groups of x give ~4x~. Include one set of six spares.","The total is ~4x+6~. For five per team the total would be 26.","expression");
ask("An extra six per team","Each of four teams receives x metal badges and six cloth badges. Give an expression for the number of badges issued.","s7Ops",[5,4,6,1,0],"4(x+6)",
  "Put the total for one team in brackets first.","Each group now contains ~x+6~ badges. Four copies give ~4(x+6)~.","The expanded form is ~4x+24~. If x is five the total is 44.","expression");
ask("Unused board","Three equal pieces of length x cm are cut from a 70 cm strip without waste. Write the remaining length in cm.","s7Ops",[8,3,70,4,0],"70-3x",
  "Subtract the amount used from the whole strip.","Three pieces use ~3x~ cm.","The length left is ~70-3x~ cm. With 8 cm pieces, 46 cm remain.","expression");
ask("Counting completed pages","A reader completes x pages a day for six days. Five of those pages are pictures. How many pages have text, if each page is either text or a picture? Give an expression.","s7Ops",[7,6,-5,0,0],"6x-5",
  "The number of picture pages covers all six days.","There are ~6x~ pages altogether.","Remove five pages once. This gives ~6x-5~ text pages, or 37 when x is seven.","expression");

section("Evaluate in order",rules,6,[5,6,7],"Replace the letter everywhere. Keep brackets around a negative input. Work through the operations one step at a time and estimate the sign of the result.",
  ["An order check","At ~x=-3~, ~2(x+4)=2(1)=2~ whereas ~2x+4=-6+4=-2~. The brackets change what gets doubled."]);
ask("Compare the badge rules","For ~x=8~, evaluate ~4x+6~ then ~4(x+6)~. Explain the gap in the two answers.","s7Ops",[8,4,6,1,0],[38,56],
  "In the second expression, four copies of 6 are included.","The first gives ~32+6=38~. The second gives ~4(14)=56~.","There are three extra copies of 6, a difference of 18 for every x.","ordered");
ask("Check both signs","At ~x=-6~, evaluate ~5x-7~ then ~7-5x~.","s7Ops",[-6,5,7,4,0],[-37,37],
  "Write down the product before subtracting.","~5x=-30~, so ~5x-7=-30-7=-37~.","~7-5x=7-(-30)=37~. The answers are opposites.","ordered");
ask("Share after adding","At ~x=21~, give the values of ~(x+9)\\div3~ and ~x\\div3+9~ in order.","s7Ops",[21,3,9,2,0],[10,16],
  "In which expression is the extra nine shared?","First calculate ~30\\div3=10~.","The second gives ~7+9=16~. The division applies only to x there.","ordered");

section("Name the subject",rules,6,[8,9,10],"Check which letter represents the output. A formula connects quantities and can be used again with fresh inputs. Explain the operation and the units.",
  ["Moving time","If a walk takes a minutes with b minutes of stops included, moving time is ~T=a-b~ minutes. It is T that the formula calculates."]);
ask("One operation","A tin holds a red beads and b green beads. Which formula gives T, the total number of beads?","s7Formula",[18,11,0,3],"T = a + b",
  "Each bead is counted exactly once.","Combine the two counts by addition. The subject is T.","~T=a+b~ gives 29 beads when a is 18 and b is 11.",["T = ab","T = a − b","T = a + b"]);
ask("A return journey","A return journey takes a minutes in one direction and b minutes on the way back, with no stops. Write the right side of ~T=\\square~ for the journey time in minutes.","s7Formula",[24,19,0,3],"a+b",
  "Both stages take time.","The total T combines the two times, so ~T=a+b~.","For 24 and 19 minutes this gives 43 minutes.","expression");
ask("Describe a formula","A tutor shares a counters equally among b pupils with no counters left. Write a formula for the number T each gets. For 72 counters and 8 pupils enter T, then T if there are 12 pupils instead.","s7Formula",[72,8,3,3],[9,6],
  "The same total is shared among a different number of pupils.","~T=a\\div b~. First ~72\\div8=9~.","With 12 pupils the share is ~72\\div12=6~. Both products give 72.","ordered");

section("Collect or keep separate?",reader,8,[11,12,14],"Group terms by their letter parts. Include each sign with its term. In an addition wall each brick is the sum of the two below it.",
  ["One of each","~5x+2y-4x-y=x+y~. The coefficients have become 1. The two letters are still different."]);
ask("Two lanes","Collect the like terms in ~7x+2y+4x+5y~.","termLanes",[7,2,4,5],"11x+7y",
  "Find the total number of x terms, then of y terms.","For x the coefficient is ~7+4=11~. For y it is ~2+5=7~.","This gives ~11x+7y~. Replacing both letters by 1 checks the sum 18.","collected");
ask("A negative group","Simplify ~4x-6y-9x+2y~ by collecting like terms.","termLanes",[4,-6,-9,2],"-5x-4y",
  "Keep the minus sign attached to 9x.","The new x coefficient is ~4-9=-5~.","The y coefficient is ~-6+2=-4~, giving ~-5x-4y~.","collected");
ask("Cancellation","Write ~8x-3y-8x+10y~ in collected form.","termLanes",[8,-3,-8,10],"7y",
  "Which terms cancel?","Eight x and negative eight x add to zero.","The y terms give ~(-3+10)y=7y~. There is no x term left.","collected");
ask("The central brick","The base row is ~6x~, ~3y~, ~-2x~. Each upper brick adds its two neighbours below. Find the top in collected form.","s7Pyramid",[6,3,-2,1,6],"4x+6y",
  "How many times does the centre contribute to the top?","The next row gives ~6x+3y~ and ~3y-2x~.","Adding gives ~4x+6y~. The centre appears twice.","collected");

section("Inspect a proposed expansion",reader,8,[15,16,18],"Decide whether every term has been multiplied by the same factor. For a faulty rule find a trial that exposes the mistake and explain which product to repair.",
  ["When a test can mislead","~3(2x+4)~ and ~5x+12~ give the same value at zero. At 1 they give 18 and 17. The coefficient should be ~3\\times2=6~."]);
ask("One product missing","Someone writes ~8(x+3)=8x+3~. Give the corrected expansion.","s7Audit",[8,1,3,8,3,0],"8x+24",
  "Test zero and compare the constant terms.","The second term needs eight copies of 3. At zero the proposed result is 3 instead of 24.","Both products together give ~8x+24~.","collected");
ask("A signed product","A pupil gives ~3(4x-7)=12x+21~. Correct the expansion and explain the sign.","s7Audit",[3,4,-7,12,21,0],"12x-21",
  "The second product is 3 times a negative number.","~3(4x)=12x~ and ~3(-7)=-21~.","The result is ~12x-21~. At zero it gives −21 as required.","collected");
ask("Expand a difference","Write ~-4(3x-2)~ without brackets in collected form.","s7Boxes",[-4,3,-2,0],"-12x+8",
  "The second product has two negative factors.","The first product is ~-12x~. The second is ~(-4)(-2)=8~.","The result is ~-12x+8~. For x equal to 1 both expressions give −4.","collected");
ask("Two brackets to collect","One design needs ~7(x+2)~ cm of ribbon. A second needs ~4(x+5)~ cm. Subtract the second length from the first and collect terms.","joinRows",[7,2,-4,5],"3x-6",
  "Include the minus when expanding the second bracket.","The products are ~7x+14-4x-20~.","Collect to get ~3x-6~ cm. At x equal to 3 the lengths are 35 cm and 32 cm. The difference is 3 cm.","collected");

section("Make the equality true",equations,10,[19,21,22,23,24],"Write a short equation from the situation or use the one given. Undo operations in reverse order. Substitute to check the result and decide whether the units are sensible.",
  ["Remove and share","If ~6x+7=55~, subtract 7 and divide by 6. The answer is 8 because ~6(8)+7=55~."]);
ask("Unpack the total","A box contains x blue pencils and 17 black ones. There are 46 pencils. Enter the number of blue pencils.","lnBalance",[1,17,0,46,25,1],29,
  "Write an equation with 46 as one side.","~x+17=46~. Subtract 17 from both sides.","There are 29 blue pencils. ~29+17=46~.");
ask("A negative solution","Solve ~7x=-56~ and check your value.","lnMove",[7,0,0,-56,1],-8,
  "Divide both sides by 7.","~x=-56\\div7=-8~.","The product ~7(-8)=-56~ checks the sign.");
ask("Read across the equals sign","Find x if ~17=5x-8~.","lnMove",[0,17,5,-8,1],5,
  "Undo the subtraction first.","Add 8 to both sides. ~25=5x~ gives ~5=x~.","~5(5)-8=17~ as required.");
ask("Three removals","Find x in ~32-3x=11~. Also enter the value of ~3x~, in that order.","lnBalance",[-3,32,0,11,6,1],[7,21],
  "How much was removed from 32?","~3x=32-11=21~. Divide by 3 to get 7.","Report x first, then 21. Check ~32-3(7)=11~.","ordered");
ask("Build to 83","Eight identical blocks and a 3 cm end piece fill 83 cm. Write an equation and find the length of a block in cm.","s7Blocks",[8,3,83,9],10,
  "Remove the end piece before dividing.","~8x+3=83~ gives ~8x=80~.","One block is 10 cm. The full length is ~8(10)+3=83~ cm.");
ask("Try a proposed solution","A pupil offers 4 as the solution of ~6x+5=35~. Give the left side for that trial, then the correct x.","lnBalance",[6,5,0,35,4,1],[29,5],
  "Compare the gap with the coefficient of x.","At 4 the result is ~24+5=29~. This is 6 short.","Increase x by one to 5. Check ~30+5=35~.","ordered");

section("Can a letter vary?",equations,7,[25,26],"Contrast a range of values with an unknown fixed by an equation. Keep a total constant and describe a pattern in how the other measurements change.",
  ["More than one possibility","~x>1~ allows 1.5 and 30 among many answers. In ~2x+4=18~ just one value, 7, fits."]);
ask("Follow the open ray","An open circle is marked at −2.5. A ray points to the right past 5. Which rule matches it? Give a non-integer example as well.","s7OpenRay",[-2.5,1,-2,2],"x > −2.5",
  "Read the circle and the direction separately.","The opening at −2.5 excludes that value. The ray selects greater numbers.","The condition is ~x>-2.5~. For example −2.1 works. The arrow passing 5 does not set a new boundary.",["x > 5","x < −2.5","x > −2.5","x = −2.5"]);
ask("A variable side","Two equal sides of a triangle each measure x metres. The perimeter is 38 m. For bases of 6, 10 and 14 metres in order, find the three x values. State the pattern for every 4 m increase in a possible base.","s7Fence",[6,15,38],[16,14,12],
  "Use the same perimeter each time. Remove the base then share equally.","The remaining lengths are 32, 28 and 24 m. Halving gives 16, 14 and 12 m.","Each increase of 4 m takes 2 m from each equal side. All three designs close because the two equal sides together exceed the base.","ordered");

section("Exit check",reader,7,[27,28,29],"Start without a hint. Translate, expand and solve, then test a boundary. Pick one mistake from the review and explain the correction to a partner.");
ask("Exit · the kit order","A kit contains ~2x~ stickers and three cards. There are seven kits. Write the total number of items in expanded and collected form.","s7Boxes",[7,2,3,0],"14x+21",
  "Multiply the whole contents of one kit by seven.","~7(2x+3)=14x+21~.","Each kit contributes three cards. The fixed part counts ~7\\times3=21~ cards.","collected");
ask("Exit · find the input","A rule multiplies a number by 8 and adds 11. The result is −13. Write the equation and find the input.","lnMachine",[8,11,-13,0],-3,
  "Subtract 11 before dividing.","~8x+11=-13~ gives ~8x=-24~.","Divide by 8 to get −3. Check ~8(-3)+11=-13~.");
ask("Exit · list from the boundary","Write the first three integers strictly below −4.5, starting with the closest.","s7NextInteger",[-4.5,0,0],[-5,-6,-7],
  "Move towards smaller numbers.","The first integer left of −4.5 is −5.","The next integers are −6 and −7. Moving left decreases the value.","ordered");

export const expressionsReviewDeck=assemble(lowerLessons[14],groups,cards,{model:"s7Ops",seed:[5,4,6,0,0]},{
  hook:"Four teams each need x badges. Put six extra badges in the hall or give six extras to every team. How would you show the difference without knowing x?",
  objective:"Check how you choose between expressions, formulae, equations and inequalities. Apply arithmetic laws, simplify, substitute, solve and explain a pattern.",
  success:"I can connect each rule to words, choose a valid algebraic step and use a second method to check my reasoning.",
  codes:"7Ae.01 · 7Ae.02 · 7Ae.03 · 7Ae.04 · 7Ae.05 · 7Ae.06 · 7Ae.07 · TWM.02 · TWM.07",
  homework:"Select a question you found difficult. Write a new version, solve it and create a believable error. Explain how a diagram or a trial number reveals the error. Sketch an open ray with a negative boundary and list three permitted integers.",
  examples,notes:[
    ["Letters","Name the quantity and its unit. An unknown can be fixed by an equation. A variable can take different values. A constant stays the same."],
    ["Words","An expression names an amount. A formula tells how to find one quantity from others. Check whether an extra amount applies once or to every group."],
    ["Substitute","Replace each letter and keep the order of operations. Include brackets around negative values."],
    ["Simplify","Collect matching letter parts. When expanding, multiply every term in the group by the outside number, including its sign."],
    ["Solve","Use inverse operations on both sides, then check the original equation with the value you found."],
    ["Intervals","A strict inequality excludes the boundary. Draw an open circle there and point towards the allowed values."]
  ]
});
