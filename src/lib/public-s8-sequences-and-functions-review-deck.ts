import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sequences",functions="lower-0862-s8-linear-functions";

section("Predict and reverse",reader,9,[1,2,3,4],"Identify whether the rule gives a step or a position value. Test each operation on the previous result before working backwards.",
  ["Use the latest term","Starting with 5, the instruction multiply by three then subtract two gives 13 and 37. To recover 13 from 37 add two and then divide by three."]);
ask("A five-term window","A constant-step list begins ~-8,-3,2~. Give its next two terms.","s8StepStrip",[-8,5,1,5,0,0],[7,12],
  "Subtract the first value from the second.","The change is ~-3-(-8)=5~.","Adding 5 twice to 2 gives 7 and 12.","ordered");
ask("Missing fractions","A constant-step list begins at ~3/4~ and ends at ~-1/4~ in five terms. Give its second and fourth terms.","s8StepStrip",[3,-1,4,5,1,0],["1/2",0],
  "Count the four gaps.","The signed change per step is ~(-1/4-3/4)/4=-1/4~.","The terms are ~3/4,1/2,1/4,0,-1/4~. Enter one half and zero.","ordered");
ask("A hidden decimal","The values 2.8 and 1.2 are the ends of a five-term constant-step list. Give the signed change and the middle value.","s8StepStrip",[28,-4,10,5,1,1],[-0.4,2],
  "The middle is two changes from the start.","~(1.2-2.8)/4=-0.4~.","Two decreases of 0.4 give 2.0.","ordered");
ask("Go back two steps","Starting from an unknown value, double and subtract 4 each time. The third term is 24. Give the first two terms in order.","s8FeedBack",[9,2,1,-4,1],[9,14],
  "Reverse by adding four then halving.","The second term is ~(24+4)/2=14~.","The first is ~(14+4)/2=9~. Enter 9 and 14.","ordered");

section("Build a row of lights",reader,10,[5,6,7,8],"A stage has two horizontal rows of n lights and a separate cluster of three. Sketch stages 1 and 4. Show the part that never changes.",
  ["Two ways to count","For two rows of four lights plus three fixed ones, count ~4+4+3=11~ or ~2\\times4+3=11~. Replace the row length with n to count any stage."]);
ask("The earliest stages","Two rows of n lights have three extra lights beside them. Give the totals for stages 1 and 2.","s8PatternRows",[2,3,1,0,0],[5,7],
  "Include both rows at the first stage.","Stage 1 has ~2+3=5~ lights.","Stage 2 has ~4+3=7~ lights.","ordered");
ask("Grow the sign","For two rows of n and three extra lights, give the increase per stage and the total at stage 14.","s8PatternRows",[2,3,5,0,1],[2,31],
  "Add one light to each row.","Two lights are added at each step.","At 14 the count is ~2\\times14+3=31~.","ordered");
ask("A distant picture","Which stage has 93 lights if there are two rows of n and three fixed lights?","s8PatternRows",[2,3,7,0,1],45,
  "Recover the number of lights in each row.","Remove the three fixed lights to get 90.","Sharing equally between two rows gives 45 per row, so the position is 45.");
ask("A redesign","Increase the fixed count from three to six. Keep two rows of n. Give the new totals at positions 8 and 20.","s8PatternRows",[2,6,8,0,1],[22,46],
  "Change the constant part only.","At position 8 use ~16+6=22~.","At position 20 use ~40+6=46~.","ordered");

section("Use a position directly",reader,10,[9,10,11,12],"Check an expression at two positions. For a linear sequence find the signed change and recover the adjustment.",
  ["First plus steps","A list starting at 17 and decreasing by 4 has rule ~17-4(n-1)=21-4n~. The term at n = 6 is ~-3~."]);
ask("Substitute and simplify","Use the term rule ~(5n+3)/4~. Give the values at positions 3 and 9.","s8NthTable",[5,3,4,3,0],["9/2",12],
  "Divide the entire sum by four.","~(15+3)/4=18/4=9/2~.","~(45+3)/4=48/4=12~.","ordered");
ask("Membership and order","The rule is ~20-3n~. Give the position of ~-7~ and the term immediately after it.","s8TermMatch",[-3,20,1,-7,5,0],[9,-10],
  "Find the position first, then take one further step.","~20-3n=-7~ gives ~3n=27~, so ~n=9~.","At 10 the value is ~20-30=-10~.","ordered");
ask("Write the signed rule","Give the nth term of the constant-step list ~11,6,1,-4,\\ldots~.","s8NthTable",[-5,16,1,1,1],"16-5n",
  "What happens each time n increases by one?","The change is negative five. Start from eleven and subtract five for each of the ~n-1~ steps.","~11-5(n-1)=16-5n~.","expression");
ask("An exact rule","The terms ~\\frac14,1,\\frac74,\\frac52,\\ldots~ have a constant difference. Give their nth term.","s8NthTable",[3,-2,4,1,1],"(3n-2)/4",
  "Write every value in quarters.","Numerators 1, 4, 7, 10 follow ~3n-2~.","Divide the numerator by four for the rule ~(3n-2)/4~.","expression");

section("Connect inputs and outputs",functions,10,[13,14,15,16],"Apply a machine forwards, undo it, and express a verbal relationship with the correct variable.",
  ["Reverse with a fraction","For ~y=\\frac23x+5~, subtract five and multiply the result by ~3/2~. When ~y=13~, the recovered input is 12."]);
ask("Two inputs","A function multiplies by ~3/5~ and then adds 4. Give the outputs for 10 and ~-5~.","s8LinearMachine",[3,5,4,10,1,0],[10,1],
  "Multiply each input by the fraction first.","~10\\times3/5+4=6+4=10~.","~-5\\times3/5+4=-3+4=1~.","ordered");
ask("Two reverse runs","The rule is ~y=12-4x~. Which inputs give 20 and 2 respectively?","s8LinearMachine",[-4,1,12,20,1,1],[-2,"5/2"],
  "Subtract the output from twelve and divide by four.","~(12-20)/4=-2~.","~(12-2)/4=10/4=5/2~.","ordered");
ask("Machine in words","A machine adds nine to x, then doubles the result. Enter y in terms of x.","s7CardMachine",[4,2,9,1,0],"2(x+9)",
  "The added nine is also doubled.","First form ~x+9~.","Then ~y=2(x+9)=2x+18~.","expression");
ask("Inverse in words","An output y is obtained by multiplying x by five then subtracting 8. Give the expression for x in terms of y.","s8LinearMachine",[5,1,-8,27,1,1],"(y+8)/5",
  "The last instruction is undone first.","Adding eight to y produces ~5x~.","Dividing by five gives ~x=(y+8)/5~.","expression");

section("Compare quotes for printed signs",functions,15,[17,18,19,21,22],"A school orders printed signs. Quote A is 10 credits for setup and 6 per sign. Quote B is 34 for setup and 3 per sign. Explain a recommendation for different order sizes.",
  ["A price table is also a sequence","For A the cost of n signs is ~6n+10~. For one, two and three signs the costs are 16, 22 and 28. The fee is paid once. A request for a fractional sign makes no sense in this model."]);
ask("Two totals","For eight signs calculate A at 6 each plus 10, and B at 3 each plus 34. Give the totals in that order.","s8Fees",[6,10,3,34,8],[58,58],
  "Add each fee only once.","A costs ~6\\times8+10=58~.","B costs ~3\\times8+34=58~. This is a tie.","ordered");
ask("A minimum order","The two quotes are ~A=6n+10~ and ~B=3n+34~. Find the smallest positive whole number of signs for which B is strictly cheaper.","s8Fees",[6,10,3,34,7],9,
  "The equality point itself gives no saving.","~3n+34<6n+10~ gives ~24<3n~.","B costs less for ~n>8~. Nine signs are the first whole order that works.");
ask("A hard limit","You have 80 credits. Give the maximum number of signs you can order with quote A at 6 each plus 10 and quote B at 3 each plus 34.","s8Fees",[6,10,3,34,11],[11,15],
  "After paying the fixed fee, divide the balance by the rate and keep whole items.","A allows ~70/6=11\\frac23~ signs by arithmetic, so 11 complete signs.","B allows ~46/3=15\\frac13~ signs, so 15 complete signs. Both next sizes cost more than 80.","ordered");
ask("Repeated totals","A quote assigns the same total of 40 credits to each of the permitted orders of one, two or three signs. Does it define a function from quantities to totals?","s8LinearMachine",[0,1,40,2,1,0],"Yes, every quantity gives one total",
  "A function need not have a unique reverse rule.","Each permitted quantity points to 40 and nowhere else.","The forward rule is a function. A total of 40 alone cannot identify the order size.",["No, the prices must differ","Yes, every quantity gives one total","No, the order must be larger"]);
ask("Match one order or every order?","Two new quotes are ~4n+6~ and ~6n+4~. Give the first shared cost and the next cost occurring in both lists, allowing different order sizes.","s8SharedRun",[4,6,1,1],[10,22],
  "Both start at 10. A shared increase must be a multiple of four and six.","The first shared total is ~4+6=10~.","The smallest shared increase is 12. A total of 22 buys four signs on the first plan or three on the second.","ordered");
ask("Spot a false conclusion","Both ~4n+6~ and ~6n+4~ give the total 22. A learner says both orders must have had the same size. What is the error?","s8CompareRules",[4,6,6,4,1,1],"The same total can occur at different positions",
  "Look for 22 in both rows.","The value 22 occurs at n = 4 in the first row and n = 3 in the second.","A shared value need not lie in one column.",["One price list cannot be linear","The same total can occur at different positions","A cost cannot be a sequence term"]);

section("Exit · a fresh rule",reader,6,[23,24,25],"Move from two values to an expression, check a position and reverse a fractional operation.");
ask("Exit · two positions","A linear sequence has term 3 equal to 18 and term 7 equal to 38. Give its nth term.","s8NthTable",[5,3,1,3,1],"5n+3",
  "Use all four gaps.","The step is ~(38-18)/4=5~.","At position 3 the constant is ~18-15=3~. The rule is ~5n+3~.","expression");
ask("Exit · a valid position","Does 92 occur in ~5n+3~?","s8TermMatch",[5,3,1,92,17,0],"No, the candidate is between positions",
  "Subtract three then divide by five.","The equation gives ~89/5=17.8~.","This is between positions 17 and 18, so 92 is absent.",["Yes, at position 18","Yes, at position 17","No, the candidate is between positions"]);
ask("Exit · recover a quantity","A machine takes three quarters of its input and then subtracts 2. What input gives 19?","s8LinearMachine",[3,4,-2,19,1,1],28,
  "Restore the two units first.","~19+2=21~ is three quarters of the input.","~21\\times4/3=28~. Check ~21-2=19~.");

export const sequenceReview8Deck=assemble(lowerLessons[133],groups,cards,{model:"s8Fees",seed:[6,10,3,34,6]},{
  hook:"A cost table grows like a sequence. Can two different orders have the same total? Can the same order have two different totals under one function?",
  objective:"Link term-to-term and nth term rules to linear functions. Reverse calculations and use the allowed inputs to make a price decision.",
  success:"I can explain the step, find a hidden term, invert a non-zero rate and distinguish a shared total from a tie at the same quantity.",
  codes:"8As.01 · 8As.02 · 8As.03 · 8As.04",
  homework:"Design two price lists with a tie at ten items. Supply a table for orders from eight to twelve, equations and a recommendation. Find a total that buys different quantities under the two plans or explain why it cannot happen.",
  examples,notes:[
    ["Steps","Use the last term as the next input. For a constant step divide total change by the number of gaps."],
    ["Pictures","Find the repeated group and the fixed part. A first picture already includes one group."],
    ["Position","Position n is a positive whole number. Verify a candidate by substitution."],
    ["Function","Each allowed input has exactly one output. For a non-zero multiplier reverse the steps in reverse order."],
    ["Decisions","Interpret the rate and the setup fee. Check the whole quantities on either side of a boundary."]
  ]
});
