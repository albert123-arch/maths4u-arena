import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-sequencing";

const diff="s9DifferenceTable",tiles="s9SquareExtras",block="s9CountLayers",step="s9TermRoute";
const squares=(n:number,c=0,b=0,a=1)=>[n,2,a,b,c,0,0],cubes=(n:number,c=0)=>[n,3,1,0,c,0,0];
const rule=" Write its nth term as a collected expression in n.";
section("Look for a second difference",reader,14,[1,3,4,6,9,11],
  "Compare consecutive values by subtracting the earlier term from the next. Repeat with the resulting differences. Linear sequences have constant first differences. Quadratic sequences have constant non-zero second differences. A short list suggests a pattern, so state which kind of rule you assume.",
  ["A row of odd changes","The values 4, 7, 12, 19 have differences 3, 5, 7 and second differences 2, 2. Subtracting 3 from every term gives the square numbers. The rule ~n^2+3~ explains why the differences match those of the squares."]);
ask("Compare neighbours","Start with the square numbers 1, 4, 9, 16, 25. Give the first four differences in order.",diff,squares(5),[3,5,7,9],
  "Work from left to right.","4 − 1 = 3 and 9 − 4 = 5.","16 − 9 = 7 and 25 − 16 = 9.","ordered");
ask("Compare the changes","The changes between consecutive squares start 3, 5, 7, 9. Find the common second difference.",diff,[5,2,1,0,0,1,0],2,
  "Now subtract adjacent changes.","5 − 3 = 2.","7 − 5 and 9 − 7 also equal 2.");
ask("Challenge a classification","A pupil calls 4, 9, 16, 25, 36 linear because the terms increase. Which observation rules this out?",diff,squares(5,1,2),"The changes are 5, 7, 9 and 11",
  "Linear growth needs more than an increase.","A linear sequence has a fixed change.","Here the changes increase by 2. They are not constant.",["The first value exceeds 1","Every value is positive","The changes are 5, 7, 9 and 11"]);
ask("Shift every term","Compare the square numbers with ~n^2-8~. How much does the difference from term 5 to term 6 change when 8 is subtracted throughout?",diff,squares(6,-8),0,
  "Subtract 8 from each of two adjacent terms.","The new difference is (36 − 8) − (25 − 8).","Both differences are 11, so the change is zero.");
ask("A negative start","The sequence −6, −3, 2, 9, 18 continues with constant second difference 2. Find its next term.",diff,squares(6,-7),29,
  "Track the last first difference.","The first differences are 3, 5, 7 and 9.","Add 11 to 18 to get 29.");
ask("Fit a shifted square","The values −6, −3, 2, 9, 18 are each a fixed amount from the corresponding square numbers."+rule,diff,squares(5,-7),"n^2-7",
  "Compare each entry with the square of its position.","At the first position −6 − 1 = −7. At the second −3 − 4 = −7.","The shift is always −7, giving ~n^2-7~.","collected");
ask("Check a distant position","Find the 25th term of the sequence with rule ~n^2-7~.",diff,squares(25,-7),618,
  "Square 25 before subtracting.","25² = 625.","625 − 7 = 618.");
ask("Attach a strip to each side","At stage n, an n by n square is extended with two full columns, each n tiles high. Count all tiles at stage 3.",tiles,[3,2,0,0],15,
  "Count the new width.","The width is 3 + 2 and the height is 3.","5 × 3 = 15. Nine belong to the original square.");
ask("A sequence from the rectangle","The totals for an n by (n + 2) rectangle begin 3, 8, 15, 24. Give the next first difference.",diff,squares(5,0,2),11,
  "Subtract consecutive terms.","The last changes were 5, 7 and 9.","The next change is 11. Check that 5 × 7 − 24 = 11.");
ask("Explain the extras","Two columns, each n tiles high, are added to an n by n square. Give the number of extra tiles as an expression in n.",tiles,[4,2,1,0],"2n",
  "Count the added tiles in one column.","There are n tiles in each of two new columns.","The total added is n + n = 2n.","collected");
ask("Count any rectangle","At each stage n two full columns are added to an n by n square."+rule,tiles,[4,2,1,0],"n^2+2n",
  "Count the original square and the extra tiles separately.","The square contributes n² and the strips contribute 2n.","The total is ~n^2+2n~, equal to ~n(n+2)~.","collected");
ask("Work back to a stage","The rectangular pattern uses ~n^2+2n~ tiles. At which positive stage are there exactly 99 tiles?",tiles,[6,2,1,0],9,
  "Add one tile to the count and complete a square.","n² + 2n + 1 = 100 gives (n + 1)² = 100.","The side n + 1 must be 10. Stage 9 uses 9 × 11 = 99.");

section("Continue and evaluate",reader,14,[16,17,19,22,24,28],
  "Use changes when continuing a nearby pattern. For a distant position, substitute the position into the rule. Distinguish a power of the position from a power of the previous value.",
  ["One rule, two approaches","For ~n^2+9~, term 7 is 58. The next change is 15, giving 73 at term 8. Using the position directly, ~8^2+9=73~ checks the result."]);
ask("A · Next change","For 7, 10, 15, 22, … assume the second difference stays at 2. What change follows +7?",diff,squares(5,6),9,
  "Increase the last difference by 2.","The changes have been 3, 5 and 7.","The next is 9.");
ask("A · Extend twice","For the quadratic sequence 7, 10, 15, 22, … give terms 5 and 6 in order.",diff,squares(6,6),[31,42],
  "Continue the differences by adding 2.","Add 9 to 22 to obtain 31.","The next change is 11, so the sixth term is 42.","ordered");
ask("B · Double squares","Find the second difference of 2, 8, 18, 32, 50.",diff,squares(5,0,0,2),4,
  "Subtract neighbouring terms twice.","The first differences are 6, 10, 14, 18.","Every difference increases by 4.");
ask("B · The next double","Continue 2, 8, 18, 32, 50 with constant second difference. Find term 6.",diff,squares(6,0,0,2),72,
  "The final increase is 18.","Add 4 to get the next increase, 22.","50 + 22 = 72. This equals twice 6².");
ask("C · Falling differences","Find the signed second difference of 19, 16, 11, 4, −5.",diff,squares(5,20,0,-1),-2,
  "Keep signs in both difference rows.","The changes are −3, −5, −7, −9.","Each new difference is 2 smaller, giving −2.");
ask("C · Carry on downwards","Assume the quadratic pattern 19, 16, 11, 4, −5 continues. Find its sixth term.",diff,squares(6,20,0,-1),-16,
  "A further decrease of 2 applies to the change.","The next step after −9 is −11.","−5 − 11 = −16.");
ask("D · Recognise a cube","The terms are 1, 8, 27, 64, 125. Give the first two second differences in order.",diff,cubes(5),[12,18],
  "Find at least three first differences.","The first three changes are 7, 19, 37.","19 − 7 = 12 and 37 − 19 = 18. A cubic pattern has appeared.","ordered");
ask("D · A cube pattern","The sequence 1, 8, 27, 64, 125 continues as cubes of successive positive integers. What is the next term?",diff,cubes(6),216,
  "Use the next position.","Cube 6 rather than the previous term.","6 × 6 × 6 = 216.");
ask("E · Feedback","Start at 2 and repeatedly square the previous value and subtract 2. What is term 8?",step,[2,2,-2,3,0,0],2,
  "Check what happens after one step.","2² − 2 = 2.","Each step returns 2, so every term equals 2.");
ask("E · Change the input","Change the start to 3. Square the previous term and subtract 2 at each step. Give terms 2 and 3 in order.",step,[3,2,-2,1,0,0],[7,47],
  "Now the starting value is not fixed by the rule.","3² − 2 = 7.","7² − 2 = 47.","ordered");
ask("Position · A square","Evaluate ~n^2~ at position 36.",diff,squares(36),1296,
  "Multiply the position by itself.","36 × 30 = 1080 and 36 × 6 = 216.","The sum is 1296.");
ask("Position · A cube","Find term 12 when the rule is ~n^3~.",diff,cubes(12),1728,
  "Multiply three copies of 12.","12² = 144.","144 × 12 = 1728.");
ask("Position · Above a square","Find term 19 for ~n^2+17~.",diff,squares(19,17),378,
  "Evaluate the power first.","19² = 361.","361 + 17 = 378.");
ask("Position · Below a square","Find term 14 for ~n^2-23~.",diff,squares(14,-23),173,
  "The shift is applied after squaring.","14² = 196.","196 − 23 = 173.");
ask("Position · Negative terms","Find the first positive term of ~n^2-30~. Give its value, not the position.",diff,squares(5,-30),6,
  "Find consecutive squares on opposite sides of 30.","Term 5 is 25 − 30 = −5 and term 6 is 36 − 30 = 6.","The sequence increases from position 1 onwards. Its first positive value is 6.");
ask("Position · A distant test","For the sequence ~n^2+11~, which positive position gives 495?",diff,squares(12,11),22,
  "Undo the shift before finding a root.","495 − 11 = 484.","22² = 484, so n = 22. A negative position is invalid.");

section("Classify and compare",reader,14,[29,31,34,40,43,44],
  "If each value is a fixed amount above or below its position squared, the rule has form ~n^2+c~. Check that the offset is constant. A quadratic sequence can also have a different coefficient or an additional linear term.",
  ["When the offset changes","The pattern 2, 6, 12, 20 differs from 1, 4, 9, 16 by 1, 2, 3, 4. A rule that fits is ~n^2+n~. Its first differences grow by 2 but its offset from the squares is not fixed."]);
const types=["Linear","Quadratic","Neither linear nor quadratic"];
ask("Classify P","A sequence starts 8, 5, 2, −1 and continues by subtracting 3. Classify it.",diff,[5,1,-3,0,11,0,0],"Linear",
  "Compare consecutive terms.","Every first difference is −3.","A constant first difference gives a linear sequence.",types);
ask("Explain P","Give the 11th term of the sequence starting at 8 and decreasing by 3 each time.",diff,[11,1,-3,0,11,0,0],-22,
  "Count the gaps from term 1.","There are 10 steps of −3.","8 − 30 = −22.");
ask("Classify Q","The row 5, 11, 21, 35, 53 continues with a constant second difference. Classify it.",diff,squares(5,3,0,2),"Quadratic",
  "Calculate the changes twice.","The changes 6, 10, 14 and 18 increase by 4.","The non-zero constant second difference 4 identifies quadratic growth.",types);
ask("Explain Q","For ~2n^2+3~, what is the term at position 8?",diff,squares(8,3,0,2),131,
  "Square n first.","2 × 64 = 128.","Add 3 to get 131.");
ask("Classify R","The rule is ~n^3-4~. Compare the first few differences and classify this sequence.",diff,cubes(6,-4),"Neither linear nor quadratic",
  "The shift does not affect the difference rows.","The first changes begin 7, 19, 37 and the second changes begin 12, 18.","Neither row is constant. This is cubic.",types);
ask("Explain R","For ~n^3-4~, find the increase between terms 4 and 5.",diff,cubes(5,-4),61,
  "The two shifts of −4 cancel.","Calculate 125 − 64.","The increase is 61.");
ask("Classify S","The terms 6, 12, 20, 30, 42 continue by adding the next even number each time. Classify the sequence.",diff,squares(5,2,3),"Quadratic",
  "Inspect the changes 6, 8, 10, 12.","The step increases by 2.","A constant second difference of 2 shows the pattern is quadratic.",types);
ask("Explain S","The sequence begins 6, 12, 20, 30, 42. Its increases continue as consecutive even numbers. Find term 7.",diff,squares(7,2,3),72,
  "Continue twice from 42.","The next two changes are 14 and 16.","42 + 14 + 16 = 72.");
ask("Compare A","The terms 14, 17, 22, 29 have the form ~n^2+c~. Find c.",diff,squares(4,13),13,
  "Subtract the square of each position.","14 − 1 = 13 and 17 − 4 = 13.","The last two offsets are also 13.");
ask("Use comparison A","Find term 16 of the shifted square sequence beginning 14, 17, 22, 29.",diff,squares(16,13),269,
  "It starts 13 above the first square.","The rule is n² + 13.","256 + 13 = 269.");
ask("Compare B","The terms −10, −7, −2, 5 have the form ~n^2+c~. Find the signed shift c.",diff,squares(4,-11),-11,
  "Subtract the corresponding square from a term.","−10 − 1 = −11.","The other differences from the squares are also −11.");
ask("Use comparison B","A sequence of the form ~n^2+c~ starts −10, −7, −2, 5. Is 70 a term? Give its position if it is, or 0 if it is absent.",diff,squares(6,-11),9,
  "Restore the missing 11.","The required square is 70 + 11 = 81.","9² = 81. The position is 9.");
ask("Compare C","The pattern begins 3, 6, 11, 18, 27. Each term is the same amount above the corresponding square."+rule,diff,squares(5,2),"n^2+2",
  "Compare the list with 1, 4, 9, 16, 25.","The offset for every term is 2.","The nth term is ~n^2+2~.","collected");
ask("Use comparison C","How many terms of ~n^2+2~ are strictly less than 102?",diff,squares(10,2),9,
  "Find which positive squares are below 100.","n = 10 gives exactly 102 and must be excluded.","The positions are 1 to 9, nine in total.");
ask("Compare D","A proposed rule for 4, 10, 18, 28 is ~n^2+3~. Find the first position in the list where that proposal fails.",diff,squares(4,3),2,
  "Try the first two positions.","The prediction at 1 is 4, matching the list.","At 2 it gives 7 instead of 10. Position 2 disproves the rule.");
ask("Improve comparison D","The offsets of 4, 10, 18, 28 from the squares are 3, 6, 9 and 12. Assume these offsets continue as multiples of 3."+rule,diff,squares(5,0,3),"n^2+3n",
  "Describe the offset at position n.","The offset is 3n.","Add this to the square to get ~n^2+3n~.","collected");

section("Explain the design",reader,12,[45,49,51,53,54,55],
  "Use the tile and block models to justify a formula before extending it. Name the parts that grow with n and the parts that stay fixed. Count every corner once and include the hidden cubes.",
  ["A fixed layer count","A stack has three layers, each n tiles deep and n + 1 tiles wide. The count is ~3n(n+1)~. At stage 2 there are three layers of six, so the model needs 18 unit cubes."]);
ask("A tile badge","A badge has an n by n square and four separate orange tiles. At stage 5, how many tiles are used altogether?",tiles,[5,3,0,0],29,
  "Find the count in the square first.","A 5 by 5 square uses 25.","Four extra tiles bring the count to 29.");
ask("Change the badge","The n by n part of a badge grows from stage 5 to stage 6. Four separate tiles are retained. Find the increase in the total.",tiles,[6,3,1,0],11,
  "The four extras cancel.","Compute 6² − 5².","36 − 25 = 11 extra tiles.");
ask("A general badge","An n by n square is always accompanied by four extra tiles."+rule,tiles,[3,3,1,0],"n^2+4",
  "Which tiles are independent of the stage?","The square provides n² and the four extras are fixed.","The rule is ~n^2+4~.","collected");
ask("Find the badge stage","A square badge plus four extra tiles uses 85 tiles. Find the stage n.",tiles,[6,3,1,0],9,
  "Subtract the four extras.","81 tiles remain in the square.","A side has 9 tiles, so n = 9.");
ask("An orange outer layer","A new pattern adds one row, one column and the joining corner to an n by n square. How many orange tiles are added when n = 4?",tiles,[4,1,1,0],9,
  "Count two strips and one single square.","Each strip excluding the new corner has length 4.","4 + 4 + 1 = 9.");
ask("Count the new colour","The n by n square grows into an (n + 1) by (n + 1) square. Write a collected expression for the number of orange tiles added.",tiles,[3,1,1,0],"2n+1",
  "Remove the original square.","The new layer has n tiles along each of two sides plus a corner.","The added count is 2n + 1.","collected");
ask("New total","At each stage n a square of side n receives an orange row, a column and their shared corner. Write the total tile count as a collected expression in n.",tiles,[5,1,1,0],"n^2+2n+1",
  "Include the original n² tiles.","Add 2n + 1 new tiles.","The new total is ~n^2+2n+1~, the expansion of ~(n+1)^2~.","collected");
ask("Which stage has this layer?","Exactly 35 orange tiles complete an n by n square to a square of side n + 1. Find n.",tiles,[7,1,1,0],17,
  "Use the orange count alone.","2n + 1 = 35 gives 2n = 34.","n = 17. Check that 18² − 17² = 35.");
ask("Count the hidden blocks","A cuboid at stage n has two layers. Each layer is n cubes deep and n + 1 cubes wide. Turn the model and find the number of cubes at stage 4.",block,[4,2,1,0,30,0],40,
  "Include both layers.","One layer has 4 × 5 = 20 unit cubes.","The two layers need 40 cubes.");
ask("Describe every cuboid","For two layers each n deep and n + 1 wide, write the total number of unit cubes as a collected expression in n.",block,[3,2,1,25,35,0],"2n^2+2n",
  "Multiply the three dimensions.","The product is 2n(n + 1).","Expanding gives ~2n^2+2n~. Although the shape is solid, one dimension is fixed so the count is quadratic.","collected");
ask("Reach a thousand","Which rule misses the value 1000 at every positive integer position? Find the positions for the other two rules to justify your decision.",diff,squares(31),"n²",
  "Compare 1000 with nearby squares and cubes.","The rule 8n reaches 1000 at 125 and n³ reaches it at 10.","31² = 961 and 32² = 1024. No integer square lies between them.",["8n","n²","n³"]);

section("Exit check",reader,6,[56,57,58],
  "Read a difference row, recover a rule and connect a count to the dimensions of a model.");
ask("Exit · Check curvature","Find the common second difference for 5, 14, 29, 50, 77.",diff,squares(5,2,0,3),6,
  "Find four successive changes.","They are 9, 15, 21 and 27.","Each increases by 6, so the second difference is 6.");
ask("Exit · Below the squares","The sequence starts −14, −11, −6, 1. It has the form ~n^2+c~."+rule,diff,squares(4,-15),"n^2-15",
  "Find c from the first term.","1 + c = −14 gives c = −15.","The rule ~n^2-15~ also gives 1 at position 4.","collected");
ask("Exit · Count by layers","A cuboid has three layers, each n cubes deep and n + 2 cubes wide. How many unit cubes are needed at stage 5?",block,[5,3,2,0,30,0],105,
  "Compute the dimensions at n = 5.","One layer is 5 × 7 = 35 cubes.","Three complete layers contain 105 cubes.");

export const patterns9Deck=assemble(lowerLessons[225],groups,cards,{model:diff,seed:squares(6,3)},{
  hook:"Why does a growing three-dimensional pattern sometimes have a quadratic rule instead of a cubic one?",
  objective:"Extend and classify patterns using differences, compare sequences with powers and justify position rules from tile and cuboid models.",
  success:"I can recognise shifted squares, test a proposed term, use a counterexample and explain a general rule by counting the parts of a design.",
  codes:"9As.01 · 9As.02 · TWM.01, TWM.07, TWM.08",
  homework:"Create two designs with the same second differences but different first terms. Draw a plan of each, then use the rotatable cuboid to design a third. Challenge a partner to decide whether 500 can appear in any of your sequences.",
  examples,notes:[
    ["First differences","Subtract each value from the next."],
    ["Second differences","A constant non-zero second difference identifies a quadratic pattern when it continues."],
    ["Shift","A constant shift changes no differences."],
    ["Model","Count tiles by regions and cubes by layers."],
    ["Test","Use a whole positive position and check the result in the original rule."]
  ]
});
