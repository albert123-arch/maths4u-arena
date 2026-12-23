import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-equations-inequalities";

section("A range of possible values",reader,7,[1,2,4,6,8],"An equation such as ~x=4~ fixes a value. An inequality such as ~x<4~ allows every number on one side of the boundary. Unless a question asks for integers, fractions and decimals can work too.",
  ["A low tide reading","An alarm rings when the depth x is below 2 metres. ~x<2~ includes 1.99 and 0.8. At exactly 2 metres the alarm is silent."]);
ask("Lift the barrier","A gate opens only for a reading above 6. Which rule describes the readings x that open it?","s7OpenRay",[6,1,6,1],"x > 6",
  "Which side of 6 holds numbers such as 6.1?","Above 6 means greater than 6. These readings lie to the right.","~x>6~ excludes the reading 6 itself.",["x < 6","x = 6","x > 6"]);
ask("A cold warning","A warning starts when the temperature x is below −2°C. Choose every reading in °C that triggers it.","s7OpenRay",[-2,0,-2.5,1],"−4|−2.5",
  "Compare each number with −2.","~x<-2~ includes numbers to the left of −2. The boundary itself is excluded.","Both −4 and −2.5 are cold enough. −1 is warmer than −2.",["−4","−2.5","−2","−1"]);
ask("Listen for strictly","In ~x>9~, can x be 9? Pick the best reason.","s7OpenRay",[9,1,9,1],"No, 9 is equal to the boundary",
  "Test the statement after replacing x with 9.","~9>9~ is false because the numbers are equal.","A hollow circle at 9 signals that 9 itself fails.",["Yes, the line starts there","No, 9 is equal to the boundary","No, x must be at least 10"]);
ask("One or many","Consider ~x=3~ and ~x>3~. Test 3, 3.5 and 5. Enter how many of these satisfy the equation, then how many satisfy the inequality.","s7PointOrRay",[3,1,3],[1,2],
  "Test all three numbers in each statement.","Only 3 equals 3. The values 3.5 and 5 are strictly greater.","The counts are 1 then 2. The inequality also allows numbers outside this short list.","ordered");
ask("On the other side","For ~x<-1~, how many numbers from −6, −1.5, −1, 0 and 1 work?","s7OpenRay",[-1,0,0,1],2,
  "Read from left to right up to the open end.","−6 and −1.5 are both less than −1.","Stop before −1. The count is 2.");
ask("Between neighbouring marks","Which number is both greater than 4 and less than 5?","s7OpenRay",[4,1,4.5,1],"4.25",
  "There are more numbers on the line than just the marked integers.","The boundary 4 is too low and 5 is too high.","4.25 is a quarter of a unit to the right of 4 and is still below 5.",["4","4.25","5","5.25"]);
ask("Positive candidates","List in increasing order all the numbers from 0, −3, 2, 7, −1 that satisfy ~x>0~.","s7OpenRay",[0,1,0,1],[2,7],
  "Positive numbers are to the right of zero.","Zero is excluded. Both −3 and −1 are to the left.","The list starts at 2 and ends at 7.","ordered");
ask("Integers or all numbers?","How many integers in the list −2, −1.5, −1, 0, 0.5, 2 are less than 0.5?","s7OpenRay",[.5,0,0,1],3,
  "Select integers before testing the boundary.","The integers are −2, −1, 0 and 2. Ignore the two non-integers.","The first three are below 0.5. Zero is an integer.");

section("Draw the arrow",reader,6,[9,10,12],"Mark an open circle at the excluded value. Draw a ray towards smaller values for less than and towards larger values for greater than. Extend the arrow beyond the ticks to show it continues.",
  ["Reverse the reading","~7>x~ says 7 is greater than x. In other words ~x<7~. Mark 7 with a hollow circle and draw to the left."]);
function draw(title:string,rule:string,b:number,right:number,reason:string){
  const dir=right?"right":"left",other=right?"left":"right";
  ask(title,"Sketch ~"+rule+"~. Which drawing instruction is correct?","s7OpenRay",[b,right,b,1],"Open at "+b+", arrow "+dir,
    "Put x first when reading the rule.",reason,"Use an open circle at "+b+" and an arrow to the "+dir+". The boundary fails the strict test.",
    ["Open at "+b+", arrow "+other,"Solid at "+b+", arrow "+dir,"Open at "+b+", arrow "+dir]);
}
draw("Less than a positive number","x<8",8,0,"Values including 7 and 7.9 lie to the left of 8.");
draw("Right of a negative number","x>-5",-5,1,"−4 is larger than −5. It sits to the right.");
draw("Variable on the right","-3>x",-3,0,"−3 is greater than x, so x is smaller than −3.");
draw("Reverse a comparison","1.5<x",1.5,1,"The value x is larger than 1.5. A value of 2 works.");

function read(title:string,b:number,right:number,scale:number){
  const dir=right?"right":"left",tip=b+(right?1:-1)*4*scale;
  const rule="x "+(right?">":"<")+" "+b;
  ask(title,"A ray starts at a hollow circle at "+b+" and points "+dir+" past the tick at "+tip+". Write the inequality, then select it.",
    "s7OpenRay",[b,right,b+(right?1:-1)*scale,scale],rule,
    "Read the circle before the arrowhead.","The open end is "+b+". The tick at "+tip+" is just a number on the ray.",
    "The ray points towards "+(right?"larger":"smaller")+" numbers. The rule is ~"+rule+"~.",
    ["x < "+b,"x > "+b,"x = "+b,"x "+(right?">":"<")+" "+tip]);
}
section("Read from the circle",reader,6,[13,15,16],"The tick nearest the arrowhead is just one value on the ray. Zoom out or change the tick spacing. The boundary and direction alone determine the rule.",
  ["A longer drawing","Draw the ray for ~x>2~ past 6, then extend it past 10. It represents the same numbers both times because the open end is still at 2."]);
read("Follow a long arrow",2,1,2);
read("Below zero",-4,0,1);
read("Passing through zero",-3,1,2);
read("A fractional boundary",2.5,0,1);

section("Check descriptions",reader,5,[17,19,20],"Two statements can describe the same set. Test the endpoint and one value on each side. A disagreement rules out a proposed match.",
  ["Different appearance","~x>-1~ and ~-1<x~ both include zero. They use the same open end and select every number to its right, so they match."]);
ask("Equal meanings","Which two rules describe exactly the same values as ~x<5~?","s7OpenRay",[5,0,4.5,1],"5 > x|x is below 5",
  "Read each statement aloud.","If x is below 5 then 5 is greater than x.","Both phrases describe the ray to the left of 5, excluding 5.",["5 < x","5 > x","x is below 5","x equals 5"]);
ask("Check the arrow direction","A classmate draws a ray for ~x>-6~ towards −9. Which test value shows that the ray points the wrong way?","s7OpenRay",[-6,1,-6,1],"−5",
  "Find a number that the correct ray must include.","−5 is greater than −6, yet a ray towards −9 misses −5.","−6 is excluded in either direction. It cannot distinguish the two rays.",["−6","−5","Neither value"]);
ask("The last printed number","A ray has its open end at 3 and points left past −5. A learner chooses ~x<-5~. Which value belongs to the drawn ray but fails that rule?","s7OpenRay",[3,0,-5,2],"0",
  "Look between −5 and 3.","0 lies left of 3 and so belongs to the ray. It is greater than −5.","−7 fits both rules and 3 fits neither. The circle fixes the boundary.",["−7","0","3"]);
ask("Move the scale","The tick spacing changes from 1 to 2. A ray still has an open circle at −1 and points right. What changes?","s7OpenRay",[-1,1,1,2],"Only the labelled ticks",
  "Watch the circle and direction.","The open end stays at −1. The ray still selects the larger numbers.","The labels change, but ~x>-1~ describes both scales.",["Only the labelled ticks","The open end","The permitted values"]);

section("Match open intervals",reader,5,[21,22,25],"Relate the endpoint to a familiar test value. Decide whether zero should be on the ray, then use your sketch to check your answer.",
  ["Testing zero","For an open end at −2 and a ray going left, zero is outside. Zero would be inside the ray going right."]);
read("Zero as the open end",0,0,2);
read("To the right of a half",-1.5,1,1);
read("Down from a high mark",10,0,2);
read("A short view",6,1,1);
ask("Zero belongs","Which two rules allow zero?","s7OpenRay",[-.5,1,0,1],"x > −0.5|x < 2",
  "Replace each x with 0.","Zero is greater than −0.5 and less than 2.","Zero is above −1, so it fails the second rule. It is not greater than itself either.",["x > −0.5","x < −1","x > 0","x < 2"]);

section("Step beyond an integer",reader,6,[26,27,29,32],"For an integer boundary, take one whole step in the indicated direction. The least integer above it is one more. The greatest integer below it is one less.",
  ["Near a negative end","For ~x<-7~, the greatest allowed integer is −8. Moving left from −7 decreases the value."]);
function first(title:string,b:number,right:number,n:number,explain:string){
  const rule="x"+(right?">":"<")+b;
  ask(title,"Find the "+(right?"smallest":"greatest")+" integer satisfying ~"+rule+"~.","s7NextInteger",[b,right,0],n,
    "Locate the boundary between or on two integer ticks.",explain,
    "Check ~"+n+(right?">":"<")+b+"~. One step back to "+(right?n-1:n+1)+" fails the strict condition.");
}
first("Just above a boundary",7,1,8,"Start at 7, exclude it and step right once.");
ask("Can we round down?","A pupil calls 4 the smallest number greater than 3. Which reply is correct?","s7OpenRay",[3,1,3.5,1],"4 is the first integer, but 3.5 also works",
  "Does the word number force an integer?","3.5 is greater than 3 but less than 4.","Any value above 3 has another number between it and 3. Only the integer question has a first value.",["4 is the smallest possible number","4 is the first integer, but 3.5 also works","3 is the first allowed integer"]);
first("One step left",12,0,11,"The open end excludes 12, so the nearest smaller integer is 11.");
first("Step towards zero",-8,1,-7,"On the right of −8 the first integer is −7.");
first("Step away from zero",-4,0,-5,"To be less than −4 move to its left, reaching −5.");
first("Just under zero",0,0,-1,"Start at zero and take one whole step left to −1.");
first("Zero qualifies",-1,1,0,"Zero lies to the right of −1 and is an integer.");

section("Step beyond a decimal",reader,6,[33,35,36,39],"A non-integer boundary already lies between integer ticks. Use the tick on the required side. Rounding to the nearest integer may land on the wrong side.",
  ["A narrow gap","For ~x>4.1~, the nearest integer 4 is too low. The first integer on the right is 5."]);
first("Above a decimal",2.5,1,3,"The boundary lies between 2 and 3. Pick the right tick.");
first("Below a decimal",8.5,0,8,"8 is left of 8.5, while 9 is right of it.");
first("A negative half",-2.5,1,-2,"−2.5 is between −3 and −2. The right tick is −2.");
first("Left of a negative half",-7.5,0,-8,"−7 is greater than −7.5. Choose −8 on the left.");
first("Below a positive half",.5,0,0,"The left tick is zero, which is smaller than 0.5.");
first("Above a negative half",-.5,1,0,"The integers on either side are −1 and 0. The larger is 0.");
first("Negative ten and a half",-10.5,0,-11,"Moving left from −10.5 first reaches −11.");

section("Lists start at the open end",reader,7,[40,42,44,46],"When asked for the nearest three integers, start at the open circle and follow the ray. Say whether your list increases or decreases. A ray does not stop after three numbers.",
  ["List from left to right?","For ~x<1~ the nearest three integers in order of distance from 1 are 0, −1 and −2. In increasing order they would be −2, −1 and 0. Read the instruction carefully."]);
ask("First or last?","For ~x>-3~, which statement about integer solutions is correct?","s7NextInteger",[-3,1,0],"There is a least integer but no greatest",
  "Think about continuing the ray to the right.","−2 is the least allowed integer. For every integer that works, one more also works.","There is no greatest integer on this ray.",["There is a greatest integer but no least","There is a least integer but no greatest","There are exactly three"]);
ask("An endless list","A pupil lists 1, 0 and −1 for ~x<2~. What does this list show?","s7NextInteger",[2,0,0],"The three nearest integers only",
  "Can you give another integer on the ray?","1, 0 and −1 are successively farther below 2.","−2 works too, so this is only the start of the list.",["Every permitted number","The three nearest integers only","The three least integers"]);
function walk(title:string,b:number,r:number,list:number[]){
  ask(title,"Starting at the open end of ~x"+(r?">":"<")+b+"~, give the nearest three integers that work, closest first.",
    "s7NextInteger",[b,r,0],list,"Follow the arrow. Stop at each integer tick.",
    "Starting at "+b+", the first integer strictly to the "+(r?"right":"left")+" is "+list[0]+".",
    (r?"Add":"Subtract")+" 1 each time. The next two integers are "+list[1]+" and "+list[2]+".","ordered");
}
walk("Approach then pass zero",-2,1,[-1,0,1]);
walk("Start with a negative",-1,0,[-2,-3,-4]);
walk("Zero is nearest",.5,0,[0,-1,-2]);
walk("Pass a half-unit mark",-5.5,1,[-5,-4,-3]);
walk("Move left from a positive end",7,0,[6,5,4]);
walk("Three positive steps",4.5,1,[5,6,7]);

section("Match rules, lists and points",reader,7,[48,49,51],"If you know the end is an integer and the ray is strict, the first integer in the list tells you where the circle belongs. Distinguish that open circle from the solid point used for equality.",
  ["Just one point","~x=-2~ is a solid dot at −2. ~x<-2~ has a hollow circle there and a ray to the left. No value satisfies both rules."]);
ask("Reconstruct an open end","The nearest integers on a strict ray are −7, −6, −5 in that order. Its boundary is an integer. Choose the rule.","s7NextInteger",[-8,1,0],"x > −8",
  "Decide the direction from the list. Move one step back to locate the boundary.","The values increase. The first integer is −7 and the excluded integer before it is −8.","Draw an open circle at −8 and point right.",["x < −6","x > −7","x > −8"]);
ask("Same first integer","Which two rules have 3 as their greatest integer solution?","s7NextInteger",[3.5,0,0],"x < 4|x < 3.5",
  "Check that 3 works and 4 does not.","For ~x<4~ and ~x<3.5~, 3 works while 4 fails.","~x<3~ excludes 3. A ray to the right has no greatest integer.",["x < 4","x < 3","x < 3.5","x > 2"]);
ask("A single pinpoint","One graph marks only a solid point at −4. Which statement is represented?","s7PointOrRay",[-4,0,-4],"x = −4",
  "There is no arrow and exactly one permitted value.","Only −4 is allowed. That is equality.","Both strict inequalities exclude −4 and allow many numbers.",["x < −4","x = −4","x > −4"]);
ask("Keep or release the endpoint","Change ~x=6~ to the rule allowing every number smaller than 6. Which new rule and drawing agree?","s7PointOrRay",[6,0,6],"x < 6, hollow at 6, left",
  "Test 5 and 6.","The old rule includes 6 only. The new rule includes 5 but excludes 6.","Draw a hollow circle at 6 and a ray to the left for ~x<6~.",["x < 6, hollow at 6, left","x > 6, hollow at 6, right","x = 6, solid at 6"]);

section("Exit check",reader,5,[52,53,54],"Read a ray, locate the first integer and decide whether equality or a strict inequality is true. Sketch the graphs before checking.");
read("Exit · label the ray",-6,0,2);
first("Exit · first integer",6.5,1,7,"The boundary is between 6 and 7. The first integer to its right is 7.");
ask("Exit · test the end","At ~x=-3~, which of the statements ~x=-3~ and ~x>-3~ are true?","s7PointOrRay",[-3,1,-3],"Equation only",
  "Is the boundary allowed on each graph?","The equation includes the point −3. The inequality uses an open circle there.","Only the equation is true. A larger value such as −2.9 would satisfy only the inequality.",["Both","Equation only","Inequality only","Neither"]);

export const openIntervalsDeck=assemble(lowerLessons[13],groups,cards,{model:"s7OpenRay",seed:[2,1,2,1]},{
  hook:"A sensor must read above 2 for a light to turn on. Is 3 the smallest reading that works? What changes if the sensor shows whole numbers only?",
  objective:"Use a letter for an open interval, translate between a strict inequality and a number line, and identify allowed integers.",
  success:"I can draw a hollow boundary, choose the correct side, explain the arrow and identify the nearest integer on the ray.",
  codes:"7Ae.07 · 7Ae.06",
  homework:"Draw two different open rays with the same least integer solution. Find a non-integer that is on just one ray. Then draw an equation as a solid point and explain how its meaning changes if you replace equality by less than.",
  examples,notes:[
    ["Read","~x<5~ means that x is less than 5. The same statement can be written ~5>x~."],
    ["Draw","Use an open circle for the excluded endpoint. The number under the arrowhead does not set the boundary."],
    ["Direction","Less than points left. Greater than points right. To check a direction, try a value on the ray."],
    ["Integer","Start at the circle, move strictly in the ray direction and stop at the first integer tick."],
    ["Values between ticks","There is no least real number above 2. For any candidate, halfway from 2 to the candidate gives a smaller number above 2."],
    ["Compare","~x=3~ is one solid point. ~x>3~ represents a whole ray of numbers beyond 3 and excludes 3 itself."]
  ]
});
