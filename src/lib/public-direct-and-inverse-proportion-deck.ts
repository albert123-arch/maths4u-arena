import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const direct="proportion-direct-linear",inverse="proportion-inverse-linear",powers="proportion-direct-powers",
  reciprocal="proportion-inverse-powers",square="proportion-square-root-proportion",cube="proportion-cube-root-proportion";

section("Extended · from words to a direct law",direct,4,[1,2],"Take all variables as positive unless a boundary is being tested. Write the proportionality with a constant k, substitute the known pair, then write the resulting equation before calculating the second value.",
  ["A binding machine","The number of pages P is directly proportional to time t. If 120 pages take 5 minutes, ~P=kt~ and ~120=5k~, so ~P=24t~. At 8 minutes the machine produces 192 pages."]);
ask("Labels per second","The number of labels L printed is directly proportional to the time t in seconds. In 8 s a printer makes 56 labels. Write the equation and give k followed by L at 15 s.",
  "wrDouble",[1,7,8],[7,105],"Start with ~L=kt~.",
  "The pair gives ~56=8k~, so ~k=7~ labels per second.",
  "Thus ~L=7t~. At 15 s this gives 105 labels.","ordered");
ask("From a known point","Given ~y\\propto x~ and ~y=30~ when ~x=12~, write the equation for y. Enter k and y when ~x=18~.",
  "varFind",[1,12,30,18,0],[2.5,45],"The ratio of y to x is constant.",
  "From ~y=kx~ we get ~k=30/12=2.5~.",
  "Use ~y=2.5x~ to find ~y=45~.","ordered");
ask("Solve for the input","A direct law connects x and y. At ~x=9~, ~y=36~. Find k and the positive x for which ~y=70~.",
  "varSolve",[1,9,36,70,0],[4,17.5],"Determine the coefficient, then divide the target output by it.",
  "The equation ~36=9k~ gives ~k=4~.",
  "Solve ~70=4x~ to obtain ~x=17.5~.","ordered");

section("Extended · inverse means fixed product",inverse,6,[4,5,7],"If y varies inversely as x, write ~y=k/x~. Use the product xy to find k. The reciprocal model excludes zero.",
  ["One delivery route","Travel time t in hours varies inversely as speed s in km/h for a fixed 180 km. Here ~ts=180~. At 72 km/h the journey takes 2.5 hours."]);
ask("A reciprocal pair","Given ~y\\propto 1/x~, with ~y=18~ at ~x=5~, give k and y at ~x=12~.",
  "varFind",[6,5,18,12,0],[90,7.5],"Multiply the known x and y, then divide by the new x.",
  "From ~y=k/x~, ~k=5\\times18=90~.",
  "The equation is ~y=90/x~. At 12 this gives 7.5.","ordered");
ask("Input from a reciprocal output","The variable y is inversely proportional to x. If y is 8 when x is 15, find k and the value of x giving y equal to 24.",
  "varSolve",[6,15,8,24,0],[120,5],"Use the same product twice.",
  "The product is ~k=8\\times15=120~.",
  "Solve ~24x=120~, giving ~x=5~.","ordered");
ask("Concert rows","A hall has 240 seats in equal rows. The number of rows r varies inversely with the seats s per row. Find r for 12 and 16 seats per row respectively.",
  "varFind",[6,12,20,16,0],[20,15],"The equation is ~rs=240~.",
  "With 12 seats in each row there are 240 ÷ 12 = 20 rows.",
  "With 16 in each row the number is 240 ÷ 16 = 15.","ordered");
ask("From a length to a cost","The cost C in dollars of a uniform strip is directly proportional to its length x in metres. Five metres cost $32.50. Find k and the length obtainable for $78.",
  "varSolve",[1,5,32.5,78,0],[6.5,12],"Find the price per metre and solve the resulting equation.",
  "From ~C=kx~ the constant is 32.5 ÷ 5 = 6.5.",
  "The equation ~78=6.5x~ gives 12 m.","ordered");

section("Compare two candidates",direct,5,[8,9,11],"One measured pair can fit several models. A second measurement at a new input can distinguish their predictions.",
  ["Same start, different laws","The point (2, 6) fits both ~y=3x~ and ~y=12/x~. At x equal to 4 the predictions are 12 and 3."]);
ask("Two curves through a point","Both a direct and an inverse model pass through (4, 12). Find the two constants for ~y=kx~ and ~y=k/x~ respectively.",
  "varCompare",[1,4,12,8],[3,48],"A direct constant uses division. An inverse constant uses multiplication.",
  "For the direct model ~k=12/4=3~.",
  "For the inverse model ~k=12\\times4=48~.","ordered");
ask("Test the predictions","Two models ~y=3x~ and ~y=48/x~ agree at ~x=4~. Find their outputs at ~x=8~ in the stated order.",
  "varCompare",[1,4,12,8],[24,6],"Evaluate each rule independently.",
  "In the direct model ~y=3\\times8=24~.",
  "In the inverse model ~y=48/8=6~.","ordered");
ask("Half the input","At x equal to 10, y equals 20. For x equal to 5 give the new y if the relationship is direct, then if it is inverse.",
  "varCompare",[1,10,20,5],[10,40],"Halving an input can either halve or double an output.",
  "The direct equation is ~y=2x~, giving 10.",
  "The inverse equation is ~y=200/x~, giving 40.","ordered");
ask("A shared point","For positive x the models ~y=2x~ and ~y=72/x~ intersect. Find x and y at the intersection.",
  "varCompare",[1,6,12,3],[6,12],"Equate the two expressions for y.",
  "From ~2x=72/x~ obtain ~x^2=36~. The positive input is 6.",
  "Substitution gives ~y=2\\times6=12~, also ~72/6=12~.","ordered");

section("Direct powers",powers,6,[12,13,15,16],"Variation as the square or cube uses that entire power in the equation. Evaluate powers before calculating the constant. For positive inputs, undo a square or cube with the corresponding root.",
  ["Square dependence","If ~y\\propto x^2~ and (5, 75) is known, ~k=75/25=3~. The equation ~y=3x^2~ gives 108 at x equal to 6."]);
ask("The square of a length","A is directly proportional to the square of x. If A is 48 at x equal to 4, give k and A when x is 7.",
  "varFind",[2,4,48,7,0],[3,147],"Write ~A=kx^2~.",
  "Using ~48=16k~ gives ~k=3~.",
  "Thus ~A=3x^2~ and ~A=3\\times49=147~.","ordered");
ask("Undo a square","For ~y\\propto x^2~, y is 45 when x is 3. Give k and the positive x when y is 180.",
  "varSolve",[2,3,45,180,0],[5,6],"Divide by the constant before taking a square root.",
  "Since ~45=9k~, ~y=5x^2~.",
  "Now ~x^2=180/5=36~. Positivity gives ~x=6~.","ordered");
ask("A fractional constant","The quantity y is directly proportional to ~x^2~. When x is 6, y is 18. Give k and the output for x equal to 10.",
  "varFind",[2,6,18,10,0],[0.5,50],"A constant can be less than one.",
  "The constant is ~18/6^2=1/2~.",
  "The equation ~y=x^2/2~ gives 50 at 10.","ordered");
ask("A cube law","A test value p varies directly as the cube of speed v. It equals 54 at ~v=3~. Give k and the value of p at ~v=5~.",
  "varFind",[3,3,54,5,0],[2,250],"The model is ~p=kv^3~.",
  "The known pair gives ~k=54/27=2~.",
  "Use ~p=2v^3~ to obtain ~p=2\\times125=250~.","ordered");
ask("Recover the base","If ~y\\propto x^3~ and ~y=24~ at ~x=2~, find k and x for ~y=192~.",
  "varSolve",[3,2,24,192,0],[3,4],"Form the quotient of the output and the constant, then take the cube root.",
  "The relation is ~y=3x^3~ because ~24/8=3~.",
  "The new input satisfies ~x^3=192/3=64~, giving x equal to 4.","ordered");

section("Inverse powers",reciprocal,5,[17,18,20],"For inverse variation as a power, multiply the output by that power to find k. A denominator is never zero.",
  ["Inverse square","If ~y=k/x^2~ and ~y=7~ at ~x=5~, then ~k=175~. Doubling x makes the output one quarter as large."]);
ask("An inverse square rule","The value y varies inversely as the square of x. It equals 20 at x equal to 3. Find k and the output at x equal to 6.",
  "varFind",[7,3,20,6,0],[180,5],"Use ~yx^2=k~.",
  "The constant is ~20\\times9=180~.",
  "Then ~y=180/x^2~ gives ~180/36=5~.","ordered");
ask("Find a positive separation","A reading R varies inversely as the square of distance d. At ~d=4~, the reading is 18. Give k and the positive d for which the reading is 8.",
  "varSolve",[7,4,18,8,0],[288,6],"First solve for the square of the new distance.",
  "The equation ~R=k/d^2~ gives ~k=18\\times16=288~.",
  "With ~R=8~, ~d^2=288/8=36~, hence ~d=6~.","ordered");
ask("A reciprocal cube","The value y is inversely proportional to ~x^3~. If y equals 54 at x equal to 2, give k and the value of y at 3.",
  "varFind",[8,2,54,3,0],[432,16],"Multiply the known y by the cube of 2.",
  "The constant is ~54\\times8=432~.",
  "Use ~y=432/x^3~. At 3 this gives ~432/27=16~.","ordered");
ask("Undo a reciprocal cube","If ~y=k/x^3~ passes through (3, 64), give k and x at y equal to 8.",
  "varSolve",[8,3,64,8,0],[1728,6],"Cross-multiply and isolate the cube.",
  "The constant is ~64\\times27=1728~.",
  "Then ~x^3=1728/8=216~ so ~x=6~.","ordered");

section("Square roots",square,5,[21,22,23],"Use the positive square root. If a square root is isolated, square both sides and check that the original relationship holds.",
  ["A root rather than a square","For ~y=k\\sqrt{x}~ and the known point (16, 28), ~k=7~. An output of 42 needs ~\\sqrt{x}=6~, giving ~x=36~."]);
ask("A direct root","The variable y is directly proportional to ~\\sqrt{x}~. It equals 18 when x is 9. Give k and the output when x is 49.",
  "varFind",[4,9,18,49,0],[6,42],"Calculate the positive square root of 9 first.",
  "The equation ~18=k\\sqrt9~ gives ~k=6~.",
  "Use ~y=6\\sqrt{x}~. At 49 this gives 42.","ordered");
ask("Reverse a root","If ~y=k\\sqrt{x}~ and y equals 20 at x equal to 25, find k and the input giving an output of 36.",
  "varSolve",[4,25,20,36,0],[4,81],"Divide the target by k before squaring.",
  "Since ~20=5k~, the constant is 4.",
  "Solve ~36=4\\sqrt{x}~. The root is 9, so x is 81.","ordered");
ask("A reciprocal square root","The quantity y varies inversely as ~\\sqrt{x}~. At x equal to 4 the value is 30. Give k and the value of x when y equals 12.",
  "varSolve",[9,4,30,12,0],[60,25],"Write ~y=k/\\sqrt{x}~.",
  "The constant is ~30\\sqrt4=60~.",
  "At the target, ~\\sqrt{x}=60/12=5~ and ~x=25~.","ordered");

section("Cube roots",cube,4,[24,26],"For a cube root, doubling the root requires eight times the input. In an inverse root model, the output then halves.",
  ["A cube-root reading","If ~y=4\\sqrt[3]{x}~, then the output 24 requires ~\\sqrt[3]{x}=6~, so ~x=216~."]);
ask("A cube-root table","If ~y\\propto\\sqrt[3]{x}~ and y equals 12 for x equal to 8, find k and the output at x equal to 125.",
  "varFind",[5,8,12,125,0],[6,30],"Take the cube roots of 8 and 125.",
  "Since ~12=2k~, the equation is ~y=6\\sqrt[3]{x}~.",
  "At 125 the cube root is 5, giving y equal to 30.","ordered");
ask("A hidden cube","The model ~y=k\\sqrt[3]{x}~ passes through (27, 15). Find k and the input giving y equal to 20.",
  "varSolve",[5,27,15,20,0],[5,64],"Isolate the cube root and cube both sides.",
  "The constant is ~15/3=5~.",
  "The new cube root is ~20/5=4~, so ~x=4^3=64~.","ordered");
ask("Inverse cube root","The variable y is inversely proportional to ~\\sqrt[3]{x}~. Given ~y=10~ at ~x=64~, find k and the output at x equal to 8.",
  "varFind",[10,64,10,8,0],[40,20],"Multiply by the cube root of the known input.",
  "The constant is ~10\\times4=40~.",
  "The equation ~y=40/\\sqrt[3]{x}~ gives ~40/2=20~.","ordered");

section("Predict the effect of a change",powers,6,[27,29,31,32],"When x changes by a factor m, the multiplier of the output depends on the power. The constant cancels when you divide the new expression by the original.",
  ["Scale a power","If ~y=kx^2~, replacing x by 3x gives ~k(3x)^2=9kx^2~. The output is multiplied by 9 without knowing k."]);
ask("Double a square-law input","For ~y\\propto x^2~, x doubles from an initial situation with y equal to 14. Give the multiplier of y and its new value.",
  "varScale",[2,2,14],[4,56],"Square the input multiplier.",
  "The output multiplier is ~2^2=4~.",
  "Multiply 14 by 4 to get 56.","ordered");
ask("A smaller cube","For a direct cube law, x halves when the original y is 96. Give the multiplier of y as a decimal and the resulting y.",
  "varScale",[3,0.5,96],[0.125,12],"Cube one half.",
  "The multiplier is ~1/8=0.125~.",
  "The new y is 96 ÷ 8 = 12.","ordered");
ask("Double the distance","A signal reading is modelled as inversely proportional to the square of the distance. Its initial reading is 84. Give the new reading when the distance doubles and the percentage decrease.",
  "varScale",[7,2,84],[21,75],"The new denominator is four times the old denominator.",
  "The reading becomes 84 ÷ 4 = 21.",
  "The fall is 63 out of 84, a decrease of 75%.","ordered");
ask("An increase in input","For ~y=kx^2~, increase x by 50%. Give the output multiplier and the percentage increase in y.",
  "varScale",[2,1.5,100],[2.25,125],"The input becomes 1.5 times its old value.",
  "The output multiplier is ~1.5^2=2.25~.",
  "The increase is 1.25 times the original, which is 125%.","ordered");
ask("Compare root models","A direct square-root law and an inverse square-root law both give y equal to 24 at x equal to 4. Find the direct and inverse predictions at x equal to 36.",
  "varCompare",[4,4,24,36],[72,8],"The square root rises from 2 to 6.",
  "The direct output triples to 72.",
  "The inverse output becomes one third of 24, giving 8.","ordered");
ask("Identify a power","The model is ~y=kx^n~ with n equal to 1, 2 or 3. The points (2, 12) and (4, 96) are known. Find n and k in order.",
  "varFind",[1,2,12,4,0],[3,1.5],"The input doubles. Try powers until the output is eight times as large.",
  "The output ratio is ~96/12=8=2^3~, so the power is 3.",
  "Substitute ~12=8k~ to obtain ~k=1.5~. Check ~1.5\\times64=96~.","ordered");

section("Test the model and its limits",inverse,7,[33,34,36,37],"A constant should match every observation. The algebra also needs a sensible domain. A reciprocal cannot accept zero, and a practical count may need a whole number.",
  ["A useful check","For a proposed inverse square law, compare ~yx^2~ at every known point. If one gives 20 and another gives 24, no single constant works."]);
ask("Check two products","Test the claim ~y=k/x^2~ for observations (2, 18) and (6, 3). Give the constant suggested by each observation, in order.",
  "varFind",[7,2,18,6,0],[72,108],"Multiply each y by the square of its x.",
  "The first observation gives ~18\\times4=72~.",
  "The other gives ~3\\times36=108~. The constants disagree, so the model fails.","ordered");
ask("A real team size","Seven helpers working at equal steady rates need 8 hours. For the same divisible job, give the total helper-hours and the minimum whole number of helpers to finish within 5 hours.",
  "propProduct",[7,8,11,0],[56,12],"Calculate the product and round a required team size upwards.",
  "Seven times eight gives 56 helper-hours.",
  "Eleven helpers provide only 55 hours of work. At least 12 are needed.","ordered");
ask("Check the boundary","Consider ~y=18/x~ for positive x. Find y at x equal to 1 and at x equal to 0.5. Then test zero in the model and explain why it is excluded.",
  "varFind",[6,1,18,0,0],[18,36],"Evaluate the two positive cases before setting the input to zero.",
  "The values are ~18/1=18~ and ~18/0.5=36~.",
  "At zero the rule would divide by zero. There is no finite y with ~0y=18~.","ordered");
ask("Same factor, opposite effect","When x triples, a reading of 54 falls to 6. Suppose ~y=k/x^n~ for a positive integer n. Give n and the new output if the original x is doubled instead.",
  "varScale",[7,3,54],[2,13.5],"The ratio of the original to the new reading is 9.",
  "Since ~3^n=9~, n is 2.",
  "Doubling the original x divides the starting value by four, giving 13.5.","ordered");
ask("A positive root condition","For ~y=kx^2~ a known positive input 6 gives 144. Find k and the positive input giving y equal to 100.",
  "varSolve",[2,6,144,100,0],[4,5],"First solve for the square of x. Keep the allowed sign.",
  "The constant is ~144/36=4~.",
  "The target gives ~x^2=25~. Both signs solve the square equation, but only 5 is positive.","ordered");

section("Challenge · two changing inputs",reciprocal,6,[38,39],"For a direct factor place it in the numerator. For an inverse factor place it in the denominator. Hold one quantity fixed to check how the other acts.",
  ["Two controls","If ~y=kx/z~ and the same positive factor multiplies x and z, the two changes cancel. Doubling only z halves y."]);
ask("Change two quantities","The quantity y is directly proportional to x and inversely proportional to z. At ~x=6~, ~z=4~, y equals 15. Give k and the new y at ~x=8~, ~z=5~.",
  "varPair",[10,6,4,0],[10,16],"Use ~y=kx/z~. Rearrange to ~k=yz/x~.",
  "The constant is ~15\\times4/6=10~.",
  "The model ~y=10x/z~ gives ~10\\times8/5=16~.","ordered");
ask("A square above the line","The variable y varies directly as ~x^2~ and inversely as z. When x is 3 and z is 6, y equals 12. Find k and the output at x equal to 5 and z equal to 10.",
  "varPair",[8,3,6,1],[8,20],"Write ~y=kx^2/z~.",
  "The known triple gives ~k=12\\times6/9=8~.",
  "The new value is ~8\\times25/10=20~.","ordered");

section("Independent check",powers,6,[40,41,42],"Write the law and evaluate the constant before finding the requested value.");
ask("Exit · direct cube","Given ~y\\propto x^3~, y equals 108 when x is 3. Find k and the output at x equal to 4.",
  "varFind",[3,3,108,4,0],[4,256],"Use the cube of the known input.",
  "The constant is ~108/27=4~.",
  "From ~y=4x^3~, the new value is ~4\\times64=256~.","ordered");
ask("Exit · inverse square","The law ~y=k/x^2~ passes through (5, 12). Give k and the positive input for y equal to 3.",
  "varSolve",[7,5,12,3,0],[300,10],"After evaluating k, solve for the square of x.",
  "The constant is ~12\\times25=300~.",
  "Then ~x^2=300/3=100~. The positive input is 10.","ordered");
ask("Exit · a root comparison","At x equal to 8 the output is 18. When x changes to 64, give the predictions for direct and inverse variation as the cube root of x, in that order.",
  "varCompare",[5,8,18,64],[36,9],"The cube root changes from 2 to 4.",
  "In the direct model the output doubles to 36.",
  "In the inverse model it halves to 9.","ordered");

export const variationDeck=assemble(course[119],groups,cards,{model:"varCompare",seed:[1,4,12,8]},{
  hook:"Two curves pass through the same observation. Can a second reading tell you which variation law to use?",
  objective:"Translate direct and inverse variation into equations involving powers and roots, find constants and test predictions on positive inputs.",
  success:"I can select the correct power or reciprocal, justify a domain restriction and check an equation against more than one pair.",
  codes:"Extended · E2.8 · C1.11 / E1.11",
  homework:"Choose one positive known point. Write a direct square model and an inverse square model through it. Compare their predictions after halving and doubling x, then give a second point that rules out one model.",
  examples,notes:[
    ["Level","Algebraic variation is Extended. Q34 revisits fixed work using ordinary proportional reasoning."],
    ["Direct","For ~y\\propto f(x)~ write ~y=kf(x)~. Divide the known y by the whole factor ~f(x)~."],
    ["Inverse","For inverse variation write ~y=k/f(x)~. Multiply y by the whole factor to recover k. Exclude a zero denominator."],
    ["Reverse","Isolate the power or root before undoing it. State which input signs are allowed and check in the original equation."],
    ["Model check","Keep k fixed when the variables change. Compare the predicted and observed second values. Model readings use up to seven significant figures."]
  ]
});
