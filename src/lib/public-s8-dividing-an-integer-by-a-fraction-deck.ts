import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-fraction-calculations";

section("How many groups fit?",reader,8,[1,3,4,6,8],"Read the divisor as the size of a group. Count the small pieces before grouping them.",
  ["Three quarters at a time","Five litres contain 20 quarter-litres. A bottle holding ~3/4~ litre takes three of those pieces, so ~5\\div\\frac34=20/3=6\\frac23~. Six bottles fill completely. The half-litre left fills two thirds of the next bottle."]);
ask("Half-metre lengths","A roll is 9 m long. How many half-metre lengths can be cut without waste?","s8MakeGroups",[9,1,2,0],18,
  "One metre contains two half-metres.","Nine metres contain ~9\\times2~ halves.","Each group uses one half, giving 18 lengths.");
ask("Thirds of an hour","How many periods of ~\\frac13~ hour fit exactly in 5 hours?","s8MakeGroups",[5,1,3,0],15,
  "Split each hour into three equal periods.","Five hours give five rows of three thirds.","There are ~5\\times3=15~ periods.");
ask("Pairs of fifths","How many ~\\frac25~ kg bags can be filled from 6 kg?","s8MakeGroups",[6,2,5,0],15,
  "Convert 6 kg into fifths of a kilogram.","Six wholes give 30 fifths. Each bag needs two fifths.","~30\\div2=15~ complete bags.");
const pieces="Give the total number of small pieces and then the number of complete groups.";
ask("Twelve metres of cord","Cut 12 m into pieces of length ~\\frac34~ m. Use quarter-metres as the small pieces. "+pieces,"s8MakeGroups",[12,3,4,0],[48,16],
  "Four quarter-metres make one metre.","There are ~12\\times4=48~ quarter-metres.","A cut length needs three. They form ~48/3=16~ groups.","ordered");
ask("A two-fifths portion","Share 7 kg into portions of ~\\frac25~ kg. Use fifths of a kilogram. "+pieces,"s8MakeGroups",[7,2,5,0],[35,17],
  "A leftover piece does not make a full portion.","There are ~7\\times5=35~ fifths.","Seventeen groups use 34 pieces. One fifth of a kilogram is left.","ordered");
ask("A group crosses an edge","Group 4 litres into ~\\frac38~ litre bottles. Use eighths of a litre. "+pieces,"s8MakeGroups",[4,3,8,0],[32,10],
  "Keep counting at the start of the next row.","Four litres give 32 eighths. Ten groups of three use 30 eighths.","There are ten full bottles with two eighths remaining.","ordered");
ask("No pieces left","Pack 10 kg into portions of ~\\frac56~ kg. Use sixths of a kilogram. "+pieces,"s8MakeGroups",[10,5,6,0],[60,12],
  "Each kilogram gives six pieces.","Ten kilograms contain 60 sixths of a kilogram.","Groups of five sixths give 12 complete portions, with no remainder.","ordered");
ask("A check on the size","Before calculating, compare ~6\\div\\frac78~ with 6. Which is larger?","s8MakeGroups",[6,7,8,0],"The quotient",
  "The group size is slightly less than one.","Six whole units contain more than six groups of seven eighths.","The quotient is ~48/7=6\\frac67~, which is greater than 6.",["The quotient","They are equal","The original 6"]);

section("A leftover or part of a group?",reader,8,[9,10,12,13],"Distinguish the unused amount, in the original unit, from the fraction of a further group that it fills.",
  ["A change of reference","Six litres in portions of ~5/8~ litre gives 48 eighths. Nine full portions use 45 eighths. The remaining ~3/8~ litre fills ~3/5~ of one portion because that portion needs five eighths."]);
ask("The next bottle","Pour 5 litres into ~\\frac34~ litre bottles. Give the number of full bottles, then the amount left in litres.","s8MakeGroups",[5,3,4,1],[6,"1/2"],
  "Count in quarters of a litre.","Six bottles consume ~6\\times3=18~ of the 20 quarters.","The two quarters remaining are ~1/2~ litre.","ordered");
ask("Two descriptions of a remainder","Five litres fill six ~\\frac34~ litre bottles with two quarter-litres left. Give the amount left in litres and the fraction of another bottle it fills.","s8MakeGroups",[5,3,4,1],["1/2","2/3"],
  "Use the same two pieces with different reference totals.","Two of four pieces make half a litre.","Two of the three pieces needed for a bottle fill two thirds of that bottle.","ordered");
ask("Packing trail mix","Pack 4 kg in ~\\frac35~ kg bags. Give the number of full bags and the fraction of one extra bag filled.","s8MakeGroups",[4,3,5,1],[6,"2/3"],
  "One full bag needs three of the twenty fifths.","Six full bags use 18 fifths.","The remaining two fifths of a kilogram fill ~2/3~ of a bag.","ordered");
ask("Pieces in metres","A 7 m cable is cut into ~\\frac58~ m lengths. Give the number of full lengths and the amount left in metres.","s8MakeGroups",[7,5,8,0],[11,"1/8"],
  "Seven metres contain 56 eighths of a metre.","Eleven lengths require ~11\\times5=55~ eighths.","One eighth of a metre remains. It is one fifth of another cut length.","ordered");
ask("Small paint tins","A container holds 3 litres. A tin holds ~\\frac7{10}~ litre. Give the number of full tins and the fraction of the next tin filled.","s8MakeGroups",[3,7,10,0],[4,"2/7"],
  "Write 3 litres as 30 tenths.","Four tins use 28 tenths.","Two tenths remain. They fill two of the seven tenths needed, so the next tin is ~2/7~ full.","ordered");

section("Scale to a whole hour",reader,6,[14,16],"Use a steady rate to scale an amount from a fraction of an hour to a full hour.",
  ["A steady pump","A pump delivers 15 litres in ~3/5~ of an hour. The time covers three fifth-hour intervals, so each accounts for 5 litres. Five intervals give 25 litres per hour."]);
ask("Along a cycle path","At a steady speed a rider covers 12 km in ~\\frac34~ hour. Find the speed in kilometres per hour.","s8HourScale",[12,3,4,0],16,
  "How far does the rider travel in one quarter of an hour?","Three quarter-hours cover 12 km, so each covers 4 km.","Four quarter-hours cover 16 km. The speed is 16 km/h.");
ask("A delivery belt","A belt moves 21 m in ~\\frac38~ of an hour at a constant speed. Give the distance moved in one eighth of an hour and in a full hour, in metres.","s8HourScale",[21,3,8,0],[7,56],
  "First find one equal part of the measured distance.","Three intervals give 21 m, so one gives 7 m.","Eight intervals give ~8\\times7=56~ m.","ordered");
ask("A tap at a steady rate","A tap fills 18 litres in ~\\frac45~ hour. Give the litres in one fifth of an hour and then the litres in an hour.","s8HourScale",[18,4,5,1],[4.5,22.5],
  "The 18 litres correspond to four equal intervals.","Divide by 4 to get 4.5 litres per interval.","Five intervals give ~5\\times4.5=22.5~ litres.","ordered");

section("Why multiply by the reciprocal?",reader,9,[17,19,20,23,24,26],"For groups of size p divided by q, split each whole into q parts. A group uses p parts, so the group count is the total number of parts divided by p.",
  ["Scale both quantities","~8\\div\\frac35~ asks how many groups of three fifths fit into eight. Multiply both quantities by 5 to get ~40\\div3~. This gives the same result as ~8\\times\\frac53~. The reciprocal changes the divisor to one when both quantities are scaled by it."]);
ask("Scale the division","Multiply both quantities in ~9\\div\\frac37~ by 7. Give the new dividend and the new divisor.","s8MakeGroups",[9,3,7,0],[63,3],
  "Use sevenths as the common unit.","Nine wholes become ~9\\times7=63~ sevenths.","Each group contains three sevenths. The new division is ~63\\div3~.","ordered");
ask("From ninths to groups","Rewrite ~8\\div\\frac49~ as an equivalent division with divisor 4. Give the new dividend and then the quotient.","s8MakeGroups",[8,4,9,0],[72,18],
  "Multiply the group size by 9 to obtain 4.","Eight wholes make 72 ninths.","Divide 72 by 4 to obtain 18 groups.","ordered");
ask("Choose the matching product","Which product is equivalent to ~7\\div\\frac56~?","s8MakeGroups",[7,5,6,0],"~7\\times\\frac65~",
  "Seven units contain 42 sixths.","Divide the 42 sixths by five to count the groups.","~42/5=7\\times6/5~. Keep 7 and use the reciprocal of the divisor.",["~7\\times\\frac56~","~7\\times\\frac65~","~\\frac17\\times\\frac56~"]);
ask("An exact reciprocal","For ~6\\div\\frac7{10}~, give the numerator and denominator of the multiplier used in the equivalent multiplication.","frDivide",[6,1,7,10],[10,7],
  "Choose a number whose product with seven tenths is 1.","~\\frac7{10}\\times\\frac{10}7=1~.","The multiplier is ~10/7~. Its numerator is 10 and its denominator is 7.","ordered");
ask("A partner for seven eighths","For ~14\\div\\frac78~, enter the reciprocal of the divisor as a fraction and then the quotient.","s8MakeGroups",[14,7,8,0],["8/7",16],
  "Multiplying a fraction by its reciprocal must give 1.","The reciprocal is ~8/7~.","~14\\times8/7=2\\times8=16~.","ordered");
ask("A partner for five twelfths","For ~15\\div\\frac5{12}~, give the multiplier and the final quotient in order.","s8MakeGroups",[15,5,12,0],["12/5",36],
  "Cancel a common factor before multiplying.","The reciprocal is ~12/5~. Cancelling 5 against 15 leaves 3.","The quotient is ~3\\times12=36~.","ordered");
ask("A non-integer quotient","For ~5\\div\\frac38~, give the multiplier and the exact quotient as fractions in lowest terms.","frDivide",[5,1,3,8],["8/3","40/3"],
  "Write the divisor upside down to form its reciprocal.","The multiplier is ~8/3~.","The product ~5\\times8/3=40/3=13\\frac13~ counts the groups.","ordered");
ask("Keep the dividend","A pupil rewrites ~4\\div\\frac23~ as ~\\frac14\\times\\frac23~. What is the correct value of the original division?","s8MakeGroups",[4,2,3,0],6,
  "Count how many thirds there are in 4.","The four wholes supply twelve thirds. Each group takes two.","The quotient is ~12/2=6~. The reciprocal belongs to the divisor.");
ask("Simplify before using the rule","For ~6\\div\\frac8{12}~, give the simplified divisor and the quotient.","s8MakeGroups",[6,8,12,0],["2/3",9],
  "Cancel four from the numerator and denominator.","The divisor reduces to ~2/3~.","Now ~6\\times3/2=9~. Check ~9\\times2/3=6~.","ordered");
ask("Equivalent group sizes","Evaluate ~10\\div\\frac46~ and ~10\\div\\frac23~ in order. Give the two quotients.","s8MakeGroups",[10,4,6,0],[15,15],
  "Both divisors name the same group size.","In sixths, ~60\\div4=15~.","In thirds, ~30\\div2=15~. Renaming equal parts preserves the number of groups.","ordered");

section("Choose the shorter calculation",reader,9,[27,29,32,34,36,38],"Compare counting, cancellation and multiplying back. Explain why your chosen method is efficient for the specific numbers.",
  ["Cancel early","For ~12\\div\\frac49~, evaluate ~(12\\div4)\\times9=27~. Dividing 12 by 4 first keeps the intermediate numbers small."]);
ask("One cancellation","Evaluate ~18\\div\\frac9{11}~.","s8MakeGroups",[18,9,11,0],22,
  "Cancel the factor 9 first.","The equivalent product is ~18\\times11/9~.","Since ~18/9=2~, the answer is ~2\\times11=22~.");
ask("Close to one","Estimate ~9\\div\\frac{11}{12}~ by replacing the divisor with its nearest whole. Give the estimate.","s8MakeGroups",[9,11,12,0],9,
  "Eleven twelfths is just below one.","The rounded divisor is 1, so the estimate is ~9\\div1=9~.","The exact quotient is a little higher because the actual groups are smaller than one.");
const mixed="Enter the whole part, numerator and denominator of the quotient in simplest mixed form.";
ask("Four-fifths groups","Calculate ~7\\div\\frac45~. "+mixed,"s8MakeGroups",[7,4,5,0],[8,3,4],
  "Count 35 fifths in groups of four.","Eight full groups use 32 fifths. Three pieces remain.","They fill three quarters of one group, giving ~8\\frac34~.","ordered");
ask("Five-sevenths groups","Calculate ~8\\div\\frac57~. "+mixed,"s8MakeGroups",[8,5,7,0],[11,1,5],
  "Use ~8\\times7/5~.","The quotient is ~56/5~. Eleven full groups use 55 sevenths.","One of the five parts needed for the next group remains. The result is ~11\\frac15~.","ordered");
ask("Six-sevenths groups","Calculate ~5\\div\\frac67~. "+mixed,"s8MakeGroups",[5,6,7,1],[5,5,6],
  "The divisor is slightly smaller than a whole.","~5\\times7/6=35/6~.","The first five groups account for 30 sevenths, leaving five sixths of a group. The quotient is ~5\\frac56~.","ordered");
ask("Reduce the final part","Calculate ~10\\div\\frac89~. "+mixed,"s8MakeGroups",[10,8,9,0],[11,1,4],
  "There are 90 ninths and eight in each group.","~90/8=11+2/8~.","Reduce the two eighths of a group to one quarter. The answer is ~11\\frac14~.","ordered");
ask("One and a fraction","Calculate ~1\\div\\frac7{12}~. "+mixed,"s8MakeGroups",[1,7,12,1],[1,5,7],
  "The reciprocal of the divisor is already the answer.","One whole has 12 twelfths. One full group of seven leaves five.","Five of seven parts of a group remain. The result is ~1\\frac57~.","ordered");
ask("Check a proposed result","A student thinks ~12\\div\\frac8{15}=20~. What product should be calculated to check this proposed quotient against the dividend?","s8MakeGroups",[12,8,15,0],"~20\\times\\frac8{15}~",
  "Multiply the proposed number of groups by the size of each group.","~20\\times8/15=160/15=10\\frac23~. It fails to restore 12.","The checked quotient should be ~12\\times15/8=22\\frac12~.",["~20\\times\\frac8{15}~","~20\\times\\frac{15}8~","~12\\times20~"]);
ask("How many sheets?","Each small pattern uses ~\\frac7{12}~ of a sheet. Allow joining pieces. With 6 sheets, give the number of full patterns and the unused fraction of a sheet.","s8MakeGroups",[6,7,12,1],[10,"1/6"],
  "Use twelfths of a sheet for the leftover amount.","The sheets give 72 twelfths. Ten patterns use 70.","Two twelfths remain, which is ~1/6~ of a sheet.","ordered");
ask("A different reference unit","Six sheets supply 72 twelfths. Each pattern uses seven twelfths. Give the unused fraction of a sheet and then the fraction of another pattern this makes.","s8MakeGroups",[6,7,12,1],["1/6","2/7"],
  "Ten full patterns use 70 twelfths.","The remaining two twelfths give ~1/6~ of a sheet.","Each pattern needs seven such pieces, so the remaining pieces form ~2/7~ of a pattern.","ordered");
ask("A zero remainder","There are 16 litres to share among containers of ~\\frac8{11}~ litre. Give the number of full containers and then the litres remaining.","s8MakeGroups",[16,8,11,0],[22,0],
  "Cancel 8 against 16.","~16\\times11/8=22~ exactly.","All 176 elevenths are used, leaving zero litres.","ordered");
ask("A practical decision","A van carries 11 kg of grain. One small container holds ~\\frac34~ kg. Give the number of full containers and the minimum number of containers to carry all the grain.","s8MakeGroups",[11,3,4,0],[14,15],
  "There may be one partially filled container.","There are 44 quarters. Fourteen containers hold 42 quarters.","The remaining two quarters need a fifteenth container. Give 14 full and 15 in total.","ordered");

section("Test the claim",reader,7,[39,41,42,43],"Check a general statement with an example or counterexample, then explain the role of the divisor.",
  ["A useful counterexample","If dividing a whole number by a proper fraction always gave a whole number, ~2\\div\\frac34~ would be an integer. In fact it is ~8/3~. There are two full groups and two thirds of another."]);
ask("Always smaller?","A learner says division always makes a positive number smaller. Find ~3\\div\\frac14~ to test the claim.","s8MakeGroups",[3,1,4,0],12,
  "Count quarters.","Each of three units contains four quarters.","The quotient is 12, greater than 3. This counterexample disproves the claim.");
ask("Look for a counterexample","Which calculation disproves the statement that dividing a positive integer by a proper fraction always gives an integer?","s8MakeGroups",[5,3,4,1],"~5\\div\\frac34~",
  "Check whether each numerator of the divisor divides the number of pieces exactly.","~5\\div\\frac34=20/3=6\\frac23~. The other two quotients are 8 and 10.","One non-integer answer is enough to disprove the statement.",["~4\\div\\frac12~","~5\\div\\frac34~","~6\\div\\frac35~"]);
ask("Smaller groups","A packer changes the bag size from one kilogram to ~\\frac45~ kg. How many bags will hold exactly 8 kg?","s8MakeGroups",[8,4,5,0],10,
  "The smaller bag size should increase the count.","~8\\div\\frac45=8\\times5/4=10~.","Ten bags use precisely eight kilograms.");
ask("Is this division exact?","For ~9\\div\\frac49~, a student claims there are 20 complete groups with nothing left. How many ninths of a whole are left after the twenty groups?","s8MakeGroups",[9,4,9,1],1,
  "Count all ninths, then subtract those used.","Nine wholes have 81 ninths. Twenty groups contain 80 ninths.","One ninth of a whole is left. It fills a quarter of a group.");
ask("A general comparison","For a fixed positive total, what happens to the exact quotient when the group size doubles?","s8DivisorSwap",[6,2,9,4],"It halves",
  "Compare the number of original groups with the number of double groups.","Two original groups make one new group. The total remains fixed.","The quotient halves. The same relationship holds for a fractional final group.",["It doubles","It halves","It stays the same"]);
ask("A missing divisor","Find the positive fraction x in ~8\\div x=12~. Give a fraction in lowest terms.","s8MakeGroups",[8,2,3,0],"2/3",
  "Twelve groups together use eight units.","The size of one group is ~8/12~.","Cancel 4 to get ~x=2/3~. Twelve copies of two thirds give eight.","simplest");

section("Change one quantity",reader,8,[45,47,49,51,54],"Hold the total fixed and vary the divisor. Then choose a divisor from a target group count.",
  ["One quantity doubles","Five litres divided into quarters make 20 groups. Dividing the same five litres into halves makes ten groups. Doubling the group size halves the exact count, even before rounding in a practical problem."]);
ask("Two cuts from the same roll","Find ~6\\div\\frac27~ and ~6\\div\\frac47~ in order.","s8DivisorSwap",[6,2,7,4],[21,10.5],
  "Both calculations begin with 42 sevenths.","Two sevenths per group give ~42/2=21~ groups.","Four sevenths give ~42/4=10.5~ groups. The divisor doubled.","ordered");
ask("Halve the divisor","Compare ~9\\div\\frac6{10}~ with ~9\\div\\frac3{10}~. Enter the two quotients in that order.","s8DivisorSwap",[9,6,10,3],[15,30],
  "Write 9 as 90 tenths.","Grouping the tenths in sixes gives 15 groups.","Grouping them in threes gives 30 groups. The smaller divisor gives twice as many.","ordered");
ask("Which division wins?","Which is larger, ~5\\div\\frac37~ or ~5\\div\\frac57~?","s8DivisorSwap",[5,3,7,5],"The first quotient",
  "Both use the same 35 sevenths.","The first has three parts per group, the second has five.","More small groups fit. The first quotient is ~35/3~, larger than 7.",["The first quotient","The second quotient","The quotients are equal"]);
ask("Compare two divisors","For a total of 12, divide first by ~\\frac38~ and then by ~\\frac68~. Enter both answers.","s8DivisorSwap",[12,3,8,6],[32,16],
  "Use 96 eighths.","With three eighths per group ~96/3=32~.","With six per group ~96/6=16~. Both results multiply back to 12.","ordered");
ask("A change of two fifths","Calculate ~8\\div\\frac25~ and ~8\\div\\frac45~ in order.","s8DivisorSwap",[8,2,5,4],[20,10],
  "A whole has five fifths.","Forty fifths in groups of two gives 20.","Forty fifths in groups of four gives 10.","ordered");
ask("A fixed denominator","For a fixed positive integer and a positive proper divisor ~n/12~, how does the quotient change as n increases?","s8DivisorSwap",[6,3,12,7],"It decreases",
  "The available number of twelfths stays fixed.","More twelfths are required for each group as n increases.","The number of groups decreases. For a total of 6, the expression is ~72/n~.",["It increases","It decreases","It is constant"]);
ask("Add the same amount?","A student claims adding ~1/8~ to a positive divisor always reduces the quotient by the same amount. For a total of 3, compare the quotients for divisors ~1/8~, ~2/8~ and ~3/8~. Is the claim true?","s8DivisorSwap",[3,1,8,2],"No",
  "Find all three counts from 24 eighths.","The quotients are 24, 12 and 8.","The drops are 12 and 4. Equal changes in the divisor produced unequal changes in the quotient.",["Yes","No"]);
ask("Find two group sizes","A total of 12 litres fills 18 identical large bottles or 30 identical small bottles. Give the two capacities in litres as simplified fractions, large first.","s8DivisorSwap",[12,10,15,6],["2/3","2/5"],
  "Divide the total by the number of bottles in each design.","A large bottle holds ~12/18=2/3~ litre.","A small one holds ~12/30=2/5~ litre. The model compares these in fifteenths.","ordered");
ask("A planned output","To make 15 equal portions from 9 kg, then 18 equal portions from another 9 kg, what sizes in kilograms are needed? Give the two fractions in order.","s8DivisorSwap",[9,6,10,5],["3/5","1/2"],
  "Multiply each unknown group size by its group count.","The first size is ~9/15=3/5~ kg.","The second is ~9/18=1/2~ kg. The smaller portion gives more groups.","ordered");
ask("Use the last piece","A workshop needs 14 complete pieces, each ~\\frac57~ m long. How many whole metres must it buy if it can use all the material without waste?","s8MakeGroups",[10,5,7,0],10,
  "The number of groups and the size are known. Find the total.","Fourteen pieces need ~14\\times5/7=10~ m.","Check ~10\\div\\frac57=14~. No material remains.");

section("Exit · give the right unit",reader,5,[55,56,57],"Check a quotient, interpret a remainder and scale a rate.");
ask("Exit · count fractional groups","Calculate ~15\\div\\frac58~.","s8MakeGroups",[15,5,8,0],24,
  "Use the reciprocal of five eighths.","Cancel 5 in ~15\\times8/5~.","The answer is ~3\\times8=24~.");
ask("Exit · a leftover length","Cut 4 m into pieces of ~\\frac56~ m. Give the number of complete pieces and the length left in metres.","s8MakeGroups",[4,5,6,0],[4,"2/3"],
  "Count the 24 sixths in groups of five.","Four groups use 20 sixths.","The remaining four sixths give ~2/3~ m. The answer asks for a length.","ordered");
ask("Exit · an hourly rate","A machine makes 24 identical parts in ~\\frac35~ hour at a steady rate. How many parts does it make in one hour?","s8HourScale",[24,3,5,0],40,
  "Find the output in one fifth of an hour.","Three equal intervals give 24 parts, so one gives eight.","Five intervals give 40 parts in an hour.");

export const countFractionGroupsDeck=assemble(lowerLessons[121],groups,cards,{model:"s8MakeGroups",seed:[4,3,5,0]},{
  hook:"Each bottle holds three fifths of a litre. You have four litres. Does the amount left in litres equal the fraction of the next bottle you can fill?",
  objective:"Estimate and divide a positive integer by a proper fraction. Explain the reciprocal method and interpret the remainder in context.",
  success:"I can use a bar model or a reciprocal, compare strategies and tell the difference between an amount left and a fraction of a group.",
  codes:"8Nf.03",
  homework:"Choose four proper fractions. For each, divide six by the fraction using bars and a reciprocal. Improve one calculation by cancellation. Write a packing problem in which you need to round the group count up.",
  examples,notes:[
    ["Count","For ~n\\div\\frac pq~, split each whole into q pieces. Put p pieces in each group."],
    ["Reciprocal","~n\\div\\frac pq=\\frac{nq}p=n\\times\\frac qp~. Cancel factors before multiplying."],
    ["Leftovers","If r pieces are left, they equal ~r/q~ of a whole unit and ~r/p~ of another group."],
    ["Check","Multiply the exact quotient by the group size to recover the total."],
    ["Rates","At a constant rate, divide the amount by the time in hours to obtain the amount per hour."]
  ]
});
