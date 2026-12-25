import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-fraction-sums";

const order="lower-0862-s9-mixed-calculations",paths="s9BracketPaths",add="s7MixedTrade",take="s8Exchange";
const base=[13,6,5,8,3,4,0,0],a="~\\frac{13}{6}-\\frac58+\\frac34~",b="~\\frac{13}{6}-\\left(\\frac58+\\frac34\\right)~";
section("Subtract a group",order,16,[1,2,3,4,5,6],
  "Estimate before calculating. Addition and subtraction have equal priority, so work from left to right unless there is grouping. Subtracting a sum takes away both amounts. A common denominator lets us work in equal-sized parts.",
  ["Two orders for the same three quantities","Compare ~2-\\frac13+\\frac12~ with ~2-(\\frac13+\\frac12)~. The first gives (12 − 2 + 3)/6 = 13/6. The second gives (12 − 5)/6 = 7/6. The final half has changed from a gain to a loss."]);
ask("A quick estimate","Estimate "+a+" by rounding each term separately to the nearest integer.",paths,base,2,
  "13/6 lies a little above 2. Both smaller fractions exceed one half.","The terms round to 2, 1 and 1.","The estimate is 2 − 1 + 1 = 2. Keep the signs attached to their terms.");
ask("One step at a time","Evaluate "+a+" as a fraction in simplest form.",paths,base,"55/24",
  "Use twenty-fourths. Begin with the subtraction.","The three numerators are 52, 15 and 18 over 24. The first difference is 37/24.","Add 18/24 to obtain 55/24, a little more than 2.","reduced");
ask("Make a prediction","Without full calculation, which is larger, "+a+" or "+b+"?",paths,base,"The expression without brackets",
  "Consider only the direction of the final move.","Both expressions start with 13/6 and remove 5/8. The first then adds 3/4 but the second removes it.","Adding a positive amount gives the larger answer. Addition has no automatic priority over subtraction.",["The expression without brackets","The expression with brackets","They are equal"]);
ask("Subtract both parts","Now work out "+b+" in simplest form.",paths,[13,6,5,8,3,4,1,0],"19/24",
  "Find the amount inside the brackets first.","In twenty-fourths the sum inside is 15/24 + 18/24 = 33/24.","Subtract the whole group to obtain 52/24 − 33/24 = 19/24. This is below 1.","reduced");
ask("Measure the change","Find the positive gap between the values of "+a+" and "+b+" as a simplified fraction.",paths,[13,6,5,8,3,4,1,0],"3/2",
  "Changing +3/4 into −3/4 changes the answer by two copies of 3/4.","Their difference is (55 − 19)/24 = 36/24.","This reduces to 3/2, exactly twice 3/4.","reduced");
ask("Move past zero","Replace 5/8 by 13/8 in both expressions. Which result is now negative?",paths,[13,6,13,8,3,4,1,0],"Only the grouped result",
  "Compare the initial amount with the amount removed.","Without brackets the result is (52 − 39 + 18)/24 = 31/24. With brackets it is (52 − 39 − 18)/24 = −5/24.","Only subtracting the entire sum moves past zero.",["Both results","Only the grouped result","Only the ungrouped result","Neither result"]);

section("Two forms for each answer",reader,22,[7,8,9,10,12,14,15,17],
  "Convert mixed numbers into improper fractions when that makes the calculation clearer. Divide the final numerator by the denominator to find the whole part and the remainder. Changing form must preserve the exact value.",
  ["Cross a whole","~4\\frac14-1\\frac23=\\frac{51}{12}-\\frac{20}{12}=\\frac{31}{12}~. Since 31 = 2 × 12 + 7, the result is ~2\\frac7{12}~. Adding back ~1\\frac23~ recovers the original number."]);
function forms(title:string,expression:string,model:typeof paths|typeof add|typeof take,seed:number[],num:number,den:number,estimate:string,work:string){
  const whole=Math.floor(num/den),part=num%den;
  ask(title+" · improper","Calculate "+expression+". Give a simplified improper fraction.",model,seed,num+"/"+den,
    estimate,work,"The simplified result is "+num+"/"+den+". Check this against your estimate.","reduced");
  ask(title+" · mixed","Express the result of "+expression+" as a mixed number. Enter the whole part, numerator and denominator in that order, with the fraction simplified.",model,seed,[whole,part,den],
    "Use division with remainder after simplifying.",work,"Since "+num+" = "+whole+" × "+den+" + "+part+", the mixed number is ~"+whole+"\\frac{"+part+"}{"+den+"}~.","ordered");
}
forms("Combine two lengths","~2\\frac35+1\\frac7{10}~",add,[2,3,5,1,7,10,0],43,10,
  "Both fractional parts exceed one half, so expect more than 4.","Use tenths. The sum is 26/10 + 17/10 = 43/10.");
forms("Exchange a whole","~5\\frac16-1\\frac34~",take,[5,1,6,1,3,4,1],41,12,
  "Expect a little over 3. Use twelfths.","The difference is 62/12 − 21/12 = 41/12. In mixed form you can first exchange one whole for twelve twelfths.");
forms("A close sum","~\\frac{17}{8}+\\frac{11}{12}~",add,[2,1,8,0,11,12,0],73,24,
  "The first term is just above 2 and the second is just below 1.","The sum is 51/24 + 22/24 = 73/24, one twenty-fourth above 3.");
forms("A difference near three","~\\frac{29}{6}-\\frac95~",take,[4,5,6,1,4,5,1],91,30,
  "Subtract a little less than 2 from a little less than 5.","Using thirtieths gives 145/30 − 54/30 = 91/30.");
forms("A final gain","~\\frac{25}{6}-\\frac78+\\frac23~",paths,[25,6,7,8,2,3,0,0],95,24,
  "Expect a result close to 4.","Use twenty-fourths and move left to right. The result is (100 − 21 + 16)/24 = 95/24.");
forms("A final loss","~\\frac{25}{6}-(\\frac78+\\frac23)~",paths,[25,6,7,8,2,3,1,0],21,8,
  "The total removed is close to one and a half.","Take away 21/24 and 16/24 from 100/24. The result 63/24 simplifies to 21/8.");

const stock="A pottery studio has ~5\\frac14~ litres of glaze. It uses ~1\\frac23~ litres in the morning and ~\\frac78~ litre after lunch. ";
section("Account for the glaze",reader,13,[19,20,21,22],
  "Sketch a running total. Count a delivery as a gain and each use as a loss. If you calculate the total used first, put it in brackets before subtracting. Keep the same unit and leave rounding until the end.",
  ["Read a balance backwards","A tank ends with ~2\\frac15~ litres after a 3/4 litre delivery. Before the delivery it held ~44/20-15/20=29/20~ litres. Check by adding the delivery back."]);
ask("Both sessions",stock+"How many litres are used altogether? Give a simplified fraction.",add,[1,2,3,0,7,8,0],"61/24",
  "Add the two amounts used. The initial stock is not part of this sum.","Convert 5/3 and 7/8 to 40/24 and 21/24.","The total used is 61/24 litres, a little more than two and a half litres.","reduced");
ask("After lunch",stock+"How many litres remain after both sessions? Give a simplified fraction.",paths,[21,4,5,3,7,8,1,0],"65/24",
  "Subtract both quantities as a group.","Initial stock is 126/24 litres. The amount used is (40 + 21)/24 litres.","There are 65/24 litres left. Adding back the 61/24 used gives 126/24.","reduced");
ask("A delivery",stock+"A delivery then adds 3/5 litre. How many litres are now available? Give a simplified fraction.",paths,[65,24,0,1,3,5,0,0],"397/120",
  "First find the balance after both uses. The delivery increases that balance.","The balance is 21/4 − (5/3 + 7/8) = 65/24 litres. Write it as 325/120 litres.","Add 72/120 litres to obtain 397/120 litres.","reduced");
ask("Enough for a new order",stock+"After a delivery of 3/5 litre the studio needs ~3\\frac12~ litres for a new order. How many millilitres must it buy at minimum if it can buy only whole millilitres?",paths,[7,2,65,24,3,5,1,0],192,
  "Find the exact shortage in litres, then use 1000 millilitres per litre.","The available quantity is 65/24 + 3/5 = 397/120 litres. The shortage is 420/120 − 397/120 = 23/120 litre.","That is ~191\\frac23~ millilitres. Round up to 192 millilitres because 191 would leave a shortfall.");

section("Exit check",order,9,[23,24,25],
  "Give a sensible estimate, choose an efficient order and check the sign. Use an inverse operation to verify a difference.");
ask("Exit · Mix the forms","Use a mental strategy to evaluate ~6.25-(\\frac34+1.5)~.",paths,[25,4,3,4,3,2,1,0],4,
  "Convert 3/4 to 0.75.","The grouped sum is 0.75 + 1.5 = 2.25.","6.25 − 2.25 = 4. The 0.25 parts cancel.");
ask("Exit · An exact balance","Calculate ~7\\frac18-3\\frac56~. Give the simplified improper fraction.",take,[7,1,8,3,5,6,1],"79/24",
  "Expect a result between 3 and 4.","Use 57/8 − 23/6 = 171/24 − 92/24.","The difference is 79/24. Adding 92/24 returns 171/24.","reduced");
ask("Exit · Recover the last move","For positive C, the result of A − B + C exceeds A − (B + C) by 7/5. Find C as a simplified fraction.",paths,[3,1,1,2,1,10,1,0],"7/10",
  "Compare the final moves starting from the same A − B.","The first result is C above A − B and the second C below. Their gap is 2C.","So C is half of 7/5, giving 7/10.","reduced");
export const sumPaths9Deck=assemble(lowerLessons[207],groups,cards,{model:paths,seed:base},{
  hook:"The same three fractions can give a result above 2 or below 1. What changes when the last two terms are grouped?",
  objective:"Estimate, add and subtract proper fractions, improper fractions and mixed numbers with and without brackets.",
  success:"I can follow the signs, exchange a whole when needed and check a result in two exact forms.",
  codes:"9Nf.02 · 9Nf.04",
  homework:"Choose three positive fractions A, B and C so A − B + C is positive but A − (B + C) is negative. Estimate the results, check them exactly and change C to make the second answer zero. Share a mental calculation that mixes fractions and decimals.",
  examples,notes:[
    ["Estimate","Round the terms first and preserve the signs."],
    ["Priority","Calculate inside brackets first. Addition and subtraction then go from left to right."],
    ["Units","Use a common denominator. Add or subtract only the numerators."],
    ["Exchange","One whole is d parts of size 1/d."],
    ["Check","Add the removed amount back or compare the result with a sensible estimate."]
  ]
});
