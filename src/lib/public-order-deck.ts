import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {OrderModel} from "./public-order-tools";

const {groups,cards,examples,section,ask}=lessonCards<OrderModel>();
const arithmetic="operations-operation-order";
const m=(n:number)=>n<0?"("+n+")":String(n);
const maths=(s:string)=>"~"+s+"~";
const plus="\\times",divide="\\div";

// 1–12. The same numbers can describe two different situations.
section("Which comes first?",arithmetic,5,[1,6,12],"Read an expression in groups before calculating it.",
  ["Pack the boxes","Three boxes each hold 6 pins. With 2 loose pins the total is ~2+3\\times6=2+18=20~. With 2 extra pins in every box it is ~3\\times(6+2)=24~."]);
ask("One delivery fee","A studio pays $8 for delivery and $6 for each of four rolls. Select the expression for the total cost.","priority",[8,6,4,0],"~8+6\\times4~",
  "Which charge occurs only once?","Four rolls cost ~6\\times4=24~ dollars.","Add delivery once. The expression ~8+6\\times4~ gives $32.",["~(8+6)\\times4~","~8+6\\times4~","~8\\times6+4~"]);
ask("One fee per order","Four separate orders each contain a $6 roll and each has an $8 fee. What is the total cost in dollars?","priority",[8,6,4,0],56,
  "Group the two charges for one order.","One order costs ~8+6=14~ dollars.","Four orders cost ~14\\times4=56~ dollars.");
ask("Rows of seats","A hall has 52 seats. Three groups of 9 people sit down. How many seats remain free?","priority",[52,9,3,1],25,
  "Calculate the number of people first.","The groups take ~9\\times3=27~ seats.","There are ~52-27=25~ free seats.");
ask("First operation","In ~17-3\\times5+8~, which operation should be carried out first?","priority",[17,3,5,1],"~3\\times5~",
  "Look for a product within the sum or difference.","The product ~3\\times5~ is one term worth 15.","Replace it to get ~17-15+8=10~.",["~17-3~","~3\\times5~","~5+8~"]);
ask("A checkpoint bonus","A player has −4 points and gains 7 points in each of three rounds. Find the new score.","priority",[-4,7,3,0],17,
  "The starting score is counted once.","The gain is ~7\\times3=21~ points.","The new score is ~-4+21=17~.");
ask("Two trees","Give the values of ~15-4\\times3~ and ~(15-4)\\times3~, in order. Explain why they differ.","priority",[15,4,3,1],[3,33],
  "One expression triples only 4. The other triples the entire difference.","Without brackets ~15-12=3~.","With brackets ~11\\times3=33~. The 15 is now multiplied by 3 too.","ordered");
ask("Negative price change","A budget of $38 changes by −$6 per day for five days. Evaluate ~38+(-6)\\times5~ in dollars.","priority",[38,-6,5,0],8,
  "Keep the negative sign in the product.","The repeated change is ~(-6)\\times5=-30~ dollars.","The budget becomes ~38-30=8~ dollars.");
ask("Twice reversed","Calculate ~-9-(-3)\\times4~.","priority",[-9,-3,4,1],3,
  "The second minus belongs to the factor 3.","The product is ~(-3)\\times4=-12~.","Now ~-9-(-12)=-9+12=3~.");
ask("A zero factor","Which expressions are zero? Select all that apply.","priority",[12,5,0,0],"~(12+5)\\times0~|~12\\times0+5\\times0~",
  "Decide whether zero multiplies one term or both.","The product ~(12+5)\\times0~ vanishes. So do both products in ~12\\times0+5\\times0~.","The remaining expression ~12+5\\times0~ equals 12.",["~12+5\\times0~","~(12+5)\\times0~","~12\\times0+5\\times0~"]);
ask("Which is larger?","How much larger is ~(7+9)\\times5~ than ~7+9\\times5~?","priority",[7,9,5,0],28,
  "Both expressions contain five copies of 9.","The grouped expression gives 80 and the other gives 52.","The extra four copies of 7 account for ~80-52=28~.");
ask("The multiplier","Find the whole number ~k~ that makes ~6+8\\times k=46~.","priority",[6,8,1,0],5,
  "Undo the addition after identifying the product.","The product must equal ~46-6=40~.","So ~k=40\\div8=5~. Substituting gives ~6+40=46~.");
ask("When do the routes agree?","For which value of ~x~ is ~x+5\\times3=(x+5)\\times3~? Check your idea with both trees.","priority",[2,5,3,0],0,
  "Count the copies of x on each side.","The left side is ~x+15~ and the right is ~3x+15~.","The extra ~2x~ must equal zero. With ~x=0~ both sides are 15.");

// 13–28. Equal rank operations, including non-integer intermediates.
section("Ties go left to right",arithmetic,5,[13,24],"Resolve equal priority in the order written and compare regroupings.",
  ["No special priority for division","In ~18\\div3\\times2~ the first two numbers make 6, giving 12. Brackets would be needed for ~18\\div(3\\times2)=3~."]);
const symbols=[[divide,plus],["-","+"],[plus,divide],["+","-"],[divide,divide],["-","-"]];
const ties:[string,number,number,number,number,number,number][]=[
  ["Division before a product",48,6,4,0,8,32],["Add after subtracting",23,17,8,1,6,14],
  ["Start with multiplication",14,6,4,2,84,21],["A sum then a difference",36,11,15,3,47,32],
  ["Two divisions",96,4,6,4,24,4],["Two subtractions",19,12,11,5,7,-4],
  ["Keep the half",15,6,8,0,2.5,20],["A negative middle step",7,13,5,1,-6,-1]
];
for(const [title,a,b,c,pattern,mid,end] of ties){
  const [x,y]=symbols[pattern],expr=a+x+" "+b+y+" "+c;
  ask(title,"Work out "+maths(expr)+" without inserting brackets.","equalRank",[a,b,c,pattern],end,
    "The two operations have equal priority. Begin with the left pair.","The first calculation is "+maths(a+x+" "+b+"="+mid)+".",
    "Keep the last operation to get "+maths(mid+y+" "+c+"="+end)+".");
}
const compareTies:[string,number,number,number,number,number,number][]=[
  ["Splitting a quotient",72,3,4,0,24,12],["Subtract the whole sum",31,11,6,1,20,17],
  ["A denominator in brackets",80,8,2,4,10,4],["Subtract the difference",25,18,7,5,7,11]
];
for(const [title,a,b,c,pattern,left,right] of compareTies){
  const [x,y]=symbols[pattern];
  const first=pattern===0?left*c:pattern===1?left+c:pattern===4?left/c:left-c;
  const second=pattern===0||pattern===4?a/right:a-right;
  ask(title,"Evaluate "+maths(a+x+" "+b+y+" "+c)+" and "+maths(a+x+"("+b+y+" "+c+")")+" in that order.",
    "equalRank",[a,b,c,pattern],[first,second],"Identify the first pair on each route.",
    "Left to right gives "+maths(left+y+" "+c+"="+first)+".","The bracket gives "+right+", so the second value is "+maths(a+x+" "+right+"="+second)+".","ordered");
}
ask("The incorrect shortcut","A student writes ~54\\div9\\times2=54\\div18~. Which value should the original expression have?","equalRank",[54,9,2,0],12,
  "Did the original expression group 9 and 2?","The two operations have equal priority. Divide first here to get 6.","Multiplying 6 by 2 gives 12. The shortcut inserted brackets.");
ask("Cut and share","A ribbon is 84 cm long. It is cut into 7 equal pieces. Five pieces are joined without overlap. Give the joined length in centimetres.","equalRank",[84,7,5,0],60,
  "One share must be found before you take five shares.","A piece measures ~84\\div7=12~ cm.","Five pieces measure ~12\\times5=60~ cm.");
ask("Which change is safe?","Select every expression equal to ~36\\div6\\times3~.","equalRank",[36,6,3,0],"~(36\\div6)\\times3~|~36\\times3\\div6~",
  "Calculate the target first, then check every card.","The target is 18. The first grouping gives ~6\\times3=18~. Multiplying first in ~36\\times3\\div6~ gives ~108\\div6=18~.","Grouping the last pair as a product instead gives ~36\\div18=2~.",["~36\\div(6\\times3)~","~(36\\div6)\\times3~","~36\\times3\\div6~"]);
ask("Undo two divisions","The calculation ~120\\div x\\div5~ gives 3. Find ~x~.","equalRank",[120,1,5,4],8,
  "Undo the last division first.","Immediately before dividing by 5 the result was ~3\\times5=15~.","So ~120\\div x=15~. It follows that ~x=8~.");

// 29–44. A horizontal bar, a root sign and nested brackets all group terms.
section("Hidden groups",arithmetic,6,[29,37,43],"Recognise grouping by fraction bars, brackets and root signs.",
  ["Above and below","In ~\\frac{12+9}{8-5}~ the top is 21 and the bottom is 3. Only then divide to obtain 7."]);
const bar=(a:number,b:number,c:number,d:number)=>"\\frac{"+a+"+"+m(b)+"}{"+c+"-"+d+"}";
const bars:[string,number,number,number,number][]=[
  ["A bar is a pair of brackets",21,15,10,4],["Negative numerator",-13,4,7,4],["Negative denominator",12,8,4,9],
  ["Zero on top",17,-17,8,5],["Both parts negative",-24,3,2,9],["A non-integer quotient",19,8,10,4]
];
for(const [title,a,b,c,d] of bars)ask(title,"Evaluate "+maths(bar(a,b,c,d))+".","fractionBar",[a,b,c,d],(a+b)/(c-d),
  "Simplify above and below the bar separately.","The numerator is "+maths(a+"+"+m(b)+"="+(a+b))+" and the denominator is "+maths(c+"-"+d+"="+(c-d))+".",
  "Divide to obtain "+maths((a+b)+divide+" "+m(c-d)+"="+((a+b)/(c-d)))+".");
ask("The forbidden bottom","Why does ~\\frac{9+3}{7-7}~ have no numerical value?","fractionBar",[9,3,7,7],"The divisor is zero",
  "Evaluate the bottom before dividing.","The top is 12. The bottom is zero.","There is no number which, multiplied by zero, gives 12.",["The dividend is zero","The divisor is zero","The numerator is positive"]);
ask("Recover the denominator","Find ~d~ if ~\\frac{27+9}{12-d}=9~.","fractionBar",[27,9,12,0],8,
  "What must divide 36 to give 9?","The denominator must be ~36\\div9=4~.","Solve ~12-d=4~ to find ~d=8~. The denominator is non-zero.");
ask("Root or addition first?","Give the values of ~\\sqrt{16+9}~ and ~\\sqrt{16}+9~, in order.","rootSpan",[4,1],[5,13],
  "See where each horizontal root line ends.","In the first expression 25 is under the root, giving 5.","Only 16 is under the second root. Add 9 to 4 to obtain 13.","ordered");
ask("A square in a numerator","Calculate ~\\frac{3^2+7}{9-5}~.","fractionBar",[9,7,9,5],4,
  "Find the square within the numerator.","The top is ~9+7=16~ and the bottom is ~9-5=4~.","Divide 16 by 4 to get 4.");
ask("Root below the bar","Find ~\\frac{15+6}{\\sqrt{49}-4}~.","fractionBar",[15,6,7,4],7,
  "Reduce the square root before subtracting.","The bottom is ~7-4=3~. The top is 21.","The quotient is ~21\\div3=7~.");
ask("Inner pair","Evaluate ~2[15-(9-4)]~.","priority",[15,5,2,1],20,
  "Begin with the innermost brackets. A number next to brackets multiplies them.","The inner difference is 5. The square brackets give ~15-5=10~.","Twice 10 is 20.");
ask("A negative group","Evaluate ~4[3-(8+2)]~.","priority",[3,10,4,1],-28,
  "Keep the sign of the outer difference.","The inner sum is 10. The next group is ~3-10=-7~.","Multiplying by 4 gives −28.");
ask("Three levels","Work out ~60\\div[3\\times(7-2)]~.","equalRank",[60,3,5,0],4,
  "Find the entire divisor.","The innermost difference is 5, so the divisor is ~3\\times5=15~.","The result is ~60\\div15=4~.");
ask("Two independent groups","Calculate ~(12-15)\\times(4+2)-8~.","priority",[-8,-3,6,0],-26,
  "Each bracket can be simplified independently.","The brackets give −3 and 6. Their product is −18.","Subtract 8 to obtain −26.");
ask("A fraction inside a fraction","Evaluate ~\\frac{1+\\frac{3}{4}}{2-\\frac{1}{4}}~.","fractionBar",[4,3,8,1],1,
  "Express both parts in quarters, or multiply top and bottom by 4.","Multiplying both parts by 4 gives ~\\frac{4+3}{8-1}~.","The quotient is ~7\\div7=1~.");

// 45–60. Keep every number and sign in place while moving only brackets.
section("Insert the brackets",arithmetic,6,[45,54],"Build a target value and prove it by substitution.",
  ["Only the grouping moves","To make 30 from ~4+6\\times3~, work backwards. Tripling 10 works, so write ~(4+6)\\times3~. Check that the original order gives 22."]);
const targets:[string,number,number,number,number,number][]=[
  ["Aim for forty",6,4,4,0,40],["Aim for seven",19,4,3,1,7],
  ["Aim for a negative product",3,9,5,1,-30],["Aim for zero",-8,8,6,0,0],
  ["Keep a negative result",11,6,-2,0,-1],["Subtract a product of two negatives",8,-4,-3,1,-4],
  ["Scale the difference",21,12,3,1,27],["Leave the first number alone",-6,5,4,0,14]
];
for(const [title,a,b,c,sub,goal] of targets){
  const op=sub?"-":"+",head=a+op+m(b),original=head+plus+m(c),pair="("+head+")"+plus+m(c);
  const sum=a+(sub?-b:b),plain=a+(sub?-1:1)*b*c;
  ask(title,"Choose the grouping of "+maths(original)+" that gives "+goal+". Keep the order of the numbers and signs.",
    "priority",[a,b,c,sub],maths(plain===goal?original:pair),"Try multiplying only the last two numbers, then try multiplying the whole first pair.",
    "Without extra brackets, "+maths(original+"="+plain)+".",
    "The first pair gives "+sum+", so "+maths(pair+"="+sum+plus+m(c)+"="+sum*c)+". Compare the two results with "+goal+".",
    [maths(original),maths(pair)]);
}
ask("A smaller quotient","Choose the expression that makes 3 from ~72\\div6\\times4~.","equalRank",[72,6,4,0],"~72\\div(6\\times4)~",
  "To give 3, the divisor must be 24.","The product ~6\\times4~ makes 24.","Use ~72\\div(6\\times4)=72\\div24=3~. The ungrouped value is 48.",["~(72\\div6)\\times4~","~72\\div(6\\times4)~"]);
ask("A larger quotient","Which grouping of ~54\\div9\\div3~ gives 18?","equalRank",[54,9,3,4],"~54\\div(9\\div3)~",
  "Divide by the result of another division.","The inner pair gives ~9\\div3=3~.","Then ~54\\div3=18~. Left to right would give 2.",["~54\\div(9\\div3)~","~(54\\div9)\\div3~"]);
ask("Take away a whole group","Choose the expression that uses 30 credits to pay charges of 8 and 7 and shows the amount left.","equalRank",[30,8,7,1],"~30-(8+7)~",
  "Both charges reduce the total.","Together the charges cost 15 credits.","Subtract the whole sum to get ~30-(8+7)=15~. The alternative gives 29.",["~(30-8)+7~","~30-(8+7)~"]);
ask("Can either tree work?","Can brackets alone give 8 from ~24-9-7~? Choose the correct grouping or neither.","equalRank",[24,9,7,5],"~(24-9)-7~",
  "Compare both subtraction trees.","Subtracting from the left gives ~15-7=8~.","The other grouping gives ~24-2=22~. Only the left grouping works.",["~24-(9-7)~","Neither","~(24-9)-7~"]);
ask("A target out of reach","Can brackets alone give 10 from ~42\\div7\\times3~? Check both groupings.","equalRank",[42,7,3,0],"Neither",
  "Three numbers and two binary operations give two possible trees.","Left to right gives ~6\\times3=18~.","The other grouping gives ~42\\div21=2~. Neither gives 10.",["Neither","~(42\\div7)\\times3~","~42\\div(7\\times3)~"]);
ask("Two pairs needed","Choose the entry that makes 9 using ~12+6\\div5-3~.","fractionBar",[12,6,5,3],"~(12+6)\\div(5-3)~",
  "Try making 18 above a fraction bar.","The numerator ~12+6~ is 18 and the denominator ~5-3~ is 2.","Dividing gives 9. Grouping only the sum gives 0.6, and grouping only the difference gives 15.",["~(12+6)\\div5-3~","~12+6\\div(5-3)~","~(12+6)\\div(5-3)~"]);
ask("Keep the denominator","Which calculator input means ~\\frac{20+4}{9-3}~?","fractionBar",[20,4,9,3],"~(20+4)\\div(9-3)~",
  "Write brackets wherever a whole group is divided.","The top gives 24 and the bottom gives 6.","The entry ~(20+4)\\div(9-3)~ gives 4. Both groups must be kept.",["~(20+4)\\div(9-3)~","~20+4\\div9-3~","~20+4\\div(9-3)~"]);
ask("The missing digit","With brackets as shown, ~(8+x)\\div(7-4)=5~. Find the digit ~x~ and check by substitution.","fractionBar",[8,0,7,4],7,
  "Find the required numerator first.","The divisor is 3, so ~8+x=15~.","Then ~x=7~. Substitution gives ~15\\div3=5~.");

// 61–70. Explore fixed digits. Each card can also be tested by cycling signs and trees.
section("Four fours",arithmetic,5,[61,68],"Create and verify expressions with four copies of 4.",
  ["A unit from two fours","Use exactly four 4s and the four operations. For example ~(4+4)-(4\\div4)=8-1=7~. Keep a record of the different trees you try."]);
ask("A single unit","Find the value of ~(4+4)\\div(4+4)~. Make the same value using a different tree.","fourTiles",[0,3,0,2],1,
  "Check whether the numerator and denominator are equal.","Both groups have value 8. The quotient is 1.","A different tree gives ~((4+4)-4)\\div4=4\\div4=1~.");
ask("A pair of units","Which single sign can replace the box in ~(4\\div4)\\,\\square\\,(4\\div4)=2~?","fourTiles",[3,1,3,2],"+",
  "Replace each bracket with its value.","The equation becomes ~1\\,\\square\\,1=2~.","Only addition gives 2.",["+","−","×","÷"]);
ask("Make three","Which calculation makes 3?","fourTiles",[0,0,3,3],"~(4+4+4)\\div4~",
  "What number divided by 4 gives 3?","The necessary numerator is 12. Three fours can make it.","The first grouping gives ~12\\div4=3~. The other values are 9 and 6.",["~(4+4+4)\\div4~","~4+4+4\\div4~","~4+(4+4)\\div4~"]);
ask("Create a zero term","Choose all expressions worth 4.","fourTiles",[0,1,2,3],"~4+(4-4)\\times4~|~4-(4-4)\\div4~",
  "Find the bracket that vanishes.","The difference ~4-4~ is zero. Multiplying or dividing this zero by 4 gives zero.","Adding or subtracting it leaves 4. Multiplying the entire sum ~4+(4-4)~ by 4 gives 16.",["~4+(4-4)\\times4~","~(4+(4-4))\\times4~","~4-(4-4)\\div4~"]);
ask("A total of twenty","What does ~(4+4\\times4)\\div4~ give?","fourTiles",[0,2,3,1],5,
  "The first multiplication happens inside the brackets.","The numerator is ~4+16=20~.","Dividing by the fourth 4 gives 5.");
ask("Aim for six","Insert one sign in ~4+(4+4)\\,\\square\\,4~ to give 6. Which sign works?","fourTiles",[0,0,2,3],"÷",
  "What must be added to the first 4?","A further 2 is needed. The bracket is worth 8.","Choose division to make ~4+8\\div4=4+2=6~.",["−","÷","×","+"]);
ask("A larger target","Which expression makes 12?","fourTiles",[1,3,2,2],"~(4-4\\div4)\\times4~",
  "Try forming 3 before multiplying by 4.","The inner quotient is 1. Subtracting it from 4 gives 3.","Then ~3\\times4=12~. Each other expression gives zero.",["~4-4\\div4\\times4~","~(4-4\\div4)\\times4~","~(4-4)\\div4\\times4~"]);
ask("Either side of sixteen","Using the pair of groups ~4\\times4~ and ~4\\div4~, give the smaller and larger results formed by putting either − or + between them. Keep the product first.","fourTiles",[2,1,3,2],[15,17],
  "Evaluate both groups before deciding how to join them.","The groups give 16 and 1.","The difference is 15 and the sum is 17.","ordered");
ask("Which brackets give twenty?","Choose a grouping of ~4+4\\div4\\times4~ that gives 20.","fourTiles",[0,3,2,2],"~(4+4\\div4)\\times4~",
  "Make a group worth 5, then multiply it by the final 4.","Inside the bracket, ~4+4\\div4=5~.","Multiplying by the final 4 gives 20. The other two versions each give 8.",["~4+4\\div4\\times4~","~(4+4)\\div4\\times4~","~(4+4\\div4)\\times4~"]);
ask("No value","Choose the undefined expression.","fourTiles",[0,3,1,2],"~(4+4)\\div(4-4)~",
  "Locate a zero divisor, not just a zero.","The difference ~4-4~ gives zero.","The quotient ~8\\div0~ is undefined. Both other expressions give zero.",["~(4-4)\\div(4+4)~","~(4+4)\\div(4-4)~","~4\\times(4-4)\\div4~"]);

// 71–86. Powers, roots and signs.
section("Indices and roots",arithmetic,5,[71,80],"Identify a base and the complete quantity under a root before multiplying.",
  ["Check the base","Compare ~-3^2=-9~ with ~(-3)^2=9~. The first minus sign is applied after squaring. The second belongs to the base."]);
const powers:[string,number,number,number][]=[
  ["Two squares",5,2,3],["Cubes agree",2,3,11],["Subtract nine",4,2,-9],
  ["Fourth powers",3,4,10],["A zero result",3,3,27],["First power",8,1,-4]
];
for(const [title,a,p,b] of powers){
  const tail=b>0?"+"+b:String(b);
  ask(title,"Evaluate "+maths("-"+a+"^"+p+tail)+" and "+maths("(-"+a+")^"+p+tail)+", in order.",
    "signPower",[a,p,b],[-(a**p)+b,(-a)**p+b],"Circle the base of each power. Does the minus sign belong to it?",
    "The first power gives "+maths("-"+a+"^"+p+"="+(-(a**p)))+", so the total is "+(-(a**p)+b)+".",
    "In the second calculation "+maths("(-"+a+")^"+p+"="+((-a)**p))+". The total is "+((-a)**p+b)+".","ordered");
}
const roots:[string,number,number][]=[["Extend the radical",3,2],["A larger border",5,3],["One extra row and column",9,1],["Wide and narrow",2,5]];
for(const [title,a,b] of roots){
  const extra=(a+b)**2-a*a;
  ask(title,"Give the two values in order. First "+maths("\\sqrt{"+a*a+"+"+extra+"}")+", then "+maths("\\sqrt{"+a*a+"}+"+extra)+".",
    "rootSpan",[a,b],[a+b,a+extra],"Draw a line above just the terms that belong under each root.",
    "The longer root covers "+((a+b)**2)+", giving "+(a+b)+".",
    "The shorter root gives "+a+" before the addition, so the result is "+(a+extra)+".","ordered");
}
ask("Power before product","Calculate ~28-3\\times2^3~.","priority",[28,3,8,1],4,
  "Evaluate the power before multiplying.","First ~2^3=8~, then ~3\\times8=24~.","Subtract to get ~28-24=4~.");
ask("Power of a group","Evaluate ~3(8-5)^2~.","priority",[0,3,9,0],27,
  "Simplify the bracket and then square it.","The bracket is 3. Its square is 9.","Multiply by the outside factor 3 to obtain 27.");
ask("A negative cube root","Find ~12+3\\times\\sqrt[3]{-64}~.","priority",[12,3,-4,0],0,
  "A cube root can be negative.","The cube root is −4 because ~(-4)^3=-64~.","The result is ~12+3\\times(-4)=12-12=0~.");
ask("A root in the divisor","Calculate ~72\\div(\\sqrt{81}-3)^2~.","equalRank",[72,6,6,4],2,
  "Work inside the brackets, then apply the exponent.","The bracket gives ~9-3=6~ and the square is 36.","Finally ~72\\div36=2~.");
ask("Compare the bases","Which expressions have the same value as ~-(2^4)~? Select all that apply.","signPower",[2,4,0],"~-2^4~|~0-2^4~",
  "Look for an opposite taken after raising to the fourth power.","The target is −16. The expressions ~-2^4~ and ~0-2^4~ give −16.","The power ~(-2)^4~ is positive 16.",["~-2^4~","~(-2)^4~","~0-2^4~"]);
ask("A nested square root","Evaluate ~\\sqrt{(3+1)^2+3^2}~.","rootSpan",[4,1],5,
  "Calculate both squares before applying the root.","The sum under the root is ~4^2+3^2=16+9=25~.","The square root of 25 is 5.");

// 87–102. Fractions, mixed numbers and decimal calculations.
section("Fractions and decimals",arithmetic,6,[87,94,101],"Keep mixed numbers together and keep intermediate values exact.",
  ["Three equal lengths","Three lengths of ~1\\frac{1}{2}~ m give ~3\\times(1+\\frac{1}{2})=\\frac{9}{2}~ m. Multiplying only the half would leave two whole metres out."]);
const portions:[string,number,number,number,number][]=[
  ["Packs of rice",2,3,4,8],["Rolls of paper",1,5,6,6],["Bottles of juice",3,2,5,10],
  ["Jars of paint",4,1,8,4],["Boxes of oats",1,7,10,5],["Bags of flour",2,1,3,9]
];
for(const [title,w,n,d,k] of portions){
  const top=w*d+n,mixed=w+"\\frac{"+n+"}{"+d+"}";
  ask(title,"Compare "+maths(mixed+"\\times"+k)+" with "+maths(w+"+\\frac{"+n+"}{"+d+"}\\times"+k)+". Enter the two values in order.",
    "fractionMix",[w,n,d,k],[top*k/d,w+n*k/d],"In the first expression the whole and fractional parts form a single number.",
    "The mixed number is "+maths("\\frac{"+top+"}{"+d+"}")+". Multiplying the whole value by "+k+" gives "+(top*k/d)+".",
    "In the second expression only the fraction is multiplied, giving "+maths(w+"+"+n*k+"/"+d+"="+(w+n*k/d))+".","ordered");
}
ask("Add after multiplying","Work out ~\\frac23+\\frac14\\times\\frac23~. Give the exact value.","fractionBar",[4,1,6,0],"5/6",
  "Multiply the last two fractions first.","The product is ~\\frac{2}{12}=\\frac16~.","Then ~\\frac46+\\frac16=\\frac56~.");
ask("Divide the sum","Evaluate ~(\\frac12+\\frac34)\\div\\frac58~.","fractionBar",[4,6,5,0],2,
  "Write the terms as eighths.","The bracket gives ~\\frac48+\\frac68=\\frac{10}{8}~.","Dividing by ~\\frac58~ gives ~10\\div5=2~.");
ask("A difference of fractions","Find ~1-\\frac35\\div\\frac9{10}~. Give the exact value.","equalRank",[6,9,1,0],"1/3",
  "Division takes priority over subtraction.","Dividing ~\\frac6{10}~ by ~\\frac9{10}~ gives ~\\frac69=\\frac23~.","Subtract to get ~1-\\frac23=\\frac13~.");
ask("A reciprocal inside","Evaluate ~\\frac{2+\\frac13}{1-\\frac16}~ exactly.","fractionBar",[12,2,6,1],"14/5",
  "Multiply the top and bottom by 6 before dividing.","The new numerator is ~12+2=14~. The new denominator is ~6-1=5~.","The result is ~\\frac{14}{5}~.");
ask("A factor outside","Work out ~0.6(3.5+1.5)~.","priority",[3.5,1.5,0.6,0],3,
  "Read Route B. What does the sum in brackets give?","The bracket is 5.","Six tenths of 5 is ~30\\div10=3~.");
ask("Decimal point check","Calculate ~4.8+1.2\\div0.3~.","keypad",[4.8,1.2,0.3],8.8,
  "Division by a small positive number can increase a value.","Scale both parts by ten to get ~12\\div3=4~.","Add 4.8 to get 8.8.");
ask("Divide both terms","Find ~(4.8+1.2)\\div0.3~.","keypad",[4.8,1.2,0.3],20,
  "The entire sum is divided by 0.3.","Add to get ~4.8+1.2=6~.","Now ~6\\div0.3=60\\div3=20~.");
ask("Two levels with tenths","Calculate ~3.6\\div(0.2+0.4)~.","keypad",[3.6,0.2,0.4],6,
  "Use the sum as a single divisor.","The sum is 0.6.","Then ~3.6\\div0.6=36\\div6=6~.");
ask("A non-terminating step","Find ~1.2\\div0.7\\times3.5~. Keep the first quotient exact.","equalRank",[1.2,0.7,3.5,0],6,
  "Write the first quotient as a fraction and replace 3.5 with seven halves.",
  "The expression becomes ~\\frac{12}{7}\\times\\frac72~.","Cancel the sevens. The answer is ~12\\div2=6~.");
ask("Negative decimal change","A depth reading in metres starts at 1.5. It changes by −0.8 m on each of four dives. Give the final reading in metres.","priority",[1.5,-0.8,4,0],-1.7,
  "Keep the repeated change together. You can work in tenths of a metre.","The change is ~4\\times(-8)=-32~ tenths.","The final reading is ~15-32=-17~ tenths of a metre, or −1.7 m.");

// 103–116. Reconstruct a calculator entry and diagnose the wrong grouping.
section("Enter what you mean",arithmetic,5,[103,109],"Translate a calculation into one line and predict a wrong entry.",
  ["A missing bracket","To share 9 and 15 equally among 3, type ~(9+15)\\div3~. Typing ~9+15\\div3~ divides only the 15 and displays 14 instead of 8."]);
const entries:[string,number,number,number][]=[
  ["Café bill",12,9,3],["Two donations",18,14,4],["Mileage",27,9,6],
  ["Materials",7.5,4.5,3],["Total mass",2.4,1.6,0.8],["A small divisor",0.75,1.25,0.25]
];
const clean=(v:number)=>Number(v.toFixed(6));
for(const [title,a,b,c] of entries){
  const total=clean(a+b),quot=clean(b/c),whole=clean(total/c),partial=clean(a+quot);
  ask(title,"The intended entry is "+maths("("+a+"+"+b+")\\div"+c)+". What should the calculator display, and what would it display if both brackets were omitted? Give the values in that order.",
    "keypad",[a,b,c],[whole,partial],"Compare the grouped sum on Route A with the division on Route B.",
    "With brackets the sum is "+total+", so the result is "+maths(total+"\\div"+c+"="+whole)+".",
    "Without brackets, divide "+b+" by "+c+" to get "+quot+". Then add "+a+" to get "+partial+".","ordered");
}
ask("Identify the entry","The intended calculation was ~36\\div(4+5)~. The display shows 14. Which entry explains it?","keypad",[36,4,5],"~36\\div4+5~",
  "Check which operation gives 9 before the addition.","Without the brackets ~36\\div4=9~ comes first and adding 5 gives 14.","The intended divisor is 9, giving ~36\\div9=4~.",["~36\\div(4+5)~","~(36+4)\\div5~","~36\\div4+5~"]);
ask("Select every valid entry","Which entries calculate the average of 13, 17 and 24?","keypad",[30,24,3],"~(13+17+24)\\div3~|~13\\div3+17\\div3+24\\div3~",
  "Every term must be divided by three.","The total is 54, so the average is 18.","Either divide the entire total by 3 or divide every term separately. Dividing only 24 gives 38.",["~(13+17+24)\\div3~","~13+17+24\\div3~","~13\\div3+17\\div3+24\\div3~"]);
ask("Decimal denominator","Which single entry gives ~\\frac{3.2+0.8}{1.5-0.7}~?","fractionBar",[32,8,15,7],"~(3.2+0.8)\\div(1.5-0.7)~",
  "Mark both groups before typing. The model uses tenths.","The numerator is 4 and the denominator is 0.8.","Both pairs of brackets are needed to give ~4\\div0.8=5~.",["~3.2+0.8\\div1.5-0.7~","~(3.2+0.8)\\div(1.5-0.7)~","~(3.2+0.8)\\div1.5-0.7~"]);
ask("Rounding too soon","A student rounds ~10\\div3~ to 3.3 and multiplies by 6. By how much is this below the exact value of ~10\\div3\\times6~?","equalRank",[10,3,6,0],0.2,
  "Calculate once with the rounded value and once with the exact fraction.","The rounded result is ~3.3\\times6=19.8~. The exact result is ~\\frac{10}{3}\\times6=20~.","The shortfall is ~20-19.8=0.2~.");
ask("Division key twice","A display shows 2 after entering ~90\\div3\\div15~. What would the display show if the last division were put in brackets?","equalRank",[90,3,15,4],450,
  "The new divisor is less than one.","The bracket gives ~3\\div15=0.2~.","Now ~90\\div0.2=450~.");
ask("Check by reversing","A calculation ~(x+13)\\div8~ displays 6.25. Find the number entered for ~x~.","keypad",[0,13,8],37,
  "Reverse the division before reversing the addition.","The sum must be ~6.25\\times8=50~.","Subtract 13 to get 37. Check that ~50\\div8=6.25~.");
ask("Negative key","A calculator applies a leading minus after evaluating a power. What is the difference between ~(-6)^2~ and ~-6^2~, larger minus smaller?","signPower",[6,2,0],72,
  "Use brackets to include a minus in a base.","The grouped base gives 36 and the ungrouped expression gives −36.","The difference is ~36-(-36)=72~.");
ask("One changed key","A student meant to enter ~(18+6)\\div3~ but pressed × instead of ÷. How many times as large is the wrong result as the correct result?","priority",[18,6,3,0],9,
  "Calculate both results, then divide the larger by the smaller.","The intended result is ~24\\div3=8~. The mistaken product is ~24\\times3=72~.","The factor is ~72\\div8=9~.");

// 117–130. Estimate first. Round a final answer only as requested.
section("A sensible display",arithmetic,6,[117,125,129],"Make a one-significant-figure estimate, then compare with the unrounded calculation.",
  ["Share a bill","For 21 items at $3.90 shared by 4, estimate ~20\\times4\\div4=20~ dollars each. The exact share is ~81.90\\div4=20.475~ dollars, about $20.48."]);
const jobs:[string,string,number,number,number,number,number][]=[
  ["Class sets","notebooks",19,2.95,5,20,3],["A poster order","prints",42,4.8,4,40,5],
  ["Team colours","scarves",28,8.1,3,30,8],["Stage lights","lamps",62,1.95,4,60,2],
  ["Game pieces","tokens",82,0.48,8,80,0.5],["Theatre visit","tickets",31,19.8,6,30,20],
  ["Art supplies","brushes",49,3.96,8,50,4],["Garden club","pots",18,6.25,5,20,6]
];
for(const [title,item,q,p,k,near,unit] of jobs){
  const total=clean(q*p),rough=near*unit/k,share=clean(total/k);
  ask(title,"A group buys "+q+" "+item+" at $"+p.toFixed(2)+" each. "+k+" people share the cost equally. Round the quantity and unit price to one significant figure for an estimate. Give the estimated share and the exact unrounded share, in dollars.",
    "shopEstimate",[q,p,k],[rough,share],"Keep the number of people fixed. Use the original values for the second calculation.",
    "Estimate with "+maths(near+plus+unit+divide+k+"="+rough)+" dollars.",
    "The exact total is $"+total.toFixed(2)+". Dividing by "+k+" gives "+share+" dollars before rounding.","ordered");
}
ask("A misplaced point","A calculator is used for ~39\\times6.1\\div4~. Which display is sensible? Estimate first.","shopEstimate",[39,6.1,4],"59.475",
  "Use 40 and 6 to estimate the product.","The estimate is ~40\\times6\\div4=60~. Only 59.475 is near 60.","The exact product is 237.9. Dividing by 4 confirms 59.475.",["5.9475","59.475","594.75"]);
ask("Round at the end","A club shares the cost of 17 badges at $2.35 between 6 members. What is the average cost per member in dollars, to the nearest cent?","shopEstimate",[17,2.35,6],6.66,
  "Keep the full bill before dividing.","The total is $39.95. The share is ~39.95\\div6=6.6583\\ldots~ dollars.","The third decimal digit is 8, so the average rounds to $6.66.");
ask("A quick rejection","A pupil reports ~0.48\\times81\\div2=194.4~. Use one significant figure for each input to estimate the result. Enter the estimate.","shopEstimate",[81,0.48,2],20,
  "Round 0.48 using its first non-zero digit.","The estimate is ~0.5\\times80\\div2=20~.","A result near 200 is too large. The exact calculation gives 19.44.");
ask("How far out?","For ~52\\times3.9\\div4~, use 50 and 4 as approximations to 52 and 3.9. Enter the absolute difference between the estimate and the exact result.","shopEstimate",[52,3.9,4],0.7,
  "Work out both shares, then measure the gap.","The estimate is 50. The exact product is 202.8, so the exact share is 50.7.","The gap is ~50.7-50=0.7~.");
ask("Which way is the error?","Estimate ~24\\times3.4\\div2~ by rounding each number to one significant figure. Which statement is true?","shopEstimate",[24,3.4,2],"The estimate is too low",
  "Consider the direction of each rounding.","The estimate is ~20\\times3\\div2=30~. The exact result is 40.8.","Both factors have rounded down and the divisor stayed fixed, so the estimate is too low.",["The estimate is exact","The estimate is too high","The estimate is too low"]);
ask("A repeating result","Evaluate ~(11+8)\\div7~ to two decimal places.","keypad",[11,8,7],2.71,
  "Add first, and read at least three decimal digits.","The quotient is ~19\\div7=2.714285\\ldots~.","The third decimal digit is 4, so the result rounds to 2.71.");

// 131–145. Decide where grouping belongs in a new situation.
section("Choose a calculation",arithmetic,5,[131,140],"Build an expression from a situation and justify a decision.",
  ["Pay once or each time?","A shared booking fee of $9 and three tickets at $7 cost ~9+3\\times7=30~ dollars. Per person that is ~30\\div3=10~ dollars."]);
ask("Two travel offers","For six rides, card A costs $5 once plus $3 per ride. Card B costs $4 per ride with no fee. How many dollars does the cheaper option save?","priority",[5,3,6,0],1,
  "Find the total cost of each card over all six rides.","A costs ~5+3\\times6=23~ dollars. B costs ~4\\times6=24~ dollars.","A saves ~24-23=1~ dollar.");
ask("A packing choice","Would you rather receive five packs of 12 tokens plus 7 loose tokens, or seven packs of 10? Choose the larger amount.","priority",[7,12,5,0],"Seven packs of 10",
  "The seven loose tokens belong to the whole order.","The first offer gives ~5\\times12+7=67~ tokens.","The other gives 70, which is 3 more.",["Five packs plus seven","Seven packs of 10","Equal amounts"]);
ask("Price per pair","A $12 discount is applied to a purchase of five identical pairs at $18 per pair. How much is paid per pair on average, in dollars?","priority",[-12,18,5,0],15.6,
  "Subtract the discount once from the total.","The discounted total is ~5\\times18-12=78~ dollars.","Share this among five pairs to obtain ~78\\div5=15.6~ dollars.");
ask("A shared rental","Two groups pay $42 and $30 towards the same hire. There are 9 people in total. How much does each person pay in dollars if they share equally?","keypad",[42,30,9],8,
  "Combine the contributions before dividing.","Total hire is ~42+30=72~ dollars.","The equal share is ~72\\div9=8~ dollars.");
ask("Replace a missing bracket","A theatre has 16 full rows. Each row has 10 seats and 2 extra stools. Choose the correct expression for capacity.","priority",[10,2,16,0],"~(10+2)\\times16~",
  "Both kinds of seating occur in every row.","Each row holds 12 people.","Multiply the entire sum by 16 to obtain 192 places.",["~10+2\\times16~","~(10+2)\\times16~","~10\\times16+2~"]);
ask("Water supply","A tank contains 54 litres. Each of 6 containers takes 7 litres from the tank. How many litres remain?","priority",[54,7,6,1],12,
  "Calculate the total volume removed.","Six containers take ~6\\times7=42~ litres.","The tank now holds ~54-42=12~ litres.");
ask("An exact share","Each of eight bags contains ~1\\frac38~ kg of seed. After using 2 kg, how many kilograms are left?","fractionMix",[1,3,8,8],9,
  "Multiply the entire mixed number by the number of bags.","The mass is ~8\\times\\frac{11}{8}=11~ kg.","After using 2 kg the remaining mass is 9 kg.");
ask("A scoring rule","A team gains 4 points per win and loses 3 per defeat. It wins 7 games and loses 5. What is its final score if it began on zero?","priority",[28,3,5,1],13,
  "Treat the wins and defeats as separate products.","The gains are ~4\\times7=28~ and the losses are ~3\\times5=15~.","The net score is ~28-15=13~.");
ask("How many vans?","There are 31 players and 8 coaches. A van takes 6 passengers. What is the minimum number of vans for everyone to travel at once?","keypad",[31,8,6],7,
  "The quotient is the number of full van loads, including a possible fraction.","There are 39 passengers. Dividing by 6 gives 6.5.","Six vans take only 36. A seventh van is needed for the remaining three passengers.");
ask("A choice of discounts","Four lamps cost $19 each. A shop offers $6 off each lamp or $20 off the whole order. How much more does the better offer save, in dollars?","priority",[19,6,4,1],4,
  "Does the offer apply to the group or to each lamp?","Four separate discounts save ~4\\times6=24~ dollars. The single discount saves $20.","The first offer saves an extra ~24-20=4~ dollars.");
ask("Split two batches","Two ovens make 36 and 24 rolls. Three trays are set aside from a supply of 8 empty trays. The rolls are divided equally among the remaining trays. How many rolls go on each?","fractionBar",[36,24,8,3],12,
  "Combine the batches. Count the trays available.","There are ~36+24=60~ rolls and ~8-3=5~ available trays.","The calculation is ~60\\div5=12~ rolls per tray.");
ask("Trip average","A cyclist travels 24 km in 2 hours and 36 km in 3 hours. Find the average speed for the whole ride, in kilometres per hour.","keypad",[24,36,5],12,
  "Divide total distance by total time.","The total distance is 60 km and the time is 5 h.","The average speed is ~60\\div5=12~ kilometres per hour.");
ask("An area comparison","Two squares have sides 7 cm and 4 cm. How much greater is the area of the larger square in square centimetres?","rootSpan",[4,3],33,
  "Square both lengths before subtracting.","The areas are ~7^2=49~ and ~4^2=16~ square centimetres.","The difference is ~49-16=33~ square centimetres.");
ask("Same total?","A customer buys 12 packs for $3 each and pays a single fee of $4. Another buys 4 packs for $9 each with the same fee. Which order costs less?","priority",[4,3,12,0],"They cost the same",
  "Compare the two products before adding the fees.","Both orders have a product cost of $36.","Both totals are ~36+4=40~ dollars.",["First order","Second order","They cost the same"]);
ask("Maximum full boxes","Two shelves hold 29 and 34 tins. Each box takes 8 tins. Give the greatest number of full boxes, then the number of tins left over.","keypad",[29,34,8],[7,7],
  "Find the total. Only complete groups count as full boxes.","There are 63 tins. Seven groups of 8 use 56 tins.","The remaining ~63-56=7~ tins cannot fill another box.","ordered");

section("Exit check",arithmetic,6,[146,147,148],"Defend the order of operations without a worked example.");
ask("Exit · Follow the signs","Calculate ~26-18\\div3\\times4~.","equalRank",[18,3,4,0],2,
  "The division and multiplication are tied. Subtract last.","The middle term is ~18\\div3\\times4=6\\times4=24~.","Now ~26-24=2~.");
ask("Exit · A horizontal bar","Evaluate ~\\frac{6^2+4}{12-7}~.","fractionBar",[36,4,12,7],8,
  "Find the numerator and denominator separately.","The numerator is ~36+4=40~. The denominator is ~12-7=5~.","The result is ~40\\div5=8~.");
ask("Exit · Check the display","Five people share the cost of 21 lamps at $4.95 each. Estimate one share using one significant figure for each input, then calculate the exact share. Enter both amounts in dollars, estimate first.","shopEstimate",[21,4.95,5],[20,20.79],
  "Multiply before sharing. Use the original values for the second answer.","Estimate with ~20\\times5\\div5=20~ dollars.","The bill is $103.95. Each share is ~103.95\\div5=20.79~ dollars, close to the estimate.","ordered");

export const orderDeck=assemble(course[5],groups,cards,{model:"priority",seed:[10,5,2,0]},{
  hook:"How can two people use the same three numbers and the same signs but get 20 and 30?",
  objective:"Read the grouping of a calculation, change it deliberately and use an estimate to check a calculator entry.",
  success:"I can justify the first operation, check a grouping by substitution and explain a surprising display.",
  codes:"C1.6 / E1.6 · C1.3 / E1.3 · C1.9 / E1.9",
  homework:"Use exactly four copies of 4 and the four operations with brackets. Find ways to make 1 to 9 and 12. Draw two different trees that give the same value. Explain one grouping that cannot be evaluated.",
  examples,
  notes:[
    ["Find the groups","Start with the innermost brackets. The top and bottom of a fraction and everything under a root each form a group."],
    ["Resolve a tie","After brackets, work out indices and roots. Multiply and divide from left to right. Then add and subtract from left to right. For example ~12\\div3\\times2=8~."],
    ["Keep signs attached","A negative sign inside the base is raised to the power. Compare ~(-4)^2=16~ with ~-4^2=-16~."],
    ["A mixed number","In ~2\\frac13~ the whole and fraction form one number. You may replace it with ~\\frac73~ before calculating."],
    ["Check an entry","Translate fraction bars into brackets in a one-line entry. Check the complete denominator is non-zero. Reverse a calculation to test a missing value."],
    ["Estimate first","Approximate each factor by an easy number, then calculate again with the original values. Keep full precision until the last step. Check units and whether the question requires whole items."]
  ]
});
