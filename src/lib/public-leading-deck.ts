import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {combine,unitTerm} from "./public-simplifying-tools";
import type {LeadingModel} from "./public-leading-tools";

const {groups,cards,examples,section,ask}=lessonCards<LeadingModel>();
const factor="manipulation-quadratic-cubic-factors",group="manipulation-grouping-identities",common="manipulation-common-factors";
const term=(a:number,b:number,letter="x",end="")=>combine([a,b],[letter,end]).replaceAll("−","-");
const poly=(a:number,b:number,c:number)=>combine([a,b,c],["x²","x",""]);
const bracket=(s:string)=>"("+s+")";
const sign=(n:number)=>n<0?"− "+(-n):"+ "+n;
function trial(title:string,p:number,q:number,r:number,s:number,clue:string){
  const a=p*r,b=p*s+q*r,c=q*s;
  const left=bracket(term(p,q)),right=bracket(term(r,s));
  ask(title,"Factorise "+poly(a,b,c)+" fully over the integers.","faCross",[p,s,r,q,0],left+right,
    clue,"Test "+unitTerm(p,"x")+" and "+unitTerm(r,"x")+" as leading terms. The constants "+q+" and "+s+" have product "+c+".",
    "The cross-products give "+unitTerm(p*s,"x")+" "+(q*r<0?"− ":"+ ")+unitTerm(Math.abs(q*r),"x")+" = "+unitTerm(b,"x")+". This confirms ~"+left+right+"~.","factorised");
}
section("Read the two cross-products",factor,7,[1,2,4,5],"Work backwards from the leading term and constant. Use the middle coefficient to decide which pairing works.",
  ["Same ends, different middle","Both (2x + 1)(x + 3) and (2x + 3)(x + 1) start with 2x² and end with 3. The middle terms are 7x and 5x. Only the second product fits 2x² + 5x + 3."]);
ask("Predict the middle","When (3x + 2)(x + 5) is expanded, give the two cross-product coefficients 3 × 5 and 2 × 1 in that order, then their sum.",
  "faCross",[3,2,1,5,0],[15,2,17],"Multiply each x term by the constant in the other bracket.","The two products are 3x × 5 = 15x and 2 × x = 2x.","Their sum is 17x. This is the middle term in 3x² + 17x + 10.","ordered");
trial("A positive pair",2,3,1,4,"Try 1 and 12, 2 and 6, then 3 and 4. The middle term decides the order.");
trial("One negative constant",3,-2,1,3,"Make the larger cross-product positive. The product of the constants is negative.");
trial("Two negative constants",2,-5,3,-1,"Both constants must be negative. Check which one multiplies the 3x term.");
ask("Which order works?","A team tests (4x + 3)(x + 2) for 4x² + 14x + 6. Give the middle coefficient of the trial, then the coefficient after swapping 3 and 2.",
  "faCross",[4,3,1,2,0],[11,14],"Swapping the constants changes which number multiplies 4x.","The trial gives 8x + 3x = 11x.","After the swap, 12x + 2x = 14x. The required product is (4x + 2)(x + 3), or 2(2x + 1)(x + 3).","ordered");

section("Search the factor pairs",factor,5,[6,10],"Keep the leading pair fixed. Test all positive factor pairs of the constant, including their order.",
  ["Choose systematically","For 3x² + 14x + 8 use 3x and x. With constants 1 and 8 the middle coefficient is 25 or 11. With 2 and 4 it is 14 or 10. Choose (3x + 2)(x + 4)."]);
trial("A prime constant",2,7,1,1,"The only positive factor pair of 7 is 1 and 7. Compare both orders.");
trial("Try the smaller factor first",3,1,1,6,"Start with 1 and 6. Which constant must multiply 3x?");
trial("Four times the second constant",4,3,1,5,"Try constant pairs with product 15. One constant contributes four times its value.");
trial("A long middle term",5,2,1,7,"The factor pair 2 and 7 can produce two different middle terms.");
trial("Several pairs for 24",3,8,1,3,"Look for constants u and v with uv = 24 and u + 3v = 17.");

section("Control the signs",factor,5,[11,14],"Distinguish equal signs from opposite signs and predict which cross-product needs the greater magnitude.",
  ["A small difference","For 3x² + x − 10 the constants must have opposite signs. With (3x − 5)(x + 2) the middle term is 6x − 5x = x."]);
trial("Keep the larger term positive",2,-3,1,5,"The positive cross-product should exceed the negative one by 7x.");
trial("Keep the larger term negative",3,5,1,-4,"Try a negative constant in the bracket beginning with x.");
trial("A small positive remainder",4,-7,1,2,"A difference of 1 can come from 8 and 7.");
trial("Two negative additions",5,-3,1,-2,"The constant is positive, yet the middle coefficient is negative.");
trial("A large negative total",2,-7,1,-6,"Use two negative constants whose product is 42.");

section("Both brackets can start above one",factor,5,[16,20],"Try different factor pairs of the leading coefficient. Verify that each bracket is primitive, with no common integer factor left inside.",
  ["Start with 2x and 3x","For 6x² + 13x + 5 try 2x and 3x. The product (2x + 1)(3x + 5) contributes 10x + 3x."]);
trial("Two non-unit leading terms",2,1,3,4,"Try 2 and 3 as leading coefficients before 1 and 6.");
trial("Leading product ten",2,3,5,-2,"Use leading coefficients 2 and 5. The positive cross-product comes from multiplying 5x by a constant.");
trial("Opposite signs with twelve",3,-1,4,5,"Try leading coefficients 3 and 4. The two cross-products must differ by 11x.");
trial("Two prime leading factors",3,2,5,1,"The leading pair 3 and 5 gives more options than 1 and 15.");
trial("Negative middle with twelve",3,-4,4,-3,"A positive constant and negative middle term call for two negative signs.");

function split(title:string,p:number,q:number,r:number,s:number,clue:string,search=false){
  const a=p*r,b=p*s+q*r,c=q*s,m=p*s,n=q*r;
  const left=bracket(term(p,q)),right=bracket(term(r,s));
  const grouped=unitTerm(p,"x")+right+" "+(Math.abs(q)===1?(q<0?"−":"+") :sign(q))+right;
  ask(title,"Use a split middle term to factorise "+poly(a,b,c)+" fully.",
    search?"faPair":"faGroup",search?[a,b,c,1,1]:[p,q,r,s,0],left+right,
    clue+" Find two integers with sum "+b+" and product "+a*c+".",
    "Use "+m+" and "+n+". Their product is "+a+" × ("+c+") = "+a*c+". Replace the middle term by "+unitTerm(m,"x")+" "+(n<0?"− ":"+ ")+unitTerm(Math.abs(n),"x")+".",
    "Group to get ~"+grouped.replaceAll("−","-")+"~. The common bracket gives ~"+left+right+"~.","factorised");
}
section("Use the product ac",group,6,[21,23,26],"For ax² + bx + c, split bx into mx and nx with m + n = b and mn = ac. Group the four terms.",
  ["Why the product is ac","Expanding (px + q)(rx + s) gives middle terms psx and qrx. Their coefficients multiply to (ps)(qr) = (pr)(qs) = ac. For 6x² + 17x + 5, use 15 and 2 to get 3x(2x + 5) + 1(2x + 5)."]);
split("Split with a prime constant",3,1,2,7,"Look at factor pairs of 42.",true);
split("Use a close pair",2,3,3,5,"Try divisors near the square root of the product.",true);
split("Different leading choices",4,1,3,2,"Both numbers must be positive.",true);
split("A sum larger than twenty",5,3,2,3,"List the smaller divisor in each positive pair.",true);
split("A square leading coefficient",3,4,3,5,"Use divisors of 180 in increasing order.",true);
split("Choose between several pairs",5,1,4,3,"Test factor pairs with one single-digit member.",true);

section("Group with a negative factor",group,6,[27,31],"Use a signed factor for the second group so that both groups contain exactly the same bracket.",
  ["Factor out a negative","Split 6x² − x − 2 into 6x² + 3x − 4x − 2. This gives 3x(2x + 1) − 2(2x + 1) = (3x − 2)(2x + 1)."]);
split("A negative second group",2,-3,3,2,"The first pair can share 2x.");
split("The signs must agree inside",3,-5,2,1,"Try a negative factor outside the second bracket.");
split("A positive sum with a negative product",4,-1,3,5,"The larger absolute value must have the positive sign.");
split("Both split terms negative",5,-2,2,-3,"A positive product with negative sum gives two negatives.");
split("Subtract a whole bracket",3,-1,5,-2,"After taking out 3x, check whether the second group needs a factor of −1.");

section("Check the grouping",group,6,[32,36,37],"Expand the result to verify the split. Two valid orders for the middle terms lead to equivalent products.",
  ["Switch the order","For 2x² + 7x + 3, split 7x as 6x + x or x + 6x. The first gives 2x(x + 3) + (x + 3). The other gives x(2x + 1) + 3(2x + 1)."]);
split("A difference of two",5,4,3,-2,"The larger cross-product must be positive.");
split("Six as a leading factor",6,5,1,-3,"Try taking 6x out of the first group.");
split("A positive unit middle term",3,-2,4,3,"Consecutive magnitudes give a difference of 1.");
split("A repeated bracket",3,-2,3,-2,"Try two equal negative numbers.");
split("Two composite coefficients",4,5,3,-2,"Check all signs by expansion.");
ask("Reject a proposed split","To factorise 6x² + 7x − 5 a student splits 7 as 12 − 5. Which two signed integers should they use instead? Enter either order.",
  "faPair",[6,7,-5,1,1],[10,-3],"The sum is right but the product must be 6 × (−5).","The proposed pair gives −60. The required product is −30. Use 10 and −3.","Now 6x² + 10x − 3x − 5 = 2x(3x + 5) − (3x + 5) = (2x − 1)(3x + 5).");

function scale(title:string,k:number,p:number,q:number,r:number,s:number,letter=false){
  const a=p*r,b=p*s+q*r,c=q*s,pre=unitTerm(k,letter?"x":"");
  const prompt=combine([k*a,k*b,k*c],letter?["x³","x²","x"]:["x²","x",""]);
  const answer=pre+bracket(term(p,q))+bracket(term(r,s));
  ask(title,"Factorise "+prompt+" completely over the integers.","faScale",[k,p,q,r,s,letter?1:0],answer,
    "Check all three terms for a shared number"+(letter?" and a shared power of x.":"."),
    "Remove "+pre+" to leave "+poly(a,b,c)+". The middle coefficient splits as "+p*s+" "+sign(q*r)+".",
    "Grouping inside the bracket and keeping the outer factor gives ~"+answer+"~.","factorised");
}
section("Remove the common factor first",common,5,[38,42],"Extract the highest common factor. Only then search for a pair for the smaller quadratic.",
  ["Reduce the search","In 12x² + 30x + 12 take out 6. For 2x² + 5x + 2, the pair 4 and 1 gives (2x + 1)(x + 2). Retain the 6 outside."]);
scale("A common two",2,2,1,1,5);
scale("A common three",3,3,-2,1,4);
scale("Keep the four",4,2,-3,1,-2);
scale("Do not lose the five",5,2,1,3,-2);
scale("A larger shared number",6,3,1,2,1);
scale("First divide all three",7,2,5,1,-3);

section("Recognise the same structure",factor,5,[44,47],"Remove a common x or treat y as the second variable. Check the degrees of every product.",
  ["A shared variable","For 4x³ + 10x² + 4x first take out 2x. Factorising the quadratic gives 2x(2x + 1)(x + 2)."]);
scale("An extra power",1,3,4,1,-2,true);
scale("A number and a letter",2,2,-1,1,6,true);
scale("Restore both factors",3,3,1,2,-5,true);
function twoLetters(title:string,p:number,q:number,r:number,s:number){
  const polynomial=combine([p*r,p*s+q*r,q*s],["x²","xy","y²"]);
  const key=bracket(term(p,q,"x","y"))+bracket(term(r,s,"x","y"));
  ask(title,"Factorise "+polynomial+" fully.","faHidden",[p,q,r,s,0],key,
    "The first terms multiply to give x² terms. Both constants from the one-variable method now carry y.",
    "Split the xy coefficient into "+p*s+" and "+q*r+". Their product is "+p*r*q*s+".",
    "Group the four terms to obtain ~"+key+"~. The y terms multiply to "+unitTerm(q*s,"y²")+".","factorised");
}
twoLetters("A second variable",2,3,1,2);
twoLetters("A negative square term",3,1,1,-5);
twoLetters("A mixed sign",2,-3,3,5);

section("Uncover a hidden quadratic",factor,4,[50],"Replace x² by one variable temporarily. Substitute it back into every bracket.",
  ["Recognise the powers","Let u = x². Then 3x⁴ + 7x² + 2 becomes 3u² + 7u + 2 = (3u + 1)(u + 2). The original product is (3x² + 1)(x² + 2)."]);
ask("Restore the squared variable","Factorise 2x⁴ + 7x² + 3 fully over the integers.",
  "faHidden",[2,1,1,3,1],"(2x^2+1)(x^2+3)","The exponents 4 and 2 suggest using u = x².",
  "In terms of u the expression is 2u² + 7u + 3. Split 7 as 6 + 1 to obtain (2u + 1)(u + 3).",
  "Restore u = x² to get (2x² + 1)(x² + 3). Neither bracket has a real root.","factorised");

section("Independent check",factor,6,[51,52,53],"Check a split, restore a shared factor and diagnose a failed factorisation.");
split("Exit · two signs",4,1,3,-5,"The leading and constant coefficients have opposite signs.");
scale("Exit · keep the common number",3,2,3,1,5);
ask("Exit · find the mistake","A student offers (2x + 3)(3x − 2) for 6x² − 5x − 6. Which statements are correct? Select all that apply.",
  "faCross",[2,3,3,-2,0],"The trial gives +5x in the middle.|Reversing both constant signs repairs it.",
  "Calculate the two cross-products separately.","The trial gives −4x + 9x = 5x. The first and last terms are correct.",
  "Changing both signs gives (2x − 3)(3x + 2), whose middle term is 4x − 9x = −5x.",
  ["The trial gives +5x in the middle.","The constant should be positive.","Reversing both constant signs repairs it.","Swapping the order of the two whole brackets repairs it."]);

export const leadingDeck=assemble(course[80],groups,cards,{model:"faCross",seed:[2,3,1,1,0]},{
  hook:"Two products have the same first and last terms. Can the middle term tell you which product you need?",
  objective:"Factorise quadratics with a leading coefficient other than 1 by testing cross-products and splitting the middle term.",
  success:"I can choose a signed pair, group correctly, extract every common factor and verify the product by expansion.",
  codes:"Extended · E2.2.4 · Hidden quadratic as a further application",
  homework:"Compare (3x + 2)(2x − 5) and (3x − 5)(2x + 2). Expand both, explain the different middle terms and factorise each result fully. Try changing both signs.",
  examples,notes:[
    ["Key idea","For ax² + bx + c find m and n with m + n = b and mn = ac. Then group ax² + mx + nx + c in pairs."],
    ["Common mistake","The product of the split numbers is ac. Include the leading coefficient a. They are middle coefficients, so they need not be the constants in the final factors."],
    ["Check signs","A negative product means opposite signs. With a positive product, use the sign of the sum to decide both signs."],
    ["Finish","Expand the product and compare every coefficient. Check both brackets for any remaining common factor."]
  ]
});
