import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-expressions";

section("Multiply both parts",reader,9,[1,2,4,6,8],"Expand a bracket one term at a time. Test a proposed answer and correct an omitted product.",
  ["Three equal groups","Three bundles each contain ~4x+5~ counters. Three copies of the variable part give ~12x~. Three copies of the fixed part give 15. Therefore ~3(4x+5)=12x+15~."]);
ask("Which one is different?","Three expressions are equal for every value of x. Which one is different?","s7Audit",[4,2,3,8,3,1],"8x + 3",
  "Compare the fixed amounts as well as the multiples of x.","Four groups of ~2x+3~ contain ~8x+12~.","The expression ~8x+3~ is short by nine for every input.",["4(2x + 3)","8x + 12","8x + 3","4 × 2x + 4 × 3"]);
ask("Two identical trays","Expand ~2(5x+7)~. Write the answer without brackets.","s7Boxes",[2,5,7,0],"10x+14",
  "Each tray has a fixed part as well as a variable part.","Two times five x gives ten x.","Two times seven is fourteen. Together they give ~10x+14~.","collected");
ask("The invisible one","Write ~9(x-4)~ without brackets.","s7Boxes",[9,1,-4,0],"9x-36",
  "The coefficient of x inside the bracket is one.","Nine copies of x give ~9x~.","The fixed part is nine lots of −4, giving ~9x-36~.","collected");
ask("Fix a line of working","A pupil writes ~5(3x-2)=15x-2~. Give the correct expanded right side.","s7Audit",[5,3,-2,15,-2,2],"15x-10",
  "Check the prediction when x is zero.","The variable product is correct. The constant must also be multiplied by five.","Five times −2 gives −10. The corrected expansion is ~15x-10~.","collected");
const term=(a:number,p:number)=>(p?((a===1?"":a===-1?"-":String(a))+"x"+(p===1?"":"^"+p)):String(a));
function expand(title:string,k:number,p:number,a:number,q:number,b:number){
  const outside=term(k,p),part=term(a,q)+(b>0?"+":"")+b,first=term(k*a,p+q),last=term(k*b,p);
  const answer=first+(k*b>0?"+":"")+last;
  ask(title,"Expand ~"+outside+"("+part+")~. Write the products without brackets and collect like terms.",
    "s8Products",[k,p,a,q,b,0,0],answer,
    p?"Multiply the numbers and count the x factors in each product separately.":"The same outside number multiplies both signed terms.",
    "The first product is ~"+outside+"\\times("+term(a,q)+")="+first+"~.",
    "The second product is ~"+last+"~ because ~"+k+"\\times("+b+")="+k*b+"~. The expansion is ~"+answer+"~.","collected");
}
expand("Multiply six groups",6,0,4,1,3);
expand("Include the signed constant",7,0,2,1,-5);
expand("A negative term first",4,0,-3,1,8);
expand("Two negative terms inside",3,0,-5,1,-7);

section("Collect after expanding",reader,8,[9,11,14,16],"Combine like terms only after each multiplication. Verify a correction using a second input.",
  ["From brackets to a sum","In ~5+2(3x-4)~, distribute two first. This gives ~5+6x-8~. Combine the two constants to get ~6x-3~."]);
ask("A fixed amount outside","Expand and simplify ~6+3(2x-5)~.","s7Boxes",[3,2,-5,0],"6x-9",
  "Keep the first six outside the multiplication.","The bracket contributes ~6x-15~.","Adding six gives ~6x-9~.","collected");
ask("Collect the extra copies","Expand and simplify ~4x+5(2x+3)~.","s7Boxes",[5,2,3,0],"14x+15",
  "Expand only the bracketed part.","Five groups give ~10x+15~.","The other four copies give ~14x+15~.","collected");
ask("A constant cancels","Expand and simplify ~4(3x+2)-8~.","s7Boxes",[4,3,2,0],"12x",
  "Look for opposite constants after expanding.","The product gives ~12x+8~.","Removing eight leaves ~12x~.","collected");
ask("Two groups together","Expand and simplify ~3(x+7)+2(x-5)~.","exRows",[3,1,7,2,1,-5,1],"5x+11",
  "Work on the groups separately.","The products give ~3x+21+2x-10~.","Five x terms and eleven units give ~5x+11~.","collected");
ask("A change in the x total","Expand and simplify ~2(4x-3)+3(1-2x)~.","exRows",[2,4,-3,3,-2,1,1],"2x-3",
  "Keep the minus sign with the second x term.","The two groups give ~8x-6+3-6x~.","Combining the x terms gives ~2x~ and the constants give −3.","collected");
ask("Keep the square distinct","Expand ~5(2x^2+7)~.","s8Products",[5,0,2,2,7,0,0],"10x^2+35",
  "The outside factor has no x.","The first term becomes ~10x^2~. Its exponent stays two.","The second term becomes 35. The result is ~10x^2+35~.","collected");
ask("A square and a linear term","Expand and simplify ~2(3x^2-4)+5x~.","s8Products",[2,0,3,2,-4,0,0],"6x^2+5x-8",
  "A copy of x cannot be collected with its square.","The bracket gives ~6x^2-8~.","Adding the linear term gives ~6x^2+5x-8~.","collected");
ask("Test at zero","A learner compares ~6(2x-3)~ with ~12x-3~. Find both values at ~x=0~, in order.","s7Audit",[6,2,-3,12,-3,0],[-18,-3],
  "This input removes the variable part.","The first value is six times −3, or −18.","The second is −3. A single difference rules out equivalence.","ordered");

section("A letter outside",reader,12,[17,19,21,23,26,28,30],"Multiply each term by a monomial. Count copies of x and distinguish coefficients from indices.",
  ["Two separate jobs","In ~2x(3x+4)~, the first coefficients give six and the two x factors give ~x^2~. The second product contains only one x. The result is ~6x^2+8x~."]);
expand("One copy outside",1,1,1,1,6);
expand("A subtraction in the second term",1,1,4,1,-9);
expand("Scale a pair of terms",3,1,2,1,5);
expand("Keep the second x",4,1,3,1,-1);
expand("Change the sign of one term",2,1,-3,1,7);
expand("Common factor of five x",5,1,1,1,-4);
expand("One times a square",1,1,1,2,8);
expand("Separate the cube and the linear term",2,1,3,2,-5);
expand("A negative square term",3,1,-2,2,1);
expand("A square outside",1,2,1,1,-3);
expand("Double the square factor",2,2,3,1,7);
expand("A cube and a square",4,2,2,1,-5);
expand("Reverse the first sign",5,2,-1,1,6);
expand("Two negative coefficients inside",3,2,-4,1,-2);

section("Investigate two forms",reader,8,[31,32,34,36],"Separate a numerical check from a general argument and identify which factor has been lost.",
  ["A misleading check","At ~x=1~, both ~x(x+6)~ and ~x^2+6~ give seven. At ~x=2~, the first gives 16 and the second ten. The second product must be ~6x~ because every term is multiplied by x."]);
ask("A counterexample","Evaluate ~2x(x+3)~ and ~2x^2+6~ at ~x=4~ in order.","s8Products",[2,1,1,1,3,0,0],[56,38],
  "Use the same input on both sides.","The first expression becomes eight times seven, or 56.","The second gives 32 plus six, or 38. The proposed expansion lost a factor of x.","ordered");
ask("Which power?","Which is the correct first term when ~3x^2(4x-1)~ is expanded?","s8Products",[3,2,4,1,-1,0,0],"12x³",
  "Multiply three by four and count the x factors.","There are two x factors outside and one inside.","The first term is ~12x^3~.",["7x³","12x²","12x³"]);
ask("Find the missing letter","In ~5x(2x+3)=10x^2+15~, which correction makes the equality true for all x?","s8Products",[5,1,2,1,3,0,0],"Replace 15 by 15x",
  "Follow the path to the second product.","The second term comes from multiplying three by all of ~5x~.","The correct second product is ~15x~.",["Replace 15 by 15x","Replace 10 by 7","Replace x² by x"]);
ask("Combine the squares","Expand and simplify ~3x(x+2)+2x^2~.","s8Products",[3,1,1,1,2,0,0],"5x^2+6x",
  "First make the two products.","Expansion gives ~3x^2+6x+2x^2~.","There are five copies of ~x^2~ and six of ~x~.","collected");
ask("Cancel a linear term","Expand and simplify ~2x(3x-5)+10x~.","s8Products",[2,1,3,1,-5,0,0],"6x^2",
  "Look for equal and opposite terms.","The product gives ~6x^2-10x~.","The extra ~10x~ cancels the linear term, leaving ~6x^2~.","collected");
ask("Cancel the cubes","Expand and simplify ~4x^2(2x+3)-8x^3~.","s8Products",[4,2,2,1,3,0,0],"12x^2",
  "Multiply by the square outside.","The first product gives ~8x^3~ and the second gives ~12x^2~.","The cube terms sum to zero. Only ~12x^2~ remains.","collected");
ask("Different powers survive","Expand and simplify ~x(5x^2+2)+3x~.","s8Products",[1,1,5,2,2,0,0],"5x^3+5x",
  "The extra linear term joins the second product.","The bracket gives ~5x^3+2x~.","The two linear terms add to ~5x~. The cube stays separate.","collected");

section("A minus before a bracket",reader,10,[38,39,41,42,44,45],"Read subtraction of a whole bracket as multiplication by −1. Track both signs before collecting.",
  ["Subtract the group","~10x-(4x-7)=10x-4x+7=6x+7~. Subtracting a negative amount adds its opposite."]);
ask("Choose the correct signs","Which expression is equivalent to ~-(3x-8)~?","s7Boxes",[-1,3,-8,0],"−3x + 8",
  "The multiplier is −1.","The product with three x is negative three x.","The product with −8 is positive eight.",["−3x − 8","3x + 8","−3x + 8"]);
ask("Reverse both signs","Expand ~-(7x+4)~.","s7Audit",[-1,7,4,-7,4,2],"-7x-4",
  "Negate both parts of the sum.","Multiplying by −1 gives ~-7x~ first.","The second term is −4. Write ~-7x-4~.","collected");
ask("Two negatives inside","Expand ~-(-6x-9)~.","s7Audit",[-1,-6,-9,6,-9,0],"6x+9",
  "The outside negative changes each inside sign.","The opposite of ~-6x~ is ~6x~.","The opposite of −9 is 9, giving ~6x+9~.","collected");
ask("Find a sign error","At ~x=3~, calculate ~-2(4x-5)~ and the proposed expansion ~-8x-10~ in order.","s7Audit",[-2,4,-5,-8,-10,3],[-14,-34],
  "Complete the bracket first for the original.","The original gives ~-2(12-5)=-14~.","The proposed form gives ~-24-10=-34~. The constant should be positive ten.","ordered");
expand("Negative multiplier",-3,0,5,1,-4);
expand("First term inside is negative",-4,0,-2,1,7);
expand("A negative variable factor",-2,1,3,1,-6);
expand("Two signs and a square",-3,1,-2,2,5);

section("Improve a solution",reader,7,[46,47,49,50],"Identify the exact faulty step and repair it. Explain why one substitution may miss an error.",
  ["Check at two values","The expressions ~2(x+4)~ and ~2x+8~ agree because the two multiplies both terms. An arithmetic example illustrates the rule. An expansion explains why every input works."]);
ask("Diagnose the mistake","Someone writes ~9x-2(x+4)=7x+8~. What went wrong?","exRows",[9,1,0,-2,1,4,2],"The constant should be −8",
  "Include the minus in the factor −2.","The products are ~-2x~ and −8.","The correct result is ~7x-8~.",["The first term should be 11x","The constant should be −8","The answer needs a square"]);
ask("Repair the expansion","Expand and simplify ~5(2x+1)-3(x-4)~.","exRows",[5,2,1,-3,1,-4,1],"7x+17",
  "Use negative three as the second multiplier.","Expansion gives ~10x+5-3x+12~.","The x terms give seven x and the constants make seventeen.","collected");
ask("Does one check prove it?","At ~x=0~, both ~4(3x-1)~ and ~3x-4~ give −4. What is the best conclusion?","s7Audit",[4,3,-1,3,-4,0],"They agree at zero but their x coefficients differ",
  "Inspect the multipliers of x.","The correct coefficient in the expansion is twelve.","Zero hides the difference between three and twelve as coefficients.",["They are identical","They agree at zero but their x coefficients differ","They never agree"]);
ask("Select a decisive test","Which input disproves ~x(x-2)=x^2-2~?","s8Products",[1,1,1,1,-2,0,0],"x = 3",
  "A decisive input has to produce different values.","At one both expressions give −1. At three the first gives three and the second gives seven.","Three is a counterexample.",["x = 1","x = 3","No input can disprove it"]);
ask("Explain a general method","Why must the x in ~x(2x+9)~ multiply the nine as well?","s8Products",[1,1,2,1,9,0,0],"The multiplier applies to the whole sum",
  "View the bracket as one quantity made of two terms.","The distributive law applies the multiplier to each term.","Both ~2x^2~ and ~9x~ are needed.",["The multiplier applies to the whole sum","Nine is always a square","Multiplication comes before every bracket"]);

section("Exit · follow both paths",reader,6,[51,52,53],"Show the two products, collect only like terms and give a counterexample.");
ask("Exit · include the power","Expand ~3x^2(2x-7)~.","s8Products",[3,2,2,1,-7,0,0],"6x^3-21x^2",
  "The variable term supplies one more x.","The first term is ~6x^3~.","The second is ~-21x^2~, giving ~6x^3-21x^2~.","collected");
ask("Exit · remove the bracket","Simplify ~8x-(5x-11)~.","s7Boxes",[-1,5,-11,0],"3x+11",
  "Subtract every term in the bracket.","The expression becomes ~8x-5x+11~.","Combining gives ~3x+11~.","collected");
ask("Exit · test at two","For ~x=2~, give ~4x(x+1)~ and ~4x^2+4~ in order.","s8Products",[4,1,1,1,1,0,0],[24,20],
  "The expansion needs a second product with x.","The bracketed expression gives eight times three, or 24.","The proposed answer gives sixteen plus four, or 20. The missing factor is x.","ordered");

export const expandTermsDeck=assemble(lowerLessons[95],groups,cards,{model:"s8Products",seed:[3,1,2,1,-4,0,0]},{
  hook:"A pupil checked an expansion at one and got a match. Can the answer still be wrong? Choose an input that tests the missing factor.",
  objective:"Apply the distributive law to signed numbers, variables and powers, collect like terms and improve an incorrect argument.",
  success:"I can show each product, justify the index on a variable and use a counterexample to identify a faulty line.",
  codes:"8Ae.03 · TWM.07 · TWM.08",
  homework:"Create a bracket with a negative term and a multiplier containing x. Write one correct expansion and one which fails at x = 2 but agrees at x = 1. Explain the mistake and how to repair it.",
  examples,notes:[
    ["Distribute","Every term inside is multiplied by the whole outside factor."],
    ["Signs","A minus before a bracket changes every sign inside."],
    ["Products","Multiply the numbers. Add indices for like bases in a product."],
    ["Collect","Add coefficients only when the letter parts and powers match."],
    ["Evidence","A single mismatch disproves an identity. Expanding both forms can show why they always agree."]
  ]
});
