import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions";

section("Divide in easy steps",reader,9,[1,2,3,5,7,8],"Factor a denominator, find one share and scale up. Keep the original value when simplifying.",
  ["Two short divisions","For ~\\frac5{18}~ of 144, use ~18=9\\times2~. Divide 144 by 9 to get 16 and by 2 to get 8. Five shares give 40. Reversing the two divisions gives the same final result."]);
ask("A friendly split","Find ~\\frac5{12}~ of 96. Divide by 3 first and then by 4. Enter the first result, the value of one twelfth and the final answer.","s7FactorPath",[8,3,4,5,0],[32,8,40],
  "The two divisions together divide by twelve.","~96\\div3=32~ and ~32\\div4=8~.","Take five equal shares to get ~5\\times8=40~.","ordered");
ask("Exchange equal shares","A class uses ~\\frac6{15}~ of 70 tokens. Enter the reduced fraction and the number of tokens used.","frScale",[2,5,70],["2/5",28],
  "Find a common factor of 6 and 15.","Divide both by 3. The share becomes two fifths.","One fifth is 14 tokens, so two fifths give 28.","ordered");
ask("Find a factor of one","In ~\\frac79\\times\\frac{18}7~, which two matching numbers can form a fraction equal to one? Enter the repeated number once, then the value of the product.","frProduct",[7,9,18,7],[7,2],
  "Group a numerator with an equal denominator.","The two sevens give ~7/7=1~.","The remaining product is ~18/9=2~.","ordered");
ask("Divide by twenty","Find ~\\frac7{20}~ of 180 using division by 4 then 5. Enter the amount after the first division and the final answer.","s7FactorPath",[9,4,5,7,0],[45,63],
  "Write 20 as a product of 4 and 5.","~180\\div4=45~. Dividing by 5 gives 9.","Seven lots of nine give 63.","ordered");
ask("Two orders for 24","To find ~\\frac{11}{24}~ of 192, compare dividing first by 8 with dividing first by 3. Enter the two first results in that order, then the common final answer.","s7FactorPath",[8,8,3,11,0],[24,64,88],
  "Follow each first step with the other division.","The first results are 24 and 64. Both routes then give one twenty-fourth as 8.","Multiplying by 11 gives 88 in either route.","ordered");
ask("Factor thirty","Calculate ~\\frac{13}{30}~ of 210 by dividing by 10 and then by 3. Enter the number in one thirtieth and the required total.","s7FactorPath",[7,10,3,13,0],[7,91],
  "Ten and three are factors of thirty.","The first division gives 21. One thirtieth is 7.","Thirteen shares give 91.","ordered");
ask("Check a division chain","Find ~\\frac{17}{36}~ of 252. Use 6 twice. Enter both division results and the final value.","s7FactorPath",[7,6,6,17,0],[42,7,119],
  "Thirty-six is six squared.","The divisions give 42 then 7.","~17\\times7=119~. This is just below half of 252, as expected.","ordered");
ask("Which routes work?","Select every expression equal to ~\\frac5{14}~ of 168.","s7FactorPath",[12,7,2,5,0],"168 ÷ 7 ÷ 2 × 5|168 ÷ 2 ÷ 7 × 5|168 × 5 ÷ 14",
  "Look for a total divisor of fourteen.","The two factors of 14 may be used in either order. Multiplying by five first also gives the same result.","The answer is 60. Dividing by 7 and then multiplying by 2 gives a different value.",["168 ÷ 7 ÷ 2 × 5","168 ÷ 2 ÷ 7 × 5","168 × 5 ÷ 14","168 ÷ 7 × 2 × 5"]);

section("Exchange equivalent fractions",reader,10,[9,11,13,15,16,18],"Reduce the fractional operator or the amount before multiplying.",
  ["Look at the whole expression","For ~\\frac{12}{35}\\times70~, cancel the factor 35 between 70 and the denominator. Two copies of twelve give 24. There is no need to multiply 12 by 70 first."]);
ask("A long strip","Cut ~\\frac9{28}~ of a 196 cm strip. Divide by 7, then 4. Enter the amount in one part and the cut length in cm.","s7FactorPath",[7,7,4,9,0],[7,63],
  "Calculate one twenty-eighth of 196.","~196\\div7=28~ and ~28\\div4=7~.","Nine parts have length 63 cm.","ordered");
ask("A box of tiles","A design uses ~\\frac{19}{32}~ of 256 tiles. Find the number used, then the number left.","s7FactorPath",[8,8,4,19,0],[152,104],
  "Divide by 8 and then 4 for a single share.","One share is 8. Nineteen shares use 152 tiles.","Subtract 152 from 256 to get 104 tiles left.","ordered");
ask("Mental arithmetic with 45","Find ~\\frac{16}{45}~ of 315. Divide by 9 then 5. Enter all three results including the final multiplication.","s7FactorPath",[7,9,5,16,0],[35,7,112],
  "The first division removes the factor nine.","The divisions give ~315\\div9=35~ and ~35\\div5=7~.","Sixteen groups of seven total 112.","ordered");
ask("More than one share","Calculate ~\\frac{15}{12}~ of 84. Enter the simplified fraction and the amount. Explain why it exceeds 84.","s7FactorPath",[7,3,4,15,0],["5/4",105],
  "The numerator exceeds the denominator.","The fraction reduces to five quarters. One quarter is 21.","Five quarters give 105. That is one whole amount plus a quarter more.","ordered");
ask("Simplify a class vote","Nine twenty-firsts of 56 voters chose red. Give the fraction in simplest form and then the number of red votes.","frScale",[3,7,56],["3/7",24],
  "Both parts of the fraction have a factor of three.","~9/21=3/7~. One seventh of 56 gives 8.","Three sevenths give 24 red votes.","ordered");
ask("An equal discount","A price of 96 units falls by ~\\frac{14}{32}~ of its value. Enter the reduced discount fraction, then the amount of the discount.","s7FactorPath",[6,4,4,7,0],["7/16",42],
  "Divide numerator and denominator by two.","Seven sixteenths of 96 is seven times six.","The discount is 42 units. The amount left to pay would be 54.","ordered");
ask("Same share, new whole","The same fraction ~\\frac{15}{24}~ of two batches of 64 and 104 stickers is used. Enter the two numbers used.","frScale",[5,8,64],[40,65],
  "Exchange fifteen twenty-fourths for five eighths.","The two eighth shares are 8 and 13 respectively.","Five of each gives 40 and 65. The same fraction can represent different counts.","ordered");
ask("A factor in the amount","Calculate ~\\frac{11}{18}\\times54~. Enter the result of dividing 54 by 18, then the final answer.","s7FactorPath",[3,6,3,11,0],[3,33],
  "The denominator divides the whole multiplier.","~54/18=3~. This removes the denominator entirely.","Multiply 11 by 3 to obtain 33.","ordered");
ask("A hidden third","A team delivers ~\\frac{16}{48}~ of 135 parcels. Enter the simplified share and the number of parcels delivered.","frScale",[1,3,135],["1/3",45],
  "Divide both parts of the fraction by 16.","The fraction becomes one third.","~135\\div3=45~ parcels.","ordered");
ask("Compare two shares","Which is larger, ~\\frac{18}{30}~ of 85 or ~\\frac9{15}~ of 90? Enter both results in order and their positive difference.","frScale",[3,5,85],[51,54,3],
  "Simplify each share before comparing the amounts.","Both fractions reduce to ~3/5~. Three fifths of 85 is 51 and of 90 is 54.","The second is larger by 3. This is three fifths of the extra 5.","ordered");

section("Rearrange a product",reader,9,[19,20,22,24,25,26],"Use the distributive law and spot a factor equal to one without changing the value.",
  ["Find a useful partner","In ~\\frac{13}8\\times\\frac5{13}~, group the two thirteens as ~13/13~. This leaves ~5/8~. You may rearrange factors in a product, but you cannot cancel terms across addition."]);
ask("Split an amount","Find ~\\frac7{12}~ of 156 by splitting it into 120 and 36. Enter the two partial products, then the sum.","s7SplitShare",[7,12,120,36,0],[70,21,91],
  "Take the same fraction of both parts.","Seven twelfths of 120 is 70. Seven twelfths of 36 is 21.","Adding gives 91. Check by finding one twelfth of 156 first.","ordered");
ask("Double one, halve another","Find ~\\frac38\\times64~ by doubling the fraction and halving the whole number. Enter the new fraction in lowest terms, the new whole number and the product.","frScale",[3,4,32],["3/4",32,24],
  "Doubling one factor and halving the other preserves the product.","Double three eighths to get three quarters. Half of 64 is 32.","Three quarters of 32 is 24.","ordered");
ask("Use a simpler fraction","Find ~\\frac{21}{35}\\times75~. Enter the reduced fraction and the final result.","frScale",[3,5,75],["3/5",45],
  "Each term of the fraction has a factor of seven.","Dividing by 7 gives ~3/5~.","A fifth of 75 is 15, so the answer is 45.","ordered");
ask("Trade a common factor","Simplify ~\\frac{14}{25}\\times\\frac5{21}~. Enter the final numerator and denominator separately.","frProduct",[14,25,5,21],[2,15],
  "Find a common factor of 14 and 21 and another of 5 and 25.","The first pair reduces to 2 and 3. The second reduces to 1 and 5.","The reduced product has numerator 2 and denominator ~5\\times3=15~.","ordered");
ask("Find the missing multiplier","In ~\\frac{12}{20}\\times n=42~, enter the simplified fraction first, then n.","frRecover",[3,2,42],["3/5",70],
  "Three equal parts have value 42.","The fraction reduces to ~3/5~. Each fifth is 14.","Five equal parts give ~n=70~. Check three fifths of 70 is 42.","ordered");
ask("A product of reciprocals","Complete ~\\frac{13}{17}\\times\\frac{n}{13}=1~. Enter n, then the product when n is doubled.","frProduct",[13,17,17,13],[17,2],
  "A number times its reciprocal gives one.","The second fraction must be ~17/13~. Thus n = 17.","Doubling just one numerator doubles the product to 2.","ordered");
ask("Cancel around a chain","Calculate ~\\frac57\\times\\frac98\\times\\frac75~. Enter the product of the first and last factors, then the value of the chain.","frProduct",[5,7,7,5],[1,"9/8"],
  "Reorder the factors to place reciprocals together.","Five sevenths times seven fifths makes 1.","The middle factor remains, so the chain equals ~9/8~.","ordered");
ask("Find the lost factor","A product ~\\frac47\\times x\\times\\frac58~ is meant to equal ~\\frac58~. What fraction x will restore the value?","frProduct",[4,7,7,4],"7/4",
  "The first two factors must make 1.","The reciprocal of four sevenths is seven quarters.","~4/7\\times7/4=1~, so the last factor retains its value.","simplest");

section("Simplify before expanding",reader,6,[27,29,30,31],"Look for a unit product, use a nearby amount and recognise an extra copy.",
  ["One more copy","The sum ~\\frac59+8\\times\\frac59~ has nine copies of five ninths. The answer is 5. The first term has an implied multiplier of one."]);
ask("Keep a third factor","Rearrange ~\\frac67\\times\\frac{11}6\\times\\frac7{10}~. Enter the value of the first two factors together, then the simplified final value.","frProduct",[6,7,11,6],["11/7","11/10"],
  "Cancel the sixes first.","The first two factors make ~11/7~.","Multiplying by ~7/10~ cancels the sevens and gives ~11/10~.","ordered");
ask("Pair two factors","Find ~\\frac{13}{15}\\times\\frac5{13}\\times9~. Enter the fraction made by the first two factors and the final value.","frProduct",[13,15,5,13],["1/3",3],
  "Look for a factor of one involving 13.","The thirteens cancel, leaving ~5/15=1/3~.","A third of nine is 3.","ordered");
ask("Do not cancel two tops","A learner changes ~\\frac69\\times\\frac3{10}~ to ~\\frac29\\times\\frac1{10}~ by dividing both numerators by 3. Enter the true product and then the learner's product in lowest terms.","frProduct",[6,9,3,10],["1/5","1/45"],
  "Ask which denominator was divided by the same factor.","The original product is ~18/90=1/5~. The altered product is ~2/90=1/45~.","Both top factors were divided by 3 while neither bottom factor changed. The altered value is one ninth of the correct value.","ordered");
ask("Subtract a convenient piece","Calculate ~\\frac56~ of 114 using ~114=120-6~. Enter the products of five sixths with 120 and with 6, then the final result.","s7SplitShare",[5,6,120,6,1],[100,5,95],
  "The subtraction must remain between the two smaller products.","Five sixths of 120 is 100 and five sixths of 6 is 5.","Subtract 5 from 100 to obtain 95.","ordered");
ask("An invisible one","Calculate ~\\frac7{11}+10\\times\\frac7{11}~. Enter the total number of copies of seven elevenths and the result.","s7CopiesOf",[7,11,1,10,0],[11,7],
  "Count the first fraction as one copy.","There are ~1+10=11~ copies.","Eleven copies of seven elevenths make exactly 7.","ordered");

section("Start with one whole",reader,11,[32,34,36,37,38,40],"Replace a fraction near one by a whole minus the part left out.",
  ["Count the missing part","For ~\\frac{19}{20}~ of 160, count the twentieth you do not need. It is 8. Subtract from 160 to get 152."]);
ask("Leave out a tenth","Find ~\\frac9{10}~ of 230. Enter the amount left out and the amount kept.","s7TakeRest",[23,10,1,0],[23,207],
  "Nine tenths is one whole minus one tenth.","One tenth is 23.","Subtract ~230-23=207~.","ordered");
ask("A missing twelfth","A theatre sells ~\\frac{11}{12}~ of 252 tickets. Enter the unsold count and the sold count in order.","s7TakeRest",[21,12,1,0],[21,231],
  "Count the unsold share first.","~252\\div12=21~ tickets are unsold.","The theatre sells ~252-21=231~ tickets.","ordered");
ask("Two parts omitted","Calculate ~\\frac{13}{15}~ of 225. Enter the omitted fraction in simplest form and the final value.","s7TakeRest",[15,15,2,0],["2/15",195],
  "How many fifteenths make up the missing part?","Two fifteenths are missing. Each fifteenth is 15, so remove 30.","The amount kept is 195.","ordered");
ask("Three unpainted panels","A wall is divided into 16 identical panels costing 12 units each to paint. Only 13 are painted. Enter the cost for the whole wall and the actual cost.","s7TakeRest",[12,16,3,0],[192,156],
  "Find the saving on three panels.","All 16 cost ~16\\times12=192~ units. The saving is 36.","The actual cost is ~192-36=156~ units.","ordered");
ask("Identify the complement","Which quick calculation gives ~\\frac{17}{18}~ of 144?","s7TakeRest",[8,18,1,0],"144 − 144 ÷ 18",
  "Seventeen eighteenths misses one eighteenth.","One eighteenth is ~144\\div18=8~.","Subtract 8 from 144. The result is 136.",["144 − 17","144 − 144 ÷ 18","144 ÷ 18 − 1","144 − 18"]);
ask("Why two shares?","Which two expressions give ~\\frac{23}{25}~ of 200?","s7TakeRest",[8,25,2,0],"200 − 2 × 8|23 × 8",
  "One twenty-fifth is 8.","Keep 23 lots of 8, or remove two lots of 8 from 200.","Both give 184. Subtracting just 2 would remove two units instead of two shares.",["200 − 2 × 8","200 − 2","23 × 8","200 − 8"]);
ask("Choose a method for a small fraction","Which method finds ~\\frac1{20}~ of 180 in one division?","s7TakeRest",[9,20,19,1],"Divide 180 by 20",
  "Count the smaller side of the split.","The required share is already a single part.","~180\\div20=9~. Subtracting nineteen parts would take extra work.",["Divide 180 by 19","Divide 180 by 20","Subtract 20 from 180"]);
ask("A near-whole share","Find ~\\frac{21}{24}~ of 312 by removing the missing parts. Enter the value of one part, the amount removed and the result.","s7TakeRest",[13,24,3,0],[13,39,273],
  "Twenty-four equal parts form the whole.","One part is 13. Remove three parts, worth 39.","The answer is ~312-39=273~. Check using seven eighths of 312.","ordered");
ask("A short race route","A runner covers ~\\frac{14}{15}~ of 225 m. Find the distance left in metres, then the distance covered in metres.","s7FactorPath",[15,3,5,1,0],[15,210],
  "First find one fifteenth of the distance.","The remaining distance is ~225\\div15=15~ m.","The covered distance is ~225-15=210~ m.","ordered");
ask("Two equal reductions","A warehouse removes ~\\frac1{12}~ of the original 360 boxes twice. Enter the total removed, then the remaining fraction of the original stock in simplest form.","s7TakeRest",[30,12,2,0],[60,"5/6"],
  "Both reductions refer to the original total.","One twelfth of 360 is 30. Two removals take 60 boxes.","Ten twelfths remain, which simplify to five sixths.","ordered");

section("Order of operations",reader,9,[42,43,44,45,46],"Respect brackets and collect identical fractional units before carrying out a long calculation.",
  ["Track the multiplier","In ~\\frac23(\\frac16+\\frac36)~ both terms are multiplied by two thirds. In ~\\frac23\\times\\frac16+\\frac36~ only the first is multiplied by two thirds."]);
ask("Move the brackets","Evaluate ~\\frac25(\\frac15+\\frac35)~ and ~\\frac25\\times\\frac15+\\frac35~. Enter the two results in order as fractions.","frBrackets",[2,1,3,5,1],["8/25","17/25"],
  "Add inside brackets first. Without brackets, multiply first.","The first expression gives ~2/5\\times4/5=8/25~.","The second gives ~2/25+15/25=17/25~. Change the order in the model to check.","ordered");
ask("Spot the matching expression","Which calculation is equivalent to ~\\frac37(\\frac27+\\frac47)~?","frBrackets",[3,2,4,7,1],"3/7 × 2/7 + 3/7 × 4/7",
  "Apply the multiplier to each part of the sum.","The two products are ~6/49~ and ~12/49~.","They total ~18/49~, the same as ~3/7\\times6/7~.",["3/7 × 2/7 + 4/7","3/7 × 2/7 + 3/7 × 4/7","3/7 + 2/7 × 4/7"]);
ask("Make a whole number","Calculate ~4\\times\\frac59+5\\times\\frac59~. Enter the combined number of copies and the result.","s7CopiesOf",[5,9,4,5,0],[9,5],
  "Both products use the same fraction.","Add the multipliers to make nine copies.","~9\\times5/9=5~.","ordered");
ask("Subtract like copies","Find ~17\\times\\frac7{12}-5\\times\\frac7{12}~. Enter the number of copies left and the result.","s7CopiesOf",[7,12,17,5,1],[12,7],
  "Subtract the second count from the first.","There are twelve copies left.","Twelve copies of seven twelfths equal 7.","ordered");
ask("Count twice the denominator","Find ~7\\times\\frac38+9\\times\\frac38~. Enter the total number of copies and the answer.","s7CopiesOf",[3,8,7,9,0],[16,6],
  "How many lots of eight copies are there?","Sixteen copies make two sets of eight.","Each set contributes 3, so the answer is 6.","ordered");

section("Exit check",reader,6,[47,48,49],"Choose a factor, use a missing part and preserve brackets.");
ask("Exit · a factor pair","Use factors of 42 to find ~\\frac{13}{42}~ of 294. Enter the value of one share, then your answer.","s7FactorPath",[7,6,7,13,0],[7,91],
  "Divide by 6 and then 7.","~294\\div6=49~ and ~49\\div7=7~.","Thirteen shares give 91.","ordered");
ask("Exit · count backwards","What is ~\\frac{19}{21}~ of 336? Explain how the two missing shares help.","s7TakeRest",[16,21,2,0],304,
  "Find two twenty-firsts first.","One share is 16, so two shares make 32.","Subtract 32 from 336 to get 304.");
ask("Exit · combine then multiply","Evaluate ~\\frac38(\\frac18+\\frac58)~. Give the result as a fraction in lowest terms.","frBrackets",[3,1,5,8,1],"9/32",
  "Add the two eighth fractions inside the brackets.","The sum inside is ~6/8~. Multiply by ~3/8~ to get ~18/64~.","Dividing numerator and denominator by 2 gives ~9/32~.","simplest");

export const fractionStrategiesDeck=assemble(lowerLessons[36],groups,cards,{model:"s7FactorPath",seed:[8,3,4,5,0]},{
  hook:"Would you count nineteen equal parts or find the one part that is missing? Try both methods with nineteen twentieths of a quantity.",
  objective:"Use common factors, equivalent fractions, regrouping, the distributive law and the order of operations to simplify fraction calculations.",
  success:"I can justify a shorter method, explain why a cancellation keeps the value and diagnose a misplaced bracket.",
  codes:"7Nf.04 · TWM.07",
  homework:"Write three pairs of equivalent calculations. Use factors for one, a missing share for another and repeated copies of a fraction for the third. Give both solutions. Then move a pair of brackets to make a different answer and explain what changed.",
  examples,notes:[
    ["Factor","Dividing by a product of positive factors is the same as dividing by each in turn."],
    ["Exchange","Use an equivalent fraction or move a factor from one part of a product to another."],
    ["Cancel","Look for a common factor in the numerator and denominator of a product. Never cancel across a sum without factoring first."],
    ["Distribute","Multiply each part of a sum or difference by the same factor. Combine identical copies by adding or subtracting their counts."],
    ["Complement","For a fraction near one, remove the smaller missing share from the full amount."],
    ["Order","Use brackets first. Multiplication and division have the same priority and go left to right. Then add or subtract from left to right."]
  ]
});
