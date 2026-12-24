import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Which operation comes first?",reader,10,[1,2,3,5,6,8,10,11],"Read the grouping before calculating. Compare a sum multiplied as a whole with a sum containing a product.",
  ["Two different routes","With brackets, ~(0.8+0.2)\\times3=3~. Without brackets, ~0.8+0.2\\times3=1.4~. Only the second addend is tripled in the ungrouped version."]);
ask("A useful replacement","Which expression is equivalent to ~7.3\\times9.9~?","s8StripProduct",[730,10,10,0,0],"73 − 0.73",
  "View the multiplier as ten minus a tenth.","Ten copies give 73. The strip to remove has width 0.1 and height 7.3.","That strip has area 0.73, so subtract 0.73.",["73 − 0.1","73 − 0.73","73 + 0.73"]);
ask("Brackets or priority","Calculate ~(0.6+0.4)\\times1.5~ and then ~0.6+0.4\\times1.5~.","s8OperationTree",[6,4,15,0,0],[1.5,1.2],
  "The first calculation groups both tenths.","With brackets the sum is one, giving 1.5.","Without them, multiply 0.4 by 1.5 to get 0.6, then add 0.6 for 1.2.","ordered");
ask("Remove one tenth","Use ~3.6\\times(10-0.1)~. Give the amount removed from 36 and the result.","s8StripProduct",[360,10,10,0,0],[.36,35.64],
  "The strip is one tenth of 3.6.","Its area is 0.36.","Subtract from 36 for 35.64.","ordered");
ask("A pair of halves","Calculate ~0.5\\times8.6~ and ~0.5\\times(8.6+1.4)~.","s8MultiplyPlaces",[5,1,86,1,0],[4.3,5],
  "Multiplying by 0.5 halves a quantity.","Half of 8.6 is 4.3.","The sum inside brackets is ten. Half of ten is five.","ordered");
ask("Regroup a product","For ~4\\times3.7\\times0.25~, multiply the first and last factors together. Give their product and then the full answer.","s8MultiplyPlaces",[4,0,25,2,0],[1,3.7],
  "A quarter and four pair well.","The two outside factors multiply to one.","Multiplying the remaining 3.7 by one leaves 3.7.","ordered");
ask("Subtraction inside or outside","Calculate ~(5.2-1.2)\\times3~ and then ~5.2-1.2\\times3~.","s8OperationTree",[52,12,30,1,0],[12,1.6],
  "In the second expression only 1.2 is tripled.","The first result is ~4\\times3=12~.","The second is ~5.2-3.6=1.6~.","ordered");
ask("Make ten tenths","Find ~(0.7+0.3)\\times0.8~ and then ~0.7+0.3\\times0.8~.","s8OperationTree",[7,3,8,0,0],[.8,.94],
  "Keep multiplication ahead of addition unless the brackets say otherwise.","The bracket gives one. The first product is 0.8.","The ungrouped route is ~0.7+0.24=0.94~.","ordered");
ask("A negative result appears","Give ~(2.3-1.8)\\times2~ and ~2.3-1.8\\times2~.","s8OperationTree",[23,18,20,1,0],[1,-1.3],
  "Only one expression doubles a difference.","Doubling 0.5 gives one.","Subtracting 3.6 from 2.3 gives −1.3.","ordered");
ask("The effect of one","Find ~(3.1+1.7)\\times1~ and ~3.1+1.7\\times1~. Explain the agreement.","s8OperationTree",[31,17,10,0,0],[4.8,4.8],
  "A factor of one leaves every quantity unchanged.","The whole sum 4.8 stays 4.8 after multiplication.","The second term also stays 1.7 when multiplied alone. Both answers are 4.8.","ordered");
ask("What happens with zero?","Calculate ~(6.3-2.1)\\times0~ and ~6.3-2.1\\times0~.","s8OperationTree",[63,21,0,1,0],[0,6.3],
  "Decide what is being multiplied by zero.","The entire bracket in the first expression gives a zero product.","Only 2.1 is multiplied by zero in the second, leaving 6.3.","ordered");
ask("Compare the difference","For ~(2.4+1.6)\\times0.5~ give the answer and then the amount by which ~2.4+1.6\\times0.5~ exceeds it.","s8OperationTree",[24,16,5,0,0],[2,1.2],
  "Calculate both expressions before comparing them.","The first is half of four, giving two. The second is ~2.4+0.8=3.2~.","The excess is 1.2, half the first addend.","ordered");

section("Subtract a thin strip",reader,8,[12,13,15,16,17],"Use the distributive law to remove the correct fraction of a full copy. Check the direction of the correction.",
  ["One tenth below five","To calculate ~6.7\\times4.9~, start with ~6.7\\times5=33.5~. The extra 0.1 copy has value 0.67. Remove it to get 32.83."]);
ask("A tenth below three","For ~5.8\\times2.9~ give the product with three and then the corrected result.","s8StripProduct",[580,3,10,0,0],[17.4,16.82],
  "Replace 2.9 by ~3-0.1~.","Three copies of 5.8 make 17.4.","Remove 0.58 to get 16.82.","ordered");
ask("A tenth below ten","Give the correction to subtract and the product for ~8.25\\times9.9~.","s8StripProduct",[825,10,10,0,0],[.825,81.675],
  "First find ten times the other factor.","The easy product is 82.5 and the strip is 0.825.","The difference is 81.675.","ordered");
ask("A tenth below two","For ~0.46\\times1.9~ give the easy product with two and the corrected result.","s8StripProduct",[46,2,10,0,0],[.92,.874],
  "Double 0.46, then remove one tenth of 0.46.","The double is 0.92. The correction is 0.046.","Subtracting gives 0.874.","ordered");
ask("A tenth above four","For ~3.7\\times4.1~ give the extra strip and the final answer.","s8StripProduct",[370,4,10,1,0],[.37,15.17],
  "The actual width exceeds four.","The extra strip contributes 0.37.","Add that to 14.8 for 15.17.","ordered");
ask("Both sides of six","Give ~2.4\\times5.9~ and ~2.4\\times6.1~ by first finding six copies.","s8StripProduct",[240,6,10,0,0],[14.16,14.64],
  "Use the same adjustment either side of six.","The central value is 14.4. A tenth copy is 0.24.","The products are ~14.4-0.24=14.16~ and ~14.4+0.24=14.64~.","ordered");
ask("Find the valid expansion","Which expression equals ~(2.6-0.4)\\times1.2~?","s8OperationTree",[26,4,12,1,0],"2.6 × 1.2 − 0.4 × 1.2",
  "The multiplier acts on every part of the bracket.","Multiply the first term by 1.2 and the subtracted term by 1.2.","The difference is ~3.12-0.48=2.64~, also ~2.2\\times1.2~.",["2.6 − 0.4 × 1.2","2.6 × 1.2 − 0.4","2.6 × 1.2 − 0.4 × 1.2"]);

section("Choose a nearby whole",reader,8,[18,20,21,22,23],"Use an exact adjustment from a nearby whole number. Decide whether to add or remove the small product.",
  ["A hundredth below a whole","For ~4.5\\times7.99~, eight copies give 36. One hundredth of 4.5 is 0.045. Subtract this to obtain 35.955."]);
ask("A hundredth below ten","For ~8.4\\times9.99~, give the amount to remove from 84 and the exact answer.","s8StripProduct",[840,10,1,0,0],[.084,83.916],
  "The missing strip is 0.01 copy wide.","A hundredth of 8.4 is 0.084.","The difference is 83.916.","ordered");
ask("A few tenths short","Give ~7.5\\times4~ and then use it to find ~7.5\\times3.8~.","s8StripProduct",[750,4,20,0,0],[30,28.5],
  "The second width falls short by two tenths.","Four copies make 30.","Two tenths of 7.5 is 1.5. Remove it for 28.5.","ordered");
ask("Near one hundred","For ~1.24\\times99.9~ give the correction from the product with 100 and then the exact result.","s8StripProduct",[124,100,10,0,0],[.124,123.876],
  "Separate the full hundred copies from the missing tenth.","A hundred copies make 124. The missing tenth contributes 0.124.","The result is 123.876.","ordered");
ask("Just over two","For ~6.8\\times2.05~ give the extra amount above the product with two and then the total.","s8StripProduct",[680,2,5,1,0],[.34,13.94],
  "Five hundredths is half a tenth.","A tenth of 6.8 is 0.68. Half of this is 0.34.","The result is ~13.6+0.34=13.94~.","ordered");
ask("Area by subtraction","A 5 m by 3.6 m rectangle loses a strip 0.2 m wide along the full 3.6 m side. Give the removed and remaining areas in square metres.","s8DecArea",[48,36,0],[.72,17.28],
  "Find the full area and subtract the thin rectangle.","The strip measures ~0.2\\times3.6=0.72~ square metre.","The original 18 square metres reduce to 17.28. Check using the new width 4.8 m.","ordered");
ask("Compare a pair around ten","Give ~4.18\\times9.98~ and ~4.18\\times10.02~.","s8StripProduct",[418,10,2,0,0],[41.7164,41.8836],
  "Find the size of a two-hundredths adjustment.","The midpoint product is 41.8 and the correction is 0.0836.","The lower product is 41.7164 and the higher is 41.8836.","ordered");

section("Pair factors with a purpose",reader,7,[24,25,27,28,29],"Change the order and grouping of multiplication. Keep track of whether a term is a factor or a divisor.",
  ["Turn two factors into one","For ~2.5\\times7.3\\times4~, pair 2.5 with four to make ten. The remaining multiplication gives 73. Commutativity swaps factors and associativity changes the grouping."]);
ask("Pair to make ten","Find the product of the outside factors in ~1.25\\times6.7\\times8~, then the whole product.","s8MultiplyPlaces",[125,2,8,0,0],[10,67],
  "Eight quarters make two wholes.","Eight copies of 1.25 make ten.","Multiplying 6.7 by ten gives 67.","ordered");
ask("Division and a helpful pair","Evaluate ~7.2\\div0.8~ and then ~7.2\\div0.8\\times0.5~.","s8DivScale",[72,1,8,0,1,0],[9,4.5],
  "Process the division and multiplication from left to right.","Dividing 72 by eight gives nine.","Half of nine is 4.5. Multiplying the divisor by 0.5 inside a bracket would give a different expression.","ordered");
ask("Pair to make one","For ~0.2\\times13.6\\times5~ give the product of 0.2 and 5, then the final value.","s8MultiplyPlaces",[2,1,5,0,0],[1,13.6],
  "One fifth pairs with five.","The outside factors give one.","The product is one lot of 13.6.","ordered");
ask("Two useful pairs","For ~0.4\\times0.125\\times25\\times8~ give the product of 0.4 and 25 and then the full answer.","s8MultiplyPlaces",[125,3,8,0,0],[10,10],
  "Try pairing an eighth with eight.","The first chosen pair gives ten. The other pair is ~0.125\\times8=1~.","The two pair products give ten.","ordered");
ask("A product near a hundred","Evaluate ~2.5\\times0.6\\times4\\times15~ by pairing 2.5 with four. Give the product of the remaining factors and then the final result.","s8MultiplyPlaces",[6,1,15,0,0],[9,90],
  "One pair gives a whole ten.","The other pair gives ~0.6\\times15=9~.","Multiply ten by nine for 90.","ordered");
ask("Which regrouping is valid?","Which expression always equals ~(a+b)\\times0.4~?","s8OperationTree",[17,33,4,0,0],"0.4a + 0.4b",
  "A single multiplier can be distributed through a sum.","Four tenths of the total is four tenths of each part added together.","Both terms must carry the multiplier 0.4.",["a + 0.4b","0.4a + 0.4b","0.4a + b"]);

section("Split and recombine",reader,11,[30,31,33,34,35,37,39],"Split a factor into easy pieces or recover one common factor from a sum of products.",
  ["An exact split","To multiply by 1.25, add a quarter. For example ~8.4\\times1.25=8.4+2.1=10.5~. The split is exact and needs no rounding."]);
ask("Use one and a half","For ~7.8\\times1.5~, give the half-copy and the full answer.","s8MultiplyPlaces",[78,1,15,1,0],[3.9,11.7],
  "Split the multiplier into one and a half.","Half of 7.8 is 3.9.","Add a full copy to get 11.7.","ordered");
ask("Three quarters","Find one quarter and then three quarters of 6.4.","s8MultiplyPlaces",[64,1,75,2,0],[1.6,4.8],
  "Halve the number twice.","One quarter is 1.6.","Three such quarters give 4.8, the same as multiplying by 0.75.","ordered");
ask("An eighth beyond two","For ~5.6\\times2.125~ give the value of one eighth of 5.6 and then the product.","s8MultiplyPlaces",[56,1,125,3,0],[.7,11.9],
  "Use two whole copies and an eighth.","One eighth is 0.7 because eight times 0.7 is 5.6.","Add 0.7 to 11.2 to get 11.9.","ordered");
ask("Use the same factor twice","Calculate ~0.6\\times4.2~ and use it to find ~1.6\\times4.2~.","s8MultiplyPlaces",[6,1,42,1,0],[2.52,6.72],
  "The second calculation contains one extra 4.2.","Six tenths of 4.2 is 2.52.","Adding 4.2 gives 6.72.","ordered");
ask("Choose the split","Which sum equals ~3.8\\times2.25~?","s8StripProduct",[380,2,25,1,0],"7.6 + 0.95",
  "Use two copies and a quarter of a copy.","Double 3.8 for 7.6 and divide 3.8 by four for 0.95.","The correct sum is 7.6 plus 0.95.",["7.6 + 0.25","7.6 + 0.95","3.8 + 0.95"]);
ask("A common width","Find the combined height and total area of rectangles of width 2.7 m with heights 0.8 m and 1.2 m, stacked vertically. Give metres then square metres.","s8OperationTree",[8,12,27,0,0],[2,5.4],
  "The same width occurs twice.","The heights sum to two metres.","The area is ~2.7(0.8+1.2)=5.4~ square metres.","ordered");
ask("A difference of products","For ~5.9\\times3.8-5.9\\times2.8~, give the difference of the two changing factors and the result.","s8OperationTree",[38,28,59,1,0],[1,5.9],
  "Take out 5.9 as a common factor.","The bracket is ~3.8-2.8=1~.","The product is therefore 5.9.","ordered");
ask("An exact whole","Use a common factor for ~0.35\\times7.6+0.65\\times7.6~. Give the combined coefficient and the value.","s8StripProduct",[760,1,35,0,0],[1,7.6],
  "Check if the two shares make a whole.","The combined coefficient is ~0.35+0.65=1~.","One copy of 7.6 gives 7.6.","ordered");
ask("A fraction with a decimal","Combine ~\\frac34\\times8.8+0.5\\times8.8~. Give the multiplier in decimal form and then the result.","s8StripProduct",[880,1,25,1,0],[1.25,11],
  "Convert three quarters to 0.75.","The combined multiplier is ~0.75+0.5=1.25~.","Add one quarter of 8.8 to 8.8, giving ~8.8+2.2=11~.","ordered");
ask("Identify the shortcut","Which choice gives the quickest single multiplication for ~8.1\\times4.6+1.9\\times4.6~?","s8OperationTree",[81,19,46,0,0],"10 × 4.6",
  "The common factor is 4.6.","Adding the other factors makes 10.","Multiply ~10\\times4.6=46~.",["10 × 9.2","6.2 × 4.6","10 × 4.6"]);

section("Check the whole and work backwards",reader,11,[40,41,43,44,45],"Treat the original as one whole. Test possible shares and reconstruct a hidden starting amount.",
  ["How much is left?","Two teams use 0.25 and 0.45 of the same 60 m roll. Together they use 0.70 of it. The remaining 0.30 equals 18 m. A check is ~15+27+18=60~."]);
ask("Two shares of a roll","A roll has 40 m. Two pieces are 0.35 and 0.45 of the original roll. Give the fraction left as a decimal and the remaining length in metres.","s8ShareSum",[35,45,40,0],[.2,8],
  "Both fractions use the same original length.","The fractions add to 0.80, leaving 0.20.","One fifth of 40 m is 8 m.","ordered");
ask("Complete the allocation","One team receives 0.62 of a 50-credit prize. Another gets the rest. Give the missing fraction as a decimal and the second team's amount.","s8ShareSum",[62,28,50,0],[.38,19],
  "The two shares must add to one.","The missing share is ~1-0.62=0.38~.","Multiply by fifty to get nineteen credits.","ordered");
ask("Too much requested","Two groups request 0.58 and 0.47 of an 80 kg supply. Give the combined fraction as a decimal and the extra kg needed.","s8ShareSum",[58,47,80,0],[1.05,4],
  "Compare the sum with one.","The requests add to 1.05 of the supply, exceeding it by 0.05.","Five hundredths of 80 kg is 4 kg.","ordered");
ask("Money remaining","A club spends 0.2 and three eighths of its original 80 credits. Give the total spent and the balance.","s8MultiplyPlaces",[375,3,80,0,0],[46,34],
  "Calculate the two shares of the original amount.","One fifth of 80 is 16. Three eighths is 30.","The total is 46 credits, leaving 34.","ordered");
ask("Does it fit?","Which pair of fractions uses exactly the whole supply?","s8ShareSum",[28,72,25,0],"0.28 and 18/25",
  "Write each fraction in hundredths.","Eighteen twenty-fifths is 0.72, which adds to 0.28 to give one.","The other pairs give 0.98 and 1.05.",["0.28 and 7/10","0.28 and 18/25","0.30 and 3/4"]);
ask("The hidden starting card","A machine adds 1.4 to a number, then multiplies by 0.5 to give 3.6. Give the number just before multiplication and the start.","s8OperationTree",[58,14,5,0,0],[7.2,5.8],
  "Undo halving before reversing the addition.","Doubling 3.6 gives 7.2.","Subtract 1.4 to recover 5.8. The bracketed calculation returns 3.6.","ordered");

section("Exit · select a mental strategy",reader,5,[46,47,48],"Check grouping, compensation and a shared factor.");
ask("Exit · compare two routes","Evaluate ~(1.8+0.2)\\times4~ and ~1.8+0.2\\times4~.","s8OperationTree",[18,2,40,0,0],[8,2.6],
  "The first uses four copies of the whole sum.","Four copies of two give eight.","Multiplying only the second term gives ~1.8+0.8=2.6~.","ordered");
ask("Exit · remove a hundredth","Calculate ~5.6\\times4.99~ mentally.","s8StripProduct",[560,5,1,0,0],27.944,
  "Start with five copies.","The product with five is 28. One hundredth of 5.6 is 0.056.","Remove this strip to get 27.944.");
ask("Exit · one common amount","Calculate ~0.39\\times72+0.61\\times72~ using one bracket.","s8ShareSum",[39,61,72,0],72,
  "Factor out 72.","The sum becomes ~(0.39+0.61)\\times72~.","The bracket is exactly one, so the result is 72.");

export const efficientDecimalsDeck=assemble(lowerLessons[107],groups,cards,{model:"s8StripProduct",seed:[360,10,10,0,0]},{
  hook:"How can you use a rectangle ten units wide to find the product with 9.9 exactly? Decide what to remove.",
  objective:"Use brackets, order of operations and the laws of arithmetic to simplify calculations involving decimals and fractions.",
  success:"I can justify a change of grouping, make an exact correction and check whether two fractions of the same quantity make one whole.",
  codes:"8Nf.04",
  homework:"Write four mental calculation challenges. Include a bracket that changes the result, a product near a whole number, a useful pair and a sum of two products. Exchange with a partner and compare methods.",
  examples,notes:[
    ["Priority","Evaluate brackets first. Multiply and divide from left to right before adding and subtracting."],
    ["Compensate","A change in one factor changes the product by that adjustment times the other factor."],
    ["Pair","Regroup multiplication to form a whole number or a factor of one."],
    ["Distribute","Multiply each term in a sum or difference. Read backwards to collect a common factor."],
    ["Whole","When shares refer to the same total, combine them before multiplying by that total."]
  ]
});
