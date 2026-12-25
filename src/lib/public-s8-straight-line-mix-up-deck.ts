import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-straight-lines",linear="lower-0862-s8-linear-functions";

section("Project 4 · identify cards A to C",reader,10,[1,2,3],"Prepare a record with columns for the card, two points, gradient and y-intercept. Find each rule without seeing the intercept first. Agree on a method you can explain to another team.",
  ["Trial card","A card contains ~(-1,7)~ and ~(2,1)~. Moving three steps right gives a change of −6, so the gradient is −2. One step from the first point reaches ~(0,5)~. Record −2 and 5."]);
const card="s8LineCard",sort="s8LineSort",lines="s8LineFamily";
function identify(n:number,label:string,y:number,x:number,z:number,m:number,c:number,check:string){
  ask("Card "+label+" · recover the pair","The line on "+label+" goes through ~(-1,"+y+")~ and ~("+x+","+z+")~. Record its gradient and then its y-intercept.",card,[n,x,0],[m,c],
    "Count the steps horizontally from −1 to the other input. Use the same order to calculate the vertical change.",
    "The horizontal change is "+(x+1)+" and the vertical change is "+(z-y)+". The gradient is ~"+(z-y)+"/"+(x+1)+"="+m+"~.",check,"ordered");
}
identify(1,"A",-2,1,4,3,1,"From the first point move right one and up three. The crossing is at height ~-2+3=1~.");
identify(2,"B",7,2,1,-2,5,"At input zero, subtract two from the first height 7 to get 5. The second height checks since ~5-4=1~.");
identify(3,"C",-4,3,-4,0,-4,"The graph stays at −4. A zero gradient does not require a zero intercept.");

section("Find an efficient method for D to I",reader,14,[4,5,6,7,8,9],"Divide the work in pairs. For one card calculate the gradient. Ask your partner to find the intercept and check both points. Swap roles every time.",
  ["Shortcut at input −1","One step from x equal to −1 reaches zero. If the height at −1 is 8 and the gradient is −3, the intercept is ~8+(-3)=5~."]);
identify(4,"D",-7,3,5,3,-4,"The first height rises by three to −4 at input zero. At input three it rises nine more to 5.");
identify(5,"E",3,1,-1,-2,1,"Across one step the height falls from 3 to 1. The intercept is also the mean of 3 and −1.");
identify(6,"F",5,2,5,0,5,"The height is fixed at 5. Compare the constant with the one on card C.");
identify(7,"G",-2,3,-10,-2,-4,"One step from the left reading gives ~-2-2=-4~. The line falls through the negative intercept.");
identify(8,"H",1,1,1,0,1,"The line is horizontal at height 1. The intercept is 1.");
identify(9,"I",2,2,11,3,5,"One step to the right raises 2 to 5. Two further steps add six, checking the height 11.");

section("Sort the nine cards",reader,13,[10,11,12,13,14],"Draw a three-by-three table with gradients −2, 0 and 3 down the side and y-intercepts −4, 1 and 5 across the top. Place each letter once. Use the model to test a proposed cell before recording it on paper.",
  ["Sort by both properties","A line with gradient zero and y-intercept −4 belongs in the middle row and left column. It shares a row with two other horizontal lines."]);
const keys="The expressions for y are A ~3x+1~, B ~5-2x~, C ~-4~, D ~3x-4~, E ~1-2x~, F ~5~, G ~-2x-4~, H ~1~, I ~3x+5~. ";
ask("Three parallel cards",keys+"Select all cards in the row of gradient 3.",sort,[1,8,0],"A|D|I",
  "Compare the coefficients of x.","A, D and I all rise three units for one step to the right.","Their constants are 1, −4 and 5, so the three lines are distinct.",["A","B","C","D","E","F","G","H","I"]);
ask("Three lines through one point",keys+"Select all cards in the column of y-intercept 5.",sort,[2,3,0],"B|F|I",
  "Set x to zero in each expression.","The outputs for B, F and I are all 5 at zero.","These three graphs pass through ~(0,5)~ with different gradients.",["A","B","C","D","E","F","G","H","I"]);
ask("Complete the first row",keys+"Which cards give gradient −2, in increasing order of y-intercept?",sort,[7,1,0],"G, E, B",
  "Select the falling lines first.","G starts at −4, E at 1 and B at 5.","Arrange these as G, E, B.",["B, E, G","G, E, B","G, H, B"]);
ask("A hidden centre",keys+"Which letter sits at the intersection of the zero-gradient row and the intercept-1 column?",sort,[8,5,0],"H",
  "Both properties must hold.","A zero gradient removes the x term. The required constant is one.","H represents ~y=1~.",["A","C","E","F","H"]);
ask("Explain the complete layout",keys+"Use rows −2, 0, 3 and columns −4, 1, 5. Read the rows from left to right. Which layout is correct?",sort,[4,7,0],"G E B / C H F / D A I",
  "Write the three falling graphs first, then the horizontal ones, then the rising ones.","The rows are G E B, C H F and D A I.","Each column shares its starting value. Each gradient and intercept pair occurs once.",["G E B / C H F / D A I","D A I / C H F / G E B","G E I / C H F / D A B"]);

section("Test predictions from the layout",linear,15,[15,16,17,19,20],"Investigate points away from the vertical axis. Check every claim by a second method. Challenge a partner to find a pair of cards that meet outside the visible graph.",
  ["A crossing outside the column","Two cards give ~y=2x+1~ and ~y=7-x~. They lie in different rows and columns. Solving ~2x+1=7-x~ gives the shared point ~(2,5)~."]);
ask("Across one row","Cards D and I give ~y=3x-4~ and ~y=3x+5~. Give the absolute vertical gaps at ~x=-3~ and ~x=6~.",lines,[3,-4,3,5,-3],[9,9],
  "Subtract at each input or cancel the shared term.","At −3 the heights are −13 and −4. At six they are 14 and 23.","Both differences have size nine. Distinct lines in one row cannot cross.","ordered");
ask("A shared column","Cards E and A give ~y=1-2x~ and ~y=3x+1~. Where do their graphs intersect? Give the coordinate pair.",lines,[-2,1,3,1,1],[0,1],
  "They share a starting height.","Set ~1-2x=3x+1~ to obtain ~5x=0~.","The only common point is ~(0,1)~.","ordered");
ask("A crossing between columns","Cards B and D give ~y=5-2x~ and ~y=3x-4~. Give the x and y coordinates where they meet.",lines,[-2,5,3,-4,2],[1.8,1.4],
  "First locate the crossing between two neighbouring inputs. Then use algebra.","~5-2x=3x-4~ gives ~5x=9~, so ~x=1.8~.","Both expressions give ~1.4~. The shared point is ~(1.8,1.4)~.","ordered");
ask("Missing label","A graph with gradient −2 passes through ~(4,-7)~. The possible rules are B ~5-2x~, E ~1-2x~ and G ~-2x-4~. Which card lost its label?",sort,[5,2,0],"E",
  "Recover the starting height before naming the card.","~c=-7-(-2)(4)=1~.","The matching rule is E.",["B","E","G"]);
ask("A counting claim","The nine distinct cards have three gradients, with three cards for each gradient. How many unordered pairs of distinct parallel cards can you form?",sort,[3,4,1],9,
  "In one row list the pairs first–second, first–third and second–third.","Three cards make three different pairs.","The three rows give ~3(3)=9~ parallel pairs.");
ask("Design a fourth row","Keep the intercepts −4, 1 and 5. Add a row of gradient 4. Give its three outputs at ~x=2~ in the stated column order.",lines,[4,-4,4,5,2],[4,9,13],
  "The new row adds the same variable part to each constant.","The variable part at two is ~4(2)=8~.","The heights are ~8-4=4~, ~8+1=9~ and ~8+5=13~.","ordered");
ask("Present the evidence","One pupil says that any two cards from different rows must meet on the y-axis. Which pair disproves the statement?",lines,[3,1,-2,5,1],"A · y = 3x + 1 and B · y = 5 − 2x",
  "Choose different gradients and different intercepts.","A and B have gradients 3 and −2, so they are from different rows. Their starting heights are 1 and 5.","Their intersection is away from the axis at ~x=4/5~. The other pairs share a y-intercept.",["A · y = 3x + 1 and B · y = 5 − 2x","E · y = 1 − 2x and H · y = 1","D · y = 3x − 4 and G · y = −2x − 4"]);

section("Exit · unseen cards",reader,8,[22,23,24],"Identify two new properties, build a partner line and defend a prediction.");
ask("Exit · a new card","A line goes through ~(-2,11)~ and ~(2,-1)~. Give its gradient and y-intercept.","s8TwoPoints",[-2,11,2,-1,0],[-3,5],
  "Measure the rise over four horizontal units.","~(-1-11)/4=-3~.","At zero the height is halfway between 11 and −1, giving 5.","ordered");
ask("Exit · build a partner","Give the expression for y on the line parallel to ~y=-3x+5~ that goes through ~(3,-5)~.",lines,[-3,5,-3,4,3],"-3x+4",
  "Use the correct gradient before solving for the constant.","~ -5=-3(3)+c~ gives ~c=4~.","The expression is ~-3x+4~.","expression");
ask("Exit · shared starting value","Two distinct lines share a y-intercept of −6. Their gradients are 2 and −1. Give the two heights at ~x=-4~ in the stated order.",lines,[2,-6,-1,-6,-4],[-14,-2],
  "Add the common constant to each product.","~2(-4)-6=-14~.","~(-1)(-4)-6=-2~. The line with the negative gradient is higher on this side.","ordered");

export const lineProject8Deck=assemble(lowerLessons[142],groups,cards,{model:card,seed:[1,1,0]},{
  hook:"Nine mystery graphs have lost their equations. Can your team reconstruct every rule and place each graph in one unique cell?",
  objective:"Recover linear rules from coordinate pairs, sort them by gradient and intercept and use the arrangement to predict intersections.",
  success:"I can explain how two properties identify a card, justify the whole layout and use a counterexample to challenge a claim.",
  codes:"8As.05 · 8As.06 · TWM.05",
  homework:"Create six graph cards using two new integer gradients and three new intercepts. Show only two points per card. Exchange the cards, sort a partner’s set and justify each row and column. Supply a check sheet with all six equations and one crossing.",
  examples,notes:[
    ["Record","Write card, coordinates, gradient, intercept and equation on each row of your record."],
    ["Recover","Use vertical change divided by horizontal change. Find the constant using either point."],
    ["Rows","Distinct lines with one gradient and different starting values are parallel."],
    ["Columns","Different gradients with one intercept produce a shared point on the vertical axis."],
    ["Test","A pair from different rows and columns meets away from the vertical axis. Equate the outputs to locate the crossing."]
  ]
});
