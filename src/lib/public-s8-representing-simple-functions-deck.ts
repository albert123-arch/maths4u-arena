import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-linear-functions";

section("One output for each input",reader,9,[1,2,4,6,8,9],"For every allowed input a function gives exactly one output. Follow arrows from the input side. Different inputs may share an output.",
  ["From arrows to a rule","The arrows ~1\\to6~, ~2\\to10~, ~3\\to14~ fit ~y=4x+2~. Each input has a single output. The increase of four per unit input identifies the rate for a linear rule."]);
ask("Two machine runs","Double the input and add 5. Give the outputs for inputs 3 and 8 in order.","s8LinearMachine",[2,1,5,3,1,0],[11,21],
  "Use a fresh input on each run.","~2\\times3+5=11~.","~2\\times8+5=21~.","ordered");
ask("From arrows to an equation","A linear function sends 1 to 5, 2 to 8 and 4 to 14. Write the expression for y in terms of x.","s8Arrows",[1,0,0],"3x+2",
  "Check how the output changes when the input rises by one.","The increase from 5 to 8 is 3, so start with ~3x~.","Input 1 needs two more. The rule ~3x+2~ also sends 4 to 14.","expression");
ask("Signed inputs","Use ~y=4x-9~ for ~x=-2~ and ~x=0~. Give the two outputs.","s8LinearMachine",[4,1,-9,-2,1,0],[-17,-9],
  "Keep the negative sign on the first input.","~4(-2)-9=-17~.","~4(0)-9=-9~.","ordered");
ask("Two arrows arrive together","The only allowed inputs are ~-2,0,2~. They go to 4, 0, 4 respectively. Is this a function?","s8Arrows",[2,0,0],"Yes, each input has one output",
  "Count arrows leaving each input.","Both ~-2~ and 2 reach 4, but each input has just one destination.","A shared output is allowed, so the mapping defines a function.",["Yes, each input has one output","No, two inputs share 4","No, an input is negative"]);
ask("Write the output","Multiply x by seven and then subtract three. Enter the output as an expression in x.","s8LinearMachine",[7,1,-3,2,1,0],"7x-3",
  "Start with the product.","Multiply by seven to get ~7x~.","Subtract three once to get ~7x-3~.","expression");
ask("A negative multiplier","The machine multiplies by ~-3~ and adds 8. Give the outputs for inputs ~-4~ and 5.","s8LinearMachine",[-3,1,8,-4,1,0],[20,-7],
  "A product of two negative factors is positive.","~(-3)(-4)+8=20~.","~(-3)5+8=-7~.","ordered");
ask("Two fractional inputs","Use ~y=6x-1~ with inputs ~1/3~ and ~5/2~. Give the outputs in order.","s8LinearMachine",[6,1,-1,1,3,0],[1,14],
  "Cancel a factor of the denominator first.","~6\\times1/3-1=1~.","~6\\times5/2-1=14~.","ordered");
ask("An extra arrow","The arrows are ~1\\to2~, ~3\\to6~, ~3\\to8~ and ~4\\to8~. Which input prevents this from being a function?","s8Arrows",[3,0,0],3,
  "Look for an input with two destinations.","Input 1 goes only to 2 and input 4 only to 8.","Input 3 goes to both 6 and 8. It fails the single-output requirement.");
ask("An empty row","Allowed inputs are 2, 5 and 8. Only the arrows ~2\\to6~ and ~8\\to12~ are present. How many more arrows must be added to make a function on this set?","s8Arrows",[4,0,1],1,
  "Check every allowed input, including an empty row.","Input 5 has no assigned value.","Exactly one arrow from 5 to a single output is required.");

section("Words, tables and expressions",reader,8,[10,11,13,14,15],"Translate instructions in the stated order. The multiplier gives the change in output per unit input. The constant gives the output at zero.",
  ["The cost of a booking","A room costs 12 credits to book and 4 credits for each hour. For x hours, ~y=4x+12~. A table starts with 12 at zero hours, then 16 at one hour and 20 at two."]);
ask("Halve after adding","Add eight to x, then divide the result by two. Give an expression for the output.","s8LinearMachine",[1,2,4,6,1,0],"(x+8)/2",
  "Use brackets to keep both parts under the division.","The intermediate result is ~x+8~.","The output is ~(x+8)/2~. The model uses the equivalent route ~x/2+4~.","expression");
ask("Halve before adding","Divide x by two, then add eight. Write the expression for y.","s8LinearMachine",[1,2,8,6,1,0],"x/2+8",
  "Only the input is halved.","The intermediate value is ~x/2~.","Add eight to obtain ~x/2+8~.","expression");
ask("Complete a table","For ~y=\\frac34x+2~ give the y-values for ~x=8~ and ~x=18~.","s8LinearMachine",[3,4,2,8,1,0],[8,"31/2"],
  "Take three quarters before adding two.","Three quarters of eight is six, so the first result is eight.","~3\\times18/4+2=27/2+2=31/2~.","ordered");
ask("A decreasing function","For ~y=15-2x~ find the output for 6 and for 11.","s8LinearMachine",[-2,1,15,6,1,0],[3,-7],
  "The multiplier of x is negative two.","~15-12=3~.","~15-22=-7~.","ordered");
ask("A printing press","A press produces five labels per minute. Twelve labels are already complete. Write the total y after x more minutes as an expression in x.","s8LinearMachine",[5,1,12,3,1,0],"5x+12",
  "What is already present at time zero?","The press adds ~5x~ labels over x minutes.","The starting twelve make the total ~5x+12~.","expression");
ask("A water tank","A tank starts with 36 litres and loses 3 litres every minute. Until it empties, give the number of litres left after x minutes.","s8LinearMachine",[-3,1,36,4,1,0],"36-3x",
  "The starting amount is the value at time zero.","After x minutes the tank has lost ~3x~ litres.","The model is ~36-3x~ for ~0\\leq x\\leq12~.","expression");

section("Fill the missing cells",reader,10,[16,18,20,22,24,25],"Identify whether each missing entry is an input or an output. Work back from a known output by reversing the operations.",
  ["A mixed table","For ~y=4x+1~, input 6 gives 25. If the output is 33, subtract one and divide by four to find input 8. Check that 8 really does give 33."]);
ask("One of each","For ~y=3x+7~ give the output at ~x=4~ and then the input needed for ~y=40~.","s8LinearMachine",[3,1,7,40,1,1],[19,11],
  "Use the rule forwards, then backwards.","At 4 the output is ~12+7=19~.","For 40 the input is ~(40-7)/3=11~.","ordered");
ask("Reverse a subtraction","For ~y=5x-6~ give the inputs for outputs 9 and 34.","s8LinearMachine",[5,1,-6,9,1,1],[3,8],
  "What undoes subtracting six?","~(9+6)/5=3~.","~(34+6)/5=8~.","ordered");
ask("Missing middle","A number is multiplied by seven, then nine is added. The result is 58. What is the intermediate value just before adding nine?","s8LinearMachine",[7,1,9,58,1,1],49,
  "Reverse only the last operation.","Undo the addition to get ~58-9=49~.","The intermediate value is 49. The original input would be 7.");
ask("Negative output, positive input","For ~y=8-3x~ give the inputs for outputs ~-4~ and ~-13~.","s8LinearMachine",[-3,1,8,-4,1,1],[4,7],
  "Take eight away and divide by negative three.","~(-4-8)/(-3)=4~.","~(-13-8)/(-3)=7~.","ordered");
ask("Half a unit","For ~y=2x+3~ give the output at input ~-1/2~, then the input at output 10.","s8LinearMachine",[2,1,3,-1,2,0],[2,"7/2"],
  "Check the sign of the half.","~2(-1/2)+3=2~.","~x=(10-3)/2=7/2~.","ordered");
ask("Shift then multiply","A machine adds five and then multiplies by four. Write y as an expression in x.","s7CardMachine",[3,4,5,1,0],"4(x+5)",
  "The full output of the first box enters the second.","First ~x+5~.","Multiplying the whole sum gives ~4(x+5)=4x+20~.","expression");
ask("An amount left","A piece of cord is x metres long. Cut away 6 m and divide the remainder into three equal lengths. Give one length as an expression in x, for ~x>6~.","s8LinearMachine",[1,3,-2,15,1,0],"(x-6)/3",
  "Divide the whole remainder.","The available length is ~x-6~.","Each piece measures ~(x-6)/3=x/3-2~ metres.","expression");
ask("Choose the adjustment","Multiply by four, then add the same number each time. Input 5 must give 27. Which number is added?","s8LinearMachine",[4,1,0,5,1,0],7,
  "Compare the product with the target.","The product is ~4\\times5=20~.","Adding ~27-20=7~ completes the machine.");
ask("Choose the multiplier","Multiply by a constant, then subtract 8. Input ~-3~ gives 7. Find the multiplier.","s8LinearMachine",[1,1,-8,-3,1,0],-5,
  "Reverse the last box before dividing.","The product must be ~7+8=15~.","Dividing by the input gives ~15/(-3)=-5~.");
ask("Packing tiles","A machine seals six packs of tiles per minute at a steady rate, starting with none. Give the number sealed after 14 minutes and the time in minutes to seal 150 packs.","s8LinearMachine",[6,1,0,14,1,0],[84,25],
  "Use the rate in both directions.","The output is ~6\\times14=84~ packs.","Time is ~150/6=25~ minutes.","ordered");

section("Reverse the order",reader,9,[26,28,29,30,31],"Use y for a known output and x for its original input. Rearrange the forward equation to express x in terms of y.",
  ["Recover the input","From ~y=7x-5~, add five first and divide by seven second. The reverse rule is ~x=(y+5)/7~. Substitution gives ~7((y+5)/7)-5=y~."]);
ask("Two reverse steps","The rule is ~y=6x+11~. For output 53 give the value after undoing the addition, then the input.","s8LinearMachine",[6,1,11,53,1,1],[42,7],
  "Undo the last operation first.","~53-11=42~.","~42/6=7~.","ordered");
ask("Reverse a fraction","The rule is ~y=\\frac25x-3~. For output 9 give the intermediate value after undoing the subtraction, then the input.","s8LinearMachine",[2,5,-3,9,1,1],[12,30],
  "Divide by the fraction by multiplying by its reciprocal.","Adding three gives 12.","~12\\times5/2=30~.","ordered");
ask("Undo a positive rate","If ~y=5x+4~, enter the expression for x in terms of y.","s8LinearMachine",[5,1,4,24,1,1],"(y-4)/5",
  "Undo adding four.","~y-4=5x~.","Divide by five. The required expression is ~(y-4)/5~.","expression");
ask("Undo a negative rate","If ~y=18-3x~, enter the expression for x in terms of y.","s8LinearMachine",[-3,1,18,6,1,1],"(18-y)/3",
  "Move the term in x to the other side first.","~3x=18-y~.","Dividing by three gives ~(18-y)/3~.","expression");
ask("Undo a fractional rate","If ~y=\\frac34x+2~, enter the expression for x in terms of y.","s8LinearMachine",[3,4,2,8,1,1],"4(y-2)/3",
  "Subtract two before applying the reciprocal.","~y-2=3x/4~.","Multiplying by ~4/3~ gives ~4(y-2)/3~.","expression");
ask("Test the reverse rule","For ~y=\\frac12x+7~ give the inputs corresponding to 9 and 2, in that order.","s8LinearMachine",[1,2,7,9,1,1],[4,-10],
  "Take away seven and double.","For 9, ~2(9-7)=4~.","For 2, ~2(2-7)=-10~.","ordered");

section("Check by substitution",reader,7,[32,34,36],"Feed a recovered input back through the original machine. Check fractional outputs with exact values.",
  ["Keep the sign","For ~y=-2x+3~ and ~y=11~, ~x=(11-3)/(-2)=-4~. Verify ~-2(-4)+3=11~."]);
ask("Forward and back","Multiply by ~2/3~ and add one. Give the output at 12, then the input at output 5.","s8LinearMachine",[2,3,1,12,1,0],[9,6],
  "Use the reciprocal only to go backwards.","~12\\times2/3+1=9~.","~(5-1)\\times3/2=6~.","ordered");
ask("Two proper fractions","For ~y=4x-1~ find the inputs for outputs 0 and 2.","s8LinearMachine",[4,1,-1,0,1,1],["1/4","3/4"],
  "Add one to each output and divide by four.","~(0+1)/4=1/4~.","~(2+1)/4=3/4~.","ordered");
ask("A fractional output","For ~y=3x+2~ find the input giving ~7/2~, then the output when that input is doubled.","s8LinearMachine",[3,1,2,7,2,1],["1/2",5],
  "Subtract two from seven halves before dividing.","~x=(7/2-2)/3=1/2~.","Double the input to 1. Its output is ~3+2=5~.","ordered");
ask("Signs on both sides","For ~y=-\\frac32x+4~, give the inputs for ~y=10~ and ~y=-2~.","s8LinearMachine",[-3,2,4,10,1,1],[-4,4],
  "After subtracting four multiply by ~-2/3~.","~(10-4)(-2/3)=-4~.","~(-2-4)(-2/3)=4~.","ordered");
ask("The zero multiplier","A machine multiplies each real input by zero and adds 7. Can any input produce 8? Can two different inputs both produce 7? Give 1 for yes, 0 for no, in order.","s8LinearMachine",[0,1,7,7,1,1],[0,1],
  "Find the output for several different inputs.","Every input becomes zero and then seven, so 8 is impossible.","Both 2 and 3 give 7. The answers are 0 and 1. The forward rule is still a function.","ordered");

section("Find the linear model",reader,7,[37,39,40,41],"Divide the output change by the input change to find the rate. Use one pair to find the constant and another to check it.",
  ["A rising cost","A studio charges 31 credits for three sessions and 49 for six. Each extra session costs ~18/3=6~ credits. Three sessions cost 18 before the fee, so the fixed fee is 13. The model is ~y=6x+13~."]);
ask("Two observations","A linear function maps 2 to 13 and 6 to 33. Give the change per unit input and the value when the input is zero.","s8LinearMachine",[5,1,3,2,1,0],[5,3],
  "The input increased by four.","The output increased by twenty, giving a rate of five.","Subtract ~5\\times2~ from 13 to obtain the constant 3.","ordered");
ask("A falling line","A linear rule sends 3 to 10 and 8 to ~-5~. Give the signed rate and the output at zero.","s8LinearMachine",[-3,1,19,3,1,0],[-3,19],
  "Compute the changes using the same direction.","The rate is ~(-5-10)/(8-3)=-3~.","Input 3 reduces the output by nine from its starting value. The output at zero is 19.","ordered");
ask("Match three arrows","A linear function has arrows ~-1\\to5~, ~0\\to3~, ~1\\to1~. Write the output in terms of x.","s8Arrows",[5,0,1],"3-2x",
  "The middle arrow gives the value at zero.","The constant is three and each step reduces the output by two.","The model is ~3-2x~. It sends negative one to five.","expression");
ask("An hourly charge","A bicycle hire costs 14 credits for two hours or 26 credits for five hours. The cost is a fixed amount plus a constant price per hour. Give the total for x hours.","s8LinearMachine",[4,1,6,2,1,0],"4x+6",
  "The difference pays for three hours.","Each hour costs ~(26-14)/3=4~ credits.","Two hours cost eight before the fee. The extra six gives ~4x+6~.","expression");
ask("Test a proposed model","A learner proposes ~y=3x+4~ for the pairs ~(2,10)~, ~(5,19)~, ~(8,29)~. Give the predicted output at 8 and the amount by which the recorded output exceeds it.","s8LinearMachine",[3,1,4,8,1,0],[28,1],
  "Two successful checks do not explain the last pair.","At 8 the rule gives ~24+4=28~.","The recorded value 29 exceeds this by 1. The proposed model fails the last check.","ordered");

section("Compare two quotes",reader,5,[42,43,44],"Write a separate linear function for each price list. Test what happens below, at and above a tie.",
  ["Look at the difference","One service charges ~5x+10~ and another ~3x+26~. Their costs match when ~2x=16~, so the tie is at eight items. Above eight, the smaller rate saves money."]);
ask("Quote A","A badge maker asks for 8 credits to prepare a design and 7 per badge. Enter the cost of x badges as an expression in x.","s8Fees",[7,8,4,44,5],"7x+8",
  "The design fee applies once.","The badges cost ~7x~ credits.","The quote is ~7x+8~.","expression");
ask("The difference in costs","Quote A costs ~7x+8~ credits. Quote B costs 44 credits plus 4 per badge. Write A minus B in terms of x.","s8Fees",[7,8,4,44,8],"3x-36",
  "Subtract the complete second quote.","~7x+8-(4x+44)=7x-4x+8-44~.","The difference is ~3x-36~. A positive value means B is cheaper.","expression");
ask("Choose a supplier","For quotes ~A=7x+8~ and ~B=4x+44~, give the number of badges at which costs tie and the saving in credits from choosing B for 20 badges.","s8Fees",[7,8,4,44,12],[12,24],
  "Solve the tie before testing the larger order.","~7x+8=4x+44~ gives ~3x=36~, so the tie occurs at 12.","At 20 the totals are 148 and 124. Choosing B saves 24 credits.","ordered");

section("Exit · connect the representations",reader,5,[45,46,47],"Decide whether arrows define a function, recover an input and write a cost model.");
ask("Exit · one destination","A mapping sends each of 1, 2 and 3 to 7, with no other arrows. Is it a function on these three inputs?","s8Arrows",[6,0,0],"Yes, each input has one output",
  "Follow each starting point separately.","All three inputs have an assigned output and none has a second output.","A constant function is allowed. The answer is yes.",["Yes, each input has one output","No, all outputs must differ","No, the output must be an input"]);
ask("Exit · find the input","If ~y=\\frac56x-2~, which input gives an output of 13?","s8LinearMachine",[5,6,-2,13,1,1],18,
  "Add two and then use the reciprocal.","~x=(13+2)\\times6/5=18~.","Check ~18\\times5/6-2=15-2=13~.");
ask("Exit · a linear quote","A technician charges 29 credits for two hours or 53 for five hours. The price is a fixed fee plus an hourly amount. Enter the price for x hours.","s8LinearMachine",[8,1,13,2,1,0],"8x+13",
  "Divide the change in cost by the number of extra hours.","The hourly amount is ~24/3=8~ credits. The fee is ~29-16=13~.","The function is ~8x+13~. At five hours it gives 53.","expression");

export const simpleFunctions8Deck=assemble(lowerLessons[132],groups,cards,{model:"s8Arrows",seed:[2,0,0]},{
  hook:"Two different inputs both point to four. Does the machine still define a function? See what changes when one input points to two outputs instead.",
  objective:"Connect machines, arrows, tables, words and linear equations. Generate outputs, recover inputs with inverse operations and compare two cost models.",
  success:"I can identify a function, explain when it can be reversed and interpret a rate and fixed charge in a real decision.",
  codes:"8As.03 · 8As.04",
  homework:"Invent two equipment hire plans. Make them tie at six hours with different costs per hour. Give both equations and a table for 3, 6 and 9 hours. Describe which plan to choose. Show how to recover the hours from one total.",
  examples,notes:[
    ["Function","Each allowed input has exactly one output. Inputs may share an output."],
    ["Rate","In ~y=mx+c~, m is the signed change in y for one extra unit of x."],
    ["Constant","The output at zero is c. In a quote it can represent a fixed fee."],
    ["Reverse","For non-zero m, ~x=(y-c)/m~. A zero multiplier gives a constant output."],
    ["Compare","Find a tie by equating the two functions. Check permitted quantities on either side."]
  ]
});
