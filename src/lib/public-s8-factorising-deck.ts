import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-expressions";

section("Reverse a multiplication",reader,8,[1,2,4,5],"Recognise a common factor and divide both terms by it. Multiply back to check.",
  ["Take out the whole factor","For ~16x+24~, the largest common number is eight. The two quotients are ~2x~ and 3, giving ~8(2x+3)~. Taking out four would leave a further common factor of two."]);
ask("Which factor is greatest?","Which is the highest common factor of the terms ~30x~ and 42?","facNumber",[30,42,0,3],6,
  "The second term contains no x.","The common positive divisors of 30 and 42 are 1, 2, 3 and 6.","The greatest is six.");
ask("Keep both quotients","Factorise ~8x+12~ fully.","facNumber",[8,12,0,2],"4(2x+3)",
  "Find the HCF of eight and twelve.","Four divides both coefficients. The quotients are two x and three.","The factorised form is ~4(2x+3)~.","factorised");
ask("Keep a negative term","Factorise ~15x-35~ fully.","facNumber",[15,35,1,3],"5(3x-7)",
  "Use the positive numerical HCF.","Divide both terms by five, keeping the negative sign.","The result is ~5(3x-7)~. Expanding gives both original terms.","factorised");
ask("The coefficient becomes one","Factorise ~9x+54~ fully.","facNumber",[9,54,0,3],"9(x+6)",
  "Try the smaller coefficient as a factor.","Nine divides 54 exactly six times.","The x term leaves one x, giving ~9(x+6)~.","factorised");
ask("A single unit remains","Factorise ~32x-8~ fully.","facNumber",[32,8,1,2],"8(4x-1)",
  "The last term does not disappear.","Eight divides the first term to leave ~4x~.","The second quotient is −1. The result is ~8(4x-1)~.","factorised");

section("Find the entries inside",reader,9,[6,8,10,13,14],"Distinguish a possible common factor from the greatest one. Check a proposed product at a chosen value.",
  ["Three numbers in order","For ~28x-42=g(ax+b)~, choose the largest positive whole number g that leaves integer coefficients. It is 14. Divide to find ~a=2~ and ~b=-3~."]);
const entries=[[18,27,9],[20,-16,4],[33,55,11],[27,-45,9],[14,49,7],[36,-24,12],[40,56,8],[48,-60,12]];
for(const [m,n,g] of entries){
  ask("Find the common factor of "+m+" and "+Math.abs(n),"Write ~"+m+"x"+(n>0?"+":"")+n+"=g(ax+b)~. Use the largest positive integer g that leaves integer coefficients. Give g, a and b in order.",
    "facNumber",[m,Math.abs(n),Number(n<0),2],[g,m/g,n/g],
    "First find the HCF of the two magnitudes. Carry the sign into b.",
    "The HCF is "+g+". The first quotient is ~"+m+"\\div"+g+"="+m/g+"~.",
    "The signed constant gives ~"+n+"\\div"+g+"="+n/g+"~. Multiply each quotient by "+g+" to check.","ordered");
}
ask("Check a factorisation","A learner writes ~18x-24=6(3x-3)~. At ~x=2~, give the value of the original and then the proposed product.","s7Audit",[6,3,-3,18,-24,2],[12,18],
  "Calculate the left and right sides separately.","The original gives 36 minus 24, or twelve.","The product gives six times three, or eighteen. The constant in the bracket should be −4.","ordered");

section("Take the highest factor",reader,10,[15,17,20,22,24,26],"Choose the largest factor even when a smaller trial also works. Check that the remaining numbers have no shared divisor above one.",
  ["Complete a partial answer","The expression ~4(6x+9)~ still contains a common three in the bracket. Taking it out gives ~12(2x+3)~. Both products expand to ~24x+36~."]);
const signed=(n:number)=>n>0?"+"+n:String(n);
const term=(n:number,p:number)=>(n<0?"-":"")+(Math.abs(n)===1&&p?"":Math.abs(n))+(p?"x"+(p>1?"^"+p:""):"");
function pair(m:number,n:number,g:number,p=0){
  const left=term(m,p+1),right=term(n,p),join=(n>0?"+":"")+right;
  const factor=term(g,p),inside=term(m/g,1)+signed(n/g),answer=factor+"("+inside+")";
  ask("Extract from "+m+"x"+(p?"^"+(p+1):"")+" and "+right,"Factorise fully ~"+left+join+"~.",
    p?"facPower":"facNumber",[m,Math.abs(n),Number(n<0),p||2],answer,
    p?"Keep the greatest numerical factor and the copies of x present in both terms.":"Find the largest number that divides both coefficients.",
    "The numerical HCF is "+g+"."+(p?" The smaller power is ~x^"+p+"~, so the common term is ~"+factor+"~.":""),
    "The quotients are ~"+term(m/g,1)+"~ and "+n/g+". This gives ~"+answer+"~.","factorised");
}
pair(12,21,3);
pair(21,-14,7);
pair(22,44,22);
pair(25,-40,5);
pair(26,39,13);
pair(28,-16,4);
pair(30,48,6);
pair(35,-50,5);
pair(36,54,18);
pair(42,-56,14);
pair(45,60,15);
pair(54,-36,18);

section("Include the shared letters",reader,10,[27,28,30,31,33,35],"Take the smallest power shared by all terms. Preserve a copy of one where a term equals the shared factor.",
  ["Match each copy","In ~12x^3+20x^2~, both terms contain two copies of x. The numerical HCF is four, so the full common factor is ~4x^2~. The result is ~4x^2(3x+5)~."]);
ask("Powers in common","For ~24x^3~ and ~18x^2~, give the positive numerical coefficient in their HCF and then the exponent of x in that HCF.","facPower",[24,18,0,2],[6,2],
  "Match the coefficient and letter parts independently.","The greatest number in common is six.","The smaller power of x is two. The factor is ~6x^2~.","ordered");
pair(10,15,5,1);
pair(16,-24,8,1);
pair(15,35,5,2);
ask("What is missing?","A proposed answer for ~21x^3-14x^2~ is ~7x(3x^2-2x)~. What should still be taken out of the bracket?","facPower",[21,14,1,2],"One more x",
  "Compare the letter parts inside the bracket.","Both terms still contain x.","Taking it out gives ~7x^2(3x-2)~.",["One more x","Another seven","Nothing"]);
pair(9,12,3,2);
pair(8,-8,8,1);
pair(17,34,17,1);
pair(27,-36,9,2);
pair(14,35,7,1);
pair(40,-32,8,2);

section("All three must divide",reader,10,[38,39,41,43,45],"Use the third term to challenge a trial factor. Check the complete bracket by multiplying each term back.",
  ["A third coefficient","For ~18x^2+24x+15~, the first two numbers share six but fifteen does not. Three divides them all. The result is ~3(6x^2+8x+5)~."]);
const triples=[[6,9,12,0,3],[12,-18,30,0,6],[20,30,15,0,5],[14,-21,35,0,7],
  [6,10,14,1,2],[15,-20,25,1,5],[24,16,12,1,4],[18,-27,45,1,9]];
for(const [a,b,c,p,g] of triples){
  const source=term(a,2+p)+(b>0?"+":"")+term(b,1+p)+"+"+term(c,p);
  const inside=term(a/g,2)+(b>0?"+":"")+term(b/g,1)+signed(c/g),outside=term(g,p),answer=outside+"("+inside+")";
  ask("Test "+a+", "+b+" and "+c,"Take out the highest common factor of the three terms in ~"+source+"~. Write the full product.",
    "s8ThreeTerms",[a,b,c,p,2,0],answer,
    "Compare all three coefficients, then check the smallest power of x.",
    "The numerical HCF is "+g+"."+(p?" Every term has at least one x, so take out ~"+outside+"~.":" The last term is a number, so x cannot come out."),
    "Dividing term by term leaves ~"+inside+"~. The product is ~"+answer+"~.","factorised");
}

section("Check and improve",reader,8,[46,48,49,51,53],"Explain whether an answer is equivalent and fully factorised. Use a known side to recover a missing length.",
  ["An area check","A rectangle has area ~8x^2+12x~ square units and width ~4x~ units for positive x. Factorise the area as ~4x(2x+3)~. The other side is ~2x+3~ units."]);
ask("Equivalent yet unfinished","Why is ~3(8x+12)~ an incomplete factorisation of ~24x+36~?","facNumber",[24,36,0,3],"Four still divides both terms inside",
  "Check the numbers inside, even when the expansion matches.","Eight and twelve have common factor four.","Taking it out produces ~12(2x+3)~.",["Four still divides both terms inside","The product expands to 24x + 12","One x should be outside"]);
ask("Improve a classmate's answer","Rewrite ~2x(9x-15)~ as a fully factorised product.","facPower",[18,30,1,1],"6x(3x-5)",
  "Look for a common number in the bracket.","Both terms inside divide by three.","Multiply the existing outside factor by three to obtain ~6x(3x-5)~.","factorised");
ask("Recover a length","For positive x a rectangle has area ~15x^2+25x~ square metres and width ~5x~ metres. Write its length in metres.","s8Products",[5,1,3,1,5,0,1],"3x+5",
  "Read the model backwards from the two products.","The area factorises to ~5x(3x+5)~.","Removing the width leaves a length of ~3x+5~ metres.","expression");
ask("Which product is complete?","Which form extracts the full common factor of ~12x^3+16x^2~?","facPower",[12,16,0,2],"4x²(3x + 4)",
  "Remove all the shared powers of x.","Four divides the numbers and both terms contain two copies of x.","This gives ~4x^2(3x+4)~.",["4x(3x² + 4x)","4x²(3x + 4)","2x²(6x + 8)"]);
ask("A lost sign","A pupil factorises ~18x^2-12x~ as ~6x(3x+2)~. What change is needed?","s8Products",[6,1,3,1,-2,0,1],"Change +2 to −2",
  "Expand the second product.","The suggested constant gives positive twelve x.","The required negative term needs −2.",["Change +2 to −2","Replace 6x by 6","Replace 3x by 3"]);
ask("Challenge a third term","For ~24x^2+36x+18~, which of 4, 6 or 12 is the greatest number that can be taken outside?","s8ThreeTerms",[24,36,18,0,12,0],6,
  "Use eighteen to test the factor suggested by the first two terms.","Twelve divides 24 and 36 but leaves a remainder for 18.","All three divide by six, and the remaining coefficients are 4, 6 and 3 with no greater common factor.");
ask("Choose a useful check","Which method establishes that a proposed factorisation equals the original expression for every x?","s8Products",[5,1,3,1,2,0,1],"Expand the product and compare every coefficient",
  "Checking one chosen value may miss a mistake.","Expanding restores every term for all values of the variable.","Compare coefficients, including the constant, to check exact equality.",["Test only zero","Test only one","Expand the product and compare every coefficient"]);
ask("Find the other dimension","A rectangular display has area ~28x^2-21x~ square units and length ~7x~ units, where ~x>1~. Give its width.","s8Products",[7,1,4,1,-3,0,1],"4x-3",
  "The length is a factor of both terms.","Divide the area terms by seven x. They give four x and −3.","The width is ~4x-3~ units. Multiplication restores the area.","expression");

section("Exit · no factor left",reader,5,[54,55,56],"Give complete products and check the remaining common factors.");
ask("Exit · signed constant","Factorise ~42x-30~ fully.","facNumber",[42,30,1,2],"6(7x-5)",
  "Check the HCF of 42 and 30.","Six divides both, leaving seven and negative five.","The full factorisation is ~6(7x-5)~.","factorised");
ask("Exit · keep the shared square","Factorise ~24x^3+42x^2~ fully.","facPower",[24,42,0,2],"6x^2(4x+7)",
  "Check the smaller exponent.","The terms share six and two copies of x.","Dividing by ~6x^2~ gives ~4x+7~, so the product is ~6x^2(4x+7)~.","factorised");
ask("Exit · three terms","Take the highest common factor out of ~12x^3-8x^2+20x~ and give the product.","s8ThreeTerms",[12,-8,20,1,2,0],"4x(3x^2-2x+5)",
  "Match the smallest power and the greatest numerical divisor.","All coefficients divide by four and every term contains x.","Extract ~4x~ to leave ~3x^2-2x+5~.","factorised");

export const commonTermsDeck=assemble(lowerLessons[96],groups,cards,{model:"facNumber",seed:[18,30,0,3]},{
  hook:"If a product expands correctly, could its factorisation still need work? Find a common factor hidden inside a bracket.",
  objective:"Reverse distribution, take out the highest common number and letter factor, and use the result to model missing lengths.",
  success:"I can distinguish equivalence from completeness, factorise three terms and use expansion to justify a correction.",
  codes:"8Ae.03 · 8Ae.02 · TWM.07 · TWM.08",
  homework:"Start with a product of a monomial and three terms. Expand it. Give a partner a partial factorisation, ask what is left inside and check the improved product by expansion.",
  examples,notes:[
    ["Numbers","The positive numerical HCF divides every coefficient."],
    ["Shared letters","For each shared letter take the smallest power present in every term."],
    ["Divide","Preserve signs. A term equal to the outside factor leaves one in the bracket."],
    ["Check","Expand to test equivalence, then check for another common factor inside."],
    ["Measure","Divide a rectangular area by a known non-zero side to recover the other side."]
  ]
});
