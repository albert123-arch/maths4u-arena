import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {chain,display,imageOf,powers,ruleLabel} from "./public-functions-and-function-notation-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const notation="functions-notation",domain="functions-domain-range",combine="functions-combining-functions",
  composite="functions-composition",inverse="functions-inverse-linear",restrict="functions-inverse-restrictions";
const input=(n:number,d=1)=>display([n,d]);
function evaluate(title:string,name:string,a:number,b:number,c:number,i:number,n:number,d=1){
  const rule=ruleLabel(a,b,c,i),x=input(n,d),inside=input(n+b*d,d),power=powers[i];
  const y=display(imageOf(a,b,c,i,[n,d]));
  const middle=display(imageOf(1,b,0,i,[n,d]));
  ask(title,"Given "+name+"(x) = "+rule+", evaluate "+name+"("+x+").","fnMap",[a,b,c,i,n,d],y,
    i===3?"Check the denominator before dividing.":"Use brackets around the whole signed input before applying the power.",
    (b?"The shifted input is "+x+" + ("+b+") = "+inside+". ":"Substitute "+x+" for x. ")+
    (i===3?"The reciprocal of "+inside+" is "+middle+".":power===1?"The bracket gives "+inside+".":"Raising "+inside+" to power "+power+" gives "+middle+"."),
    "The result is "+a+" × ("+middle+") + ("+c+") = "+y+".");
}
section("Read the arrow",notation,3,[1,9],"An input goes in the bracket. Its image comes out. Two inputs can have the same image, but one input cannot have two different images.",
  ["A mapping","If ~f:x\\mapsto 3x+2~, then ~f(-2)=3(-2)+2=-4~. The notation f(−2) names a value, not a product."]);
ask("Name the image","A mapping sends each number to twice that number plus 7. Find the image of −3.",
  "fnMap",[2,0,7,0,-3,1],1,"Translate the rule to f(x).",
  "Write ~f(x)=2x+7~.","Substitution gives ~f(-3)=-6+7=1~.");
ask("Follow three arrows","The mapping ~m:x\\mapsto 6-x~ acts on −2, 0 and 5. Give their images in that order.",
  "fnMap",[-1,0,6,0,-2,1],[8,6,1],"Subtract each input from 6.",
  "The first two images are ~6-(-2)=8~ and ~6-0=6~.","The last is ~6-5=1~.","ordered");
ask("Whose image?","A function sends −1 to 9, 0 to 6 and 1 to 3. Give the input with image 9, then the image of 1.",
  "fnMap",[-3,0,6,0,1,1],[-1,3],"For the first part trace an arrow backwards.",
  "The arrow ending at 9 begins at −1.","The arrow beginning at 1 ends at 3.","ordered");
ask("Same operations in words","A rule adds 3 then multiplies by 5. For ~f(x)=ax+b~ give a then b.",
  "rrRule",[5,3,30,1],[5,15],"Keep the input and 3 inside one bracket.",
  "Write ~f(x)=5(x+3)~.","Expanding gives ~5x+15~, so the coefficients are 5 and 15.","ordered");
evaluate("Start below zero","u",4,0,-5,0,-3);
evaluate("A fraction as input","v",6,0,5,0,1,2);
evaluate("An offset square","p",1,-3,2,1,0);
evaluate("Reversed scale","q",-2,1,3,0,4);
ask("One value per input","Which list of arrows fails to define a function on the inputs 1 and 2?",
  "fnMap",[1,-1,0,1,1,1],"1 → 4, 1 → 5, 2 → 7","Follow the arrows from input 1.",
  "The first input cannot have two different images.","Arrows to 4 and 5 from 1 break the rule. Sharing an output is allowed.",
  ["1 → 4, 2 → 4","1 → 4, 1 → 5, 2 → 7","1 → 2, 2 → 1"]);

section("Find a missing input",notation,3,[15],"Write an equation for a given image. Check whether the domain removes a candidate.",
  ["The same square","For ~g(x)=x^2+2~, both 3 and −3 have image 11. A non-negative input restriction would keep only 3."]);
evaluate("The image of zero","h",3,0,11,0,0);
evaluate("One step left","h",3,0,11,0,-1);
evaluate("One step right","h",3,0,11,0,1);
ask("Infer a linear rule","A linear rule ~h(x)=ax+b~ has ~h(0)=11~ and ~h(1)=14~. Give a then b.",
  "fnMap",[3,0,11,0,1,1],[3,11],"The zero input isolates b.",
  "~b=11~. At 1 the output is ~a+11=14~.","Subtract to get ~a=3~. The rule is ~3x+11~.","ordered");
ask("Recover a negative input","For ~k(x)=5x+8~, find x if ~k(x)=-12~.",
  "rrRule",[5,8,-12,0],-4,"Set the formula equal to −12.",
  "~5x+8=-12~ gives ~5x=-20~.","Divide by 5. Check ~k(-4)=-12~.");
ask("Find every preimage","The function ~u(x)=x^2-3x~ takes the value 28. Give all corresponding real inputs.",
  "eqCross",[-4,7,1,1,0],[-4,7],"Make the right side zero.",
  "~x^2-3x-28=(x-7)(x+4)=0~.","Inputs −4 and 7 both give 28.");
ask("Follow a rule backwards","The function ~p:x\\mapsto 4(x-6)~ gives the image 14. Find its input.",
  "rrRule",[4,-6,14,1],9.5,"Undo multiplication before adding 6.",
  "~x-6=14/4=3.5~.","The input is ~3.5+6=9.5~.");
ask("Only the stated domain","For ~d(x)=(x-1)^2~, the domain is {−4, −2, 0, 1, 2, 4}. Give all inputs with image 9.",
  "fnMap",[1,-1,0,1,-2,1],[-2,4],"Look three units to either side of 1.",
  "~x-1=3~ or ~x-1=-3~.","Both 4 and −2 are in the stated domain.");

section("Signs and powers",notation,2,[21],"Compare opposite inputs before and after squaring or cubing. Check where the minus sign sits.",
  ["Two minus signs","At ~x=-3~, ~-x^2=-9~ but ~(-x)^2=9~. The power acts on the expression inside its brackets."]);
evaluate("A positive square","a",1,0,3,1,4);
evaluate("Compare the opposite input","a",1,0,3,1,-4);
evaluate("Zero and the constant","a",1,0,3,1,0);
evaluate("Minus after the square","b",-1,0,6,1,-5);
evaluate("An odd power","c",1,0,0,2,-3);
evaluate("Odd power with a shift outside","c",1,0,-3,2,3);
evaluate("Negative multiplier after cubing","d",-2,0,1,2,-2);
evaluate("Cube a shifted negative","j",1,-2,5,2,-1);
evaluate("Square a shifted negative","j",1,-2,5,1,-1);
evaluate("Input cancels the inside shift","k",3,4,-7,1,-4);
evaluate("Shift past zero","k",3,4,-7,1,-6);
evaluate("The other side of the minimum","k",3,4,-7,1,-2);
evaluate("Cube before scaling","l",4,0,2,2,-1);

section("Fractional arguments",notation,3,[39],"Raise both the numerator and the denominator to the power. Keep the answer as an exact fraction.",
  ["Use the full bracket","If ~q(x)=8x^3-1~, then ~q(-1/2)=8(-1/8)-1=-2~."]);
evaluate("Halves in a square","r",1,0,0,1,-1,2);
evaluate("A non-unit fraction","r",1,0,0,1,3,2);
evaluate("A negative mixed input","s",-4,0,3,1,-5,2);
evaluate("Thirds under a power","s",9,0,-8,1,2,3);
evaluate("A half inside the shift","t",4,1,-1,1,-3,2);
evaluate("Multiply the square of a quarter","t",8,0,1,1,3,4);
evaluate("A cubed half","v",1,0,0,2,-1,2);
evaluate("A scale of eight","v",8,0,-2,2,-3,2);
evaluate("Reverse the sign of a cube","w",-8,0,2,2,-1,2);
evaluate("Two thirds cubed","w",9,0,1,2,2,3);
evaluate("Cube a difference","z",8,-1,6,2,1,2);
evaluate("An exact negative fraction","n",-3,0,-1,1,1,3);
evaluate("Move a third to the right","n",9,1,-2,1,-2,3);

section("Reciprocals and range",domain,4,[47,57],"Check the denominator. For an interval, compare endpoint images with any turning point inside the interval.",
  ["An interior minimum","For ~y=(x+1)^2~ on ~-3\\le x\\le2~, endpoint values are 4 and 9 but the minimum 0 occurs at −1."]);
evaluate("Reciprocal of a negative","p",1,0,0,3,-5);
evaluate("One over a half","p",1,0,0,3,1,2);
evaluate("A scaled reciprocal","q",6,0,-3,3,-2);
evaluate("Divide by two thirds","q",6,0,-3,3,2,3);
evaluate("A non-zero shifted denominator","u",10,-2,4,3,0);
evaluate("Subtract before dividing","u",10,-2,4,3,7);
evaluate("A minus in the numerator","v",-6,1,2,3,-4);
evaluate("Half a unit from the gap","v",-6,1,2,3,-1,2);
evaluate("A small positive denominator","m",3,-1,1,3,5,4);
evaluate("Just left of the gap","m",3,-1,1,3,3,4);
evaluate("A negative reciprocal input","n",4,2,6,3,-5,2);
evaluate("A cube of a signed sum","h",-1,3,-4,2,-5);
evaluate("Final fractional image","h",2,-1,-3,1,-1,2);
ask("Image of a closed interval","The function ~u(x)=(x-2)^2-5~ has domain ~-1\\le x\\le6~. Give the minimum then the maximum image.",
  "fnWindow",[2,-5,-1,6],[-5,11],"Check whether x = 2 lies inside the domain.",
  "The square reaches zero at 2, so the minimum is −5. Endpoint images are 4 and 11.","The maximum is 11 at 6. The range includes both −5 and 11.","ordered");

section("Reverse or substitute?",notation,4,[59,64],"Distinguish evaluating a function from solving an equation. If the input is an expression, substitute the complete expression.",
  ["Input or image?","For ~f(x)=4x-1~, the value ~f(3)=11~ is an image. To solve ~f(x)=3~, write ~4x-1=3~ and obtain the input 1."]);
ask("A missing coefficient","For ~f(x)=ax-7~, the image of −4 is 13. Find a.",
  "fnMap",[-3,0,-7,0,-4,1],-5,"Replace x by −4.",
  "~-4a-7=13~ gives ~-4a=20~.","Divide by −4 to obtain ~a=-5~.");
ask("An equation with a quotient","Let ~g(x)=(3x+2)/(x-4)~. Find the input with image 5, then the excluded input.",
  "rrCollect",[3,2,-4,5],[11,4],"Clear the denominator only for x different from 4.",
  "~3x+2=5(x-4)~ gives ~22=2x~.","At 11 the image is ~35/7=5~. At 4 it is undefined.","ordered");
ask("Missing argument","If ~w(x)=6-3x~ and ~w(2t)=24~, find t.",
  "rrRule",[-6,6,24,0],-3,"Replace x by 2t, leaving 6 unchanged.",
  "~6-6t=24~ gives ~-6t=18~.","Divide by −6 and check the input ~2t=-6~.");
ask("Two inputs, one image","Let ~q(x)=x^2+4x-7~. Find all x satisfying ~q(x)=5~.",
  "eqCross",[-6,2,1,0,0],[-6,2],"Move 5 to the left.",
  "Factor ~x^2+4x-12~ as ~(x+6)(x-2)~.","Both −6 and 2 have image 5.");
ask("A translated input","Given ~f(x)=7x-8~, enter an expression for ~f(t+3)~.",
  "rrRule",[7,13,20,0],"7t+13","Replace every input x by the bracket t + 3.",
  "~f(t+3)=7(t+3)-8~.","Expand and collect to get ~7t+13~.","expression");
ask("An expression with a minus","For ~b(x)=9-2x~, give ~b(3-t)~ as an expression in t.",
  "rrRule",[2,3,9,0],"3+2t","Apply the factor −2 to both terms.",
  "~9-2(3-t)=9-6+2t~.","Collect to obtain ~3+2t~.","expression");
ask("Square the whole input","Given ~p(x)=x^2-5~, enter an expression for ~p(t-4)~.",
  "fnMap",[1,-4,-5,1,2,1],"t^2-8t+11","The whole bracket is squared.",
  "Substitute to obtain ~(t-4)^2-5~.","Expanding gives ~t^2-8t+16-5=t^2-8t+11~.","expression");

section("Two expressions",combine,3,[71],"Write each function value separately. Subtract a whole expression with brackets and preserve input restrictions.",
  ["A sum at the same input","For ~f(x)=x+5~ and ~g(x)=3x~, the sum ~f(x)+g(x)=4x+5~ uses x twice. Neither output is fed into the other."]);
ask("Shift difference","For ~d(x)=5x+12~, find ~d(t+2)-d(t)~.",
  "rrRule",[5,12,17,0],10,"Write both values before subtracting.",
  "~d(t+2)=5t+22~ and ~d(t)=5t+12~.","The difference is 10 for every t.");
ask("What changes with t?","For ~q(x)=x^2~ give an expression for ~q(t+1)-q(t)~.",
  "fnMap",[1,0,0,1,2,1],"2t+1","Open the square before subtracting.",
  "~(t+1)^2=t^2+2t+1~.","Subtract ~t^2~ to leave ~2t+1~.","expression");
ask("Match two rules","If ~f(x)=5x-2~ and ~g(x)=2x+16~, find the input where their images agree.",
  "ufTerms",[5,-2,2,16,0],6,"Set the two expressions equal.",
  "~5x-2=2x+16~ gives ~3x=18~.","The common input is 6 and both images are 28.");
ask("Match two reciprocals","Given ~p(x)=12/(x-1)~ and ~q(x)=18/(x+2)~, solve ~p(x)=q(x)~.",
  "rrDiv",[12,-1,2],7,"Exclude 1 and −2 before cross multiplication.",
  "~12(x+2)=18(x-1)~ gives ~42=6x~.","Input 7 is permitted and gives ~12/6=18/9=2~.");
ask("Sum of two readings","Let ~r(x)=2x-9~ and ~s(x)=x^2~. Calculate ~r(-3)+s(-3)~.",
  "fnMap",[1,0,0,1,-3,1],-6,"Evaluate each at −3.",
  "The readings are −15 and 9.","Their sum is −6.");
ask("Subtract two readings","For ~f(x)=x^2-1~ and ~g(x)=4x+3~, find ~f(2)-g(2)~.",
  "fnMap",[4,0,3,0,2,1],-8,"Keep the order of subtraction.",
  "~f(2)=3~ and ~g(2)=11~.","Subtracting gives ~3-11=-8~.");
ask("Compare a square and a line","For ~u(x)=x^2+1~ and ~v(x)=3x-4~, enter an expression for ~u(x)-v(x)~.",
  "fnMap",[1,0,1,1,3,1],"x^2-3x+5","Subtract the whole second expression.",
  "~x^2+1-(3x-4)=x^2+1-3x+4~.","Combining constants gives ~x^2-3x+5~.","expression");
ask("Coincident values","For ~p(x)=x^2+2~ and ~q(x)=5x+16~, find every input for which ~p(x)=q(x)~.",
  "eqCross",[-2,7,1,2,0],[-2,7],"Collect all terms on the left.",
  "~x^2-5x-14=(x-7)(x+2)=0~.","Both −2 and 7 solve the original equation.");

section("Inside first",composite,4,[73,74],"Read ~gf(x)~ as ~g(f(x))~. The inner rule f supplies the input to the outer rule g.",
  ["An order that matters","Take ~f(x)=x+2~ and ~g(x)=3x~. At 4, gf gives ~3(4+2)=18~, while fg gives ~3(4)+2=14~."]);
function track(title:string,v:number[]){
  const {rules:[f,g],labels:[inner,outer],steps:[x,m,y]}=chain(v);
  ask(title,"Let f(x) = "+f+" and g(x) = "+g+". For "+outer+inner+"("+x+"), give the middle value then the final image.",
    "fnChain",v,[m,y],"Start with "+inner+" because it is nearest to the input.",
    inner+"("+x+") = "+m+". This value is the new input to "+outer+".",
    outer+"("+m+") = "+y+". So "+outer+inner+"("+x+") = "+y+".","ordered");
}
const first=[2,3,1,-1,1];
track("Linear then square",[...first,2,0]);
track("Square then linear",[...first,2,1]);
track("Negative start, first order",[...first,-2,0]);
track("Negative start, reversed",[...first,-2,1]);
track("Zero through gf",[...first,0,0]);
track("Zero through fg",[...first,0,1]);
function pick(title:string,words:string,v:number[],options:string[],key:number,reason:string,conclusion:string){
  ask(title,words,"fnChain",v,options[key],"Write the intermediate value before applying the outer rule.",reason,conclusion,options);
}
pick("An instruction in symbols","Apply f first, then g. Which notation records this?",[...first,3,0],
  ["~fg(x)~","~gf(x)~","~f(x)g(x)~"],1,"The first output is ~f(x)~.","Put this inside g to obtain ~g(f(x))=gf(x)~.");
pick("A square in the second box","For ~f(x)=2x+3~ and ~g(x)=x^2-1~, select ~gf(x)~.",[...first,2,0],
  ["~2(x^2-1)+3~","~2x^2+2~","~(2x+3)^2-1~"],2,"The inner output is ~2x+3~.","Square that whole expression and subtract 1.");
pick("A square in the first box","For ~f(x)=2x+3~ and ~g(x)=x^2-1~, select ~fg(x)~.",[...first,2,1],
  ["~2x^2+1~","~(2x+3)^2-1~","~2x^2-1~"],0,"Use ~x^2-1~ as input to f.","Then ~2(x^2-1)+3=2x^2+1~.");
pick("Repeat a function","For ~f(x)=2x+3~, choose ~ff(x)~.",[2,3,2,3,0,2,0],
  ["~4x+6~","~4x+9~","~(2x+3)^2~"],1,"The first image is ~2x+3~.","The second is ~2(2x+3)+3=4x+9~.");
pick("Which description fits?","For ~f(x)=x-4~ and ~g(x)=5x~, which words describe ~fg(x)~?",[1,-4,5,0,0,3,1],
  ["Subtract 4 then multiply by 5","Multiply by 5 then subtract 4","Subtract 20 then multiply by 5"],1,
  "The inner rule g multiplies x by 5.","The outer rule f subtracts 4 from this product, giving ~5x-4~.");

section("Test the order",composite,2,[87],"Distinguish a composite from a product and test whether changing order changes every output.",
  ["Same result by either route","Adding 3 and adding 8 can be done in either order. The two composites both give ~x+11~."]);
track("Subtract the input from four",[-1,4,3,-2,0,6,0]);
track("Reverse the subtraction",[-1,4,3,-2,0,6,1]);
track("Zero intermediate",[2,-6,1,5,1,3,0]);
pick("One agreement is insufficient","Take ~f(x)=2x~ and ~g(x)=x^2~. Which statement about the composites is true?",[2,0,1,0,1,1,0],
  ["Equal for every input","Equal only at zero","Never equal"],1,"The rules give ~4x^2~ and ~2x^2~.","Equality needs ~2x^2=0~, which holds only at zero.");
pick("Two translations","For ~f(x)=x-7~ and ~g(x)=x+10~, select the common value of both composites.",[1,-7,1,10,0,1,0],
  ["~x-17~","~2x+3~","~x+3~"],2,"Both orders add the constants −7 and 10.","Their sum is 3. The input occurs once.");

section("Powers and quotients",composite,4,[91,96],"Carry the sign through each step and record a denominator restriction before reducing a fraction.",
  ["A reciprocal second","With ~f(x)=x-2~ and ~g(x)=3/x~, the rule ~gf(x)=3/(x-2)~ excludes the starting value 2."]);
track("Cube the middle value",[1,-2,1,5,2,-1,0]);
track("Cube the initial input",[1,-2,1,5,2,-1,1]);
track("A negative after the square",[2,1,-1,3,1,-2,0]);
track("Reverse with a negative scale",[2,1,-1,3,1,-2,1]);
track("Take the reciprocal last",[3,-1,1,0,3,2,0]);
track("A fractional middle value",[3,-1,1,0,3,2,1]);
track("Divide a constant by the image",[1,5,12,-1,3,-2,0]);
ask("Simplify a reciprocal composite","For ~f(x)=3x-6~ and ~g(x)=12/x~, write ~gf(x)=a/(x-b)~. Give a then b.",
  "fnChain",[3,-6,12,0,3,3,0],[4,2],"Factor the entire denominator.",
  "~gf(x)=12/(3x-6)=12/[3(x-2)]~ for ~x\\ne2~.","Cancel the factor 3. The reduced numerator is 4 and the denominator is ~x-2~.","ordered");
track("Follow a negative middle value",[-2,3,-4,1,3,4,0]);

section("Test a composite rule",composite,3,[98,104],"Identify the inside expression before expanding. Check a proposed rule at a convenient allowed input.",
  ["Expand after substituting","For ~p(x)=x+4~ and ~q(x)=2x^2~, ~qp(x)=2(x+4)^2=2x^2+16x+32~."]);
const scale=[3,-2,1,4,1];
pick("Expand the second step","Let ~f(x)=3x-2~ and ~g(x)=x^2+4~. Which polynomial is ~gf(x)~?",[...scale,1,0],
  ["~9x^2-12x+8~","~9x^2+8~","~3x^2+10~"],0,"Substitute the entire linear expression into g.","Expand ~(3x-2)^2+4=9x^2-12x+8~.");
pick("Reverse the polynomial order","For ~f(x)=3x-2~ and ~g(x)=x^2+4~, choose ~fg(x)~.",[...scale,1,1],
  ["~3x^2+2~","~3x^2+10~","~9x^2-12x+8~"],1,"Substitute g into f.","Distribute 3 across the bracket to get ~3(x^2+4)-2=3x^2+10~.");
pick("Repeat a shift and a scale","For ~f(x)=3x-2~, choose ~ff(x)~.",[3,-2,3,-2,0,-1,1],
  ["~9x-8~","~6x-4~","~9x-6~"],0,"Apply the rule to its own output.","~3(3x-2)-2=9x-8~.");
pick("Spot a lost middle term","A learner claims ~gf(x)=4x^2+1~ for ~f(x)=2x-1~ and ~g(x)=x^2~. Which one of the listed inputs disproves the claim?",[2,-1,1,0,1,1,0],
  ["0","1","Neither"],1,"The correct composition is ~(2x-1)^2~. At zero both rules give 1.","At 1 the true result is 1 and the claimed result is 5. The missing term is ~-4x~.");
track("Check a composite at three",[...scale,3,0]);
track("Test the reverse at three",[...scale,3,1]);
ask("Collect into one fraction","For ~f(x)=2x-3~, ~g(x)=5/x~, write ~fg(x)=(a+bx)/x~ for non-zero x. Give a then b.",
  "fnChain",[2,-3,5,0,3,2,1],[10,-3],"Use the common denominator x.",
  "~fg(x)=2(5/x)-3=10/x-3x/x~.","The numerator is ~10-3x~, so ~a=10~ and ~b=-3~.","ordered");

section("Respect the domain",domain,4,[107,112],"A composite must work at both steps. Keep the original input restrictions even after the algebra simplifies.",
  ["Two reciprocals","If ~r(x)=1/x~, then ~rr(x)=x~ only for ~x\\ne0~. The first step still fails at zero."]);
track("Valid input below the gap",[2,4,8,1,3,-4,0]);
track("Valid input above the gap",[2,4,8,1,3,1,0]);
pick("The outside rule fails","If ~f(x)=2x+4~ and ~g(x)=8/x+1~, which input is excluded from ~gf~?",[2,4,8,1,3,-2,0],
  ["−2","0","4"],0,"The first rule accepts all real inputs. The second needs a non-zero input.","Set ~2x+4=0~. The forbidden start is −2.");
pick("The inside rule fails","If ~f(x)=2x+4~ and ~g(x)=8/x+1~, which input is excluded from ~fg~?",[2,4,8,1,3,0,1],
  ["−2","0","1"],1,"This order begins with the reciprocal.","The input to g cannot be zero. The outer linear rule adds no further restriction.");
track("A non-zero intermediate",[1,-5,2,1,3,8,0]);
track("Start with the quotient",[1,-5,2,1,3,8,1]);
pick("Two forbidden starts","For ~p(x)=x^2-4~ and ~q(x)=7/x~, choose the full set of inputs excluded from ~qp~.",[1,0,1,-4,1,2,1],
  ["0 alone","2 alone","−2 and 2"],2,"The lab shows the first image. The next step would divide 7 by it.","The equation ~x^2-4=0~ has both roots −2 and 2.");
ask("A cancelled restriction","For ~p(x)=3/x~ and ~q(x)=9/x~, choose the complete rule for ~qp(x)~.",
  "rrDiv",[3,0,1],"~3x~, except at 0","Check the domain of p before clearing the small fraction.",
  "~9/(3/x)=9x/3=3x~ whenever ~x\\ne0~.","At zero the inner rule fails, so the exclusion remains.",
  ["~3x~ for every real x","~3x~, except at 0","~27/x^2~, except at 0"]);
pick("A square cannot supply every input","For ~p(x)=x^2+1~ and ~q(x)=4/x~, how many real inputs must be excluded from ~qp~?",[1,0,1,1,1,0,1],
  ["None","One","Two"],0,"The lab gives the value that would be used as a denominator.","~x^2+1~ is always at least 1. No start gives zero.");
ask("Reduce and record the gap","For ~a(x)=4x+12~, ~b(x)=20/x~, write ~ba(x)=k/(x+3)~. Give k then the forbidden input.",
  "fnChain",[4,12,20,0,3,2,0],[5,-3],"Factor the denominator before reducing.",
  "~20/(4x+12)=20/[4(x+3)]=5/(x+3)~.","The numerator is 5 and ~x=-3~ remains excluded.","ordered");

section("Undo the rule",inverse,4,[115,125],"An inverse sends an image back to its original input. It reverses both the operations and their order. Its domain is the original range.",
  ["Undo a linear map","If ~y=4x-7~, add 7 then divide by 4. Thus ~f^{-1}(x)=(x+7)/4~. Inverse notation does not mean the reciprocal of the output."]);
ask("Return to the starting value","Let ~f(x)=3x-5~. Give ~f(4)~ then ~f^{-1}(7)~.",
  "fnMirror",[3,-5,4,0,0,0],[7,4],"Trace from the input to its image. Swap the axes to go back.",
  "~3(4)-5=7~. The original point is (4, 7).","The reflected point is (7, 4), so ~f^{-1}(7)=4~.","ordered");
ask("Reverse a pair","A one-to-one function sends −3 to 10 and 2 to 5. Find ~h^{-1}(5)~ then ~h^{-1}(10)~.",
  "fnMirror",[-1,7,-3,0,0,1],[2,-3],"Interchange the coordinates of each pair.",
  "The original point (2, 5) becomes (5, 2).","The point (−3, 10) becomes (10, −3). The requested values are 2 and −3.","ordered");
ask("An inverse expression","For ~u(x)=5x-11~, enter an expression for ~u^{-1}(x)~.",
  "rrRule",[5,-11,9,0],"(x+11)/5","Write y = 5x − 11 and isolate x.",
  "~x=(y+11)/5~. The output y now supplies the input.","Rename the input x to give ~u^{-1}(x)=(x+11)/5~.","expression");
function backwards(title:string,rule:string,v:number[],options:string[],correct:number,line:string,check:string){
  ask(title,"For ~f(x)="+rule+"~, choose ~f^{-1}(x)~.","rrRule",v,options[correct],
    "Use y for the output and undo the final operation first.",line,check,options);
}
backwards("Subtract an offset","x+9",[1,9,12,0],["~x-9~","~9-x~","~x+9~"],0,
  "Subtract 9 to recover the input.","Check ~(x-9)+9=x~.");
backwards("Multiply after adding","4(x+3)",[4,3,28,1],["~(x-3)/4~","~x/4-3~","~4x-3~"],1,
  "Undo multiplication by dividing by 4, then subtract 3.","Check ~4(x/4-3+3)=x~.");
backwards("A decreasing rule","7-2x",[-2,7,1,0],["~(x-7)/2~","~7-x/2~","~(7-x)/2~"],2,
  "~2x=7-y~ leads to ~x=(7-y)/2~.","Check ~7-2((7-x)/2)=x~.");
backwards("Double a difference","2(x-8)",[2,-8,4,1],["~x/2+8~","~(x+8)/2~","~2x+8~"],0,
  "Divide y by 2 and restore 8.","The rule sends 10 to 4. Its inverse sends 4 to 10.");
backwards("Denominator of six","(x+5)/6",[6,-5,13,0],["~6x+5~","~6x-5~","~x/6-5~"],1,
  "Clear the 6 to get ~6y=x+5~.","Subtract 5. Check ~((6x-5)+5)/6=x~.");
backwards("Reverse a subtraction","11-x",[-1,11,7,0],["~x-11~","~11+x~","~11-x~"],2,
  "Add x and subtract y, leaving ~x=11-y~.","Repeating subtraction from 11 restores the input.");
backwards("A fraction with a shift","(3x-4)/5",[3,-4,5,0],["~(5x+4)/3~","~5x/3-4~","~(3x+4)/5~"],0,
  "Multiply by 5 and add 4. This gives ~3x=5y+4~.","Divide by 3, then exchange variable names.");
backwards("Undo a negative factor","-3(x+1)",[-3,1,-9,1],["~1-x/3~","~-x/3-1~","~-(x+1)/3~"],1,
  "Divide by −3 before subtracting 1.","Check ~-3(-x/3-1+1)=x~.");

section("Restrict a branch",restrict,3,[127,130],"An inverse must return one value for each allowed input. A restriction can remove ambiguity without changing the rule.",
  ["Reflect just one branch","~f(x)=x^2~ sends both 5 and −5 to 25. With ~x\\le0~ it has inverse ~-\\sqrt{x}~ for ~x\\ge0~."]);
function reason(title:string,question:string,v:number[],options:string[],key:number,first:string,last:string){
  ask(title,question,"fnMirror",v,options[key],"Check whether two allowed inputs share an image. Swap the axes to inspect the reverse rule.",first,last,options);
}
reason("Two inputs for one image","Why does ~f(x)=x^2~ on all real numbers lack an inverse function?",[1,0,3,1,0,0],
  ["It never reaches 0","Both −3 and 3 map to 9","It has negative inputs"],1,
  "Squaring −3 or 3 gives the same value.","Reversing would assign two outputs to the single input 9.");
reason("Keep the right branch","Which domain makes ~f(x)=x^2+4~ one-to-one?",[1,4,2,1,0,1],
  ["All real x","~x\\ge-1~","~x\\ge0~"],2,
  "The first two domains include both −1 and 1.","For non-negative x the function increases strictly. Each output occurs once.");
reason("Keep the left branch","For ~f(x)=x^2~ on ~x\\le0~, select ~f^{-1}(x)~ for ~x\\ge0~.",[1,0,-4,1,2,1],
  ["~-\\sqrt{x}~","~\\sqrt{x}~","~1/x^2~"],0,
  "The inverse must return an original input, which was non-positive.","The negative square root gives precisely that branch.");
reason("Domain of an inverse","Let ~f(x)=x^2+6~ for ~x\\ge0~. What is the domain of its inverse?",[1,6,0,1,1,0],
  ["~x\\ge0~","~x\\ge6~","~x\\le6~"],1,
  "The least image is 6 at zero. Every higher value occurs.","That range becomes the domain of the inverse.");
reason("Shifted square in reverse","For ~f(x)=x^2-7~ on ~x\\ge0~, choose the inverse for ~x\\ge-7~.",[1,-7,4,1,1,1],
  ["~\\sqrt{x}-7~","~\\sqrt{x-7}~","~\\sqrt{x+7}~"],2,
  "Add 7 before taking the square root.","The domain selects the non-negative root.");
reason("Range of an inverse","For ~f(x)=3x^2+1~ with ~x\\le0~, what is the range of the inverse?",[3,1,-1,1,2,1],
  ["~y\\le0~","~y\\ge1~","All real y"],0,
  "The original input set contains all and only non-positive numbers.","Those values become the outputs of the inverse.");
reason("A reflected point","When (−2, 7) lies on a one-to-one graph, which point lies on its inverse?",[-3,1,-2,0,0,1],
  ["(−7, 2)","(7, −2)","(2, −7)"],1,
  "Reflect across the line ~y=x~.","The two coordinates change places without changing signs.");
reason("A downward branch","For ~f(x)=8-x^2~, ~x\\ge0~, which is the inverse on ~x\\le8~?",[-1,8,2,1,1,0],
  ["~\\sqrt{x-8}~","~-\\sqrt{8-x}~","~\\sqrt{8-x}~"],2,
  "Write ~x^2=8-y~.","The inverse must give a non-negative value, so take the positive branch including zero.");
ask("Recover two endpoints","A rule ~p(x)=x^2+2~ has domain ~-5\\le x\\le-1~. Give the smallest then largest input to its inverse.",
  "fnWindow",[0,2,-5,-1],[3,27],"Find the range of p over the stated interval.",
  "The square decreases from 25 to 1 on this interval.","After adding 2 the range is 3 to 27 inclusive. Those are the inverse input bounds.","ordered");

section("Both directions",inverse,3,[142],"For inverse functions, both composites return their starting inputs on the correct domains. A single matching example is insufficient proof.",
  ["Two tests","For ~f(x)=3x+4~, ~g(x)=(x-4)/3~, simplify ~g(f(x))=(3x+4-4)/3=x~ and ~f(g(x))=3(x-4)/3+4=x~."]);
track("First round trip",[1,8,1,-8,0,-5,0]);
track("Return along the second path",[1,8,1,-8,0,-5,1]);
track("Reflect twice",[-1,6,-1,6,0,-4,0]);
track("Back through the reflection",[-1,6,-1,6,0,9,1]);
function confirmPair(title:string,a:number,b:number,m:number,d:number,den:number,correct:boolean){
  const f=ruleLabel(a,0,b,0),g="("+ruleLabel(m,0,d,0)+") / "+den;
  const u=m*a,w=m*b+d,z=a*d+b*den;
  ask(title,"Are f(x) = "+f+" and g(x) = "+g+" inverses on the real numbers?",
    "fnMirror",[a,b,2,0,0,1],correct?"Yes":"No","Simplify both composites. Each must reduce to x.",
    "After substitution, gf(x) = ("+ruleLabel(u,0,w,0)+") / "+den+" and fg(x) = ("+ruleLabel(u,0,z,0)+") / "+den+".",
    correct?"Both coefficients of x reduce to 1 and both constant terms vanish. The rules are inverses.":
    "At least one composite differs from x. The rules fail the inverse test.",["Yes","No"]);
}
confirmPair("A scale and a shift",3,7,1,-7,3,true);
confirmPair("A misplaced minus",3,7,1,7,3,false);
confirmPair("The wrong divisor",4,-3,1,3,2,false);
confirmPair("Decreasing partners",-2,5,-1,5,2,true);
confirmPair("Same slope, different shift",-1,7,-1,8,1,false);
confirmPair("Two opposing translations",1,-4,1,4,1,true);
confirmPair("Matching at zero only",4,0,1,0,5,false);
confirmPair("Equivalent scaled fraction",2,5,2,-10,4,true);
confirmPair("Both rules decreasing",-3,-4,-1,-4,3,true);
confirmPair("Sign on the entire numerator",-2,3,-1,-3,2,false);

section("Which claims survive?",restrict,3,[149],"Check a proposed inverse at the edge of its domain and at an interior point. Distinguish a rule from its reciprocal.",
  ["Why the sign matters","Over all reals, ~\\sqrt{x^2}=|x|~. Starting at −4 and squaring then taking a principal root produces 4."]);
reason("Start with a negative","For ~f(x)=x^2~ and ~g(x)=\\sqrt{x}~, evaluate ~gf(-5)~.",[1,0,-5,1,0,1],
  ["−5","5","No real result"],1,"First square −5 to get 25.","The principal square root of 25 is 5.");
reason("Start with a positive","For ~f(x)=x^2~ and ~g(x)=\\sqrt{x}~, which statement holds for ~fg(t)~?",[1,0,3,1,1,0],
  ["It equals t for all real t","It equals t for every t ≥ 0","It always equals −t"],1,
  "The inner square root requires ~t\\ge0~.","Squaring that root gives t throughout its domain.");
reason("Left branch check","The inverse of ~f(x)=x^2+3~ on ~x\\le0~ acts on 19. Which value does it return?",[1,3,-4,1,2,1],
  ["4","−4","16"],1,"Subtract 3 to get a square of 16.","The permitted input is −4. Its square plus 3 is 19.");
reason("Test the lowest output","Let ~f(x)=2x^2+5~ for ~x\\ge0~. Which input to the inverse returns 0?",[2,5,0,1,1,1],
  ["0","2","5"],2,"The required inverse input is the original image of zero.","~f(0)=5~ and ~f^{-1}(5)=0~.");
reason("Recognise an impossible value","For ~f(x)=x^2+4~ on ~x\\ge0~, which is outside the domain of the inverse?",[1,4,1,1,1,0],
  ["3","4","9"],0,"Every square is non-negative.","The range starts at 4, so 3 is outside it.");
reason("An inverse of a constant?","Does ~f(x)=6~ have an inverse function on its range when its domain is all real numbers?",[0,6,2,0,0,0],
  ["Yes, a horizontal line","No, many inputs give 6","Yes, the rule x − 6"],1,
  "Every input has the same image.","An inverse would have to return every real number at once from input 6.");
reason("On the mirror line","Which point is unchanged by reflection in ~y=x~?",[1,0,4,0,0,0],
  ["(4, −4)","(−4, 4)","(4, 4)"],2,"Reflection swaps the two coordinates.","Equal coordinates stay unchanged.");
reason("Take the inverse twice","For a one-to-one rule f with its actual range as the inverse domain, what is the inverse of ~f^{-1}~?",[2,-1,3,0,0,1],
  ["f","~1/f~","The identity in every case"],0,"One inversion exchanges inputs and outputs.","Exchanging them again restores f.");
reason("An inverse is a rule","A function has ~f(2)=5~ and ~f(5)=8~ and is one-to-one. Which value is ~f^{-1}(5)~?",[1,3,2,0,0,1],
  ["~1/8~","2","8"],1,"Find the input that has output 5.","The pair (2, 5) reverses to (5, 2).");
reason("A single image for zero","For ~f(x)=4-x^2~ restricted to ~x\\le0~, which value is ~f^{-1}(0)~?",[-1,4,-2,1,2,1],
  ["−2","2","4"],0,"Set the output equal to zero.","The two algebraic possibilities are ±2. Only −2 belongs to the original domain.");
reason("Two sides of a turning point","For ~f(x)=x^2~ on ~-2\\le x\\le5~, which statement is correct?",[1,0,1,1,0,0],
  ["The range excludes zero","An inverse exists on the full range","Inputs −1 and 1 have the same image"],2,
  "Both signed inputs belong to the interval and square to 1.","The shared image rules out an inverse function for this full domain.");
reason("A horizontal test","A graph meets the horizontal line ~y=7~ at two distinct points. What does this show about its rule?",[1,3,2,1,0,0],
  ["It cannot be a function","It has no inverse function on the full domain","It has no domain"],1,
  "One horizontal line meets two points with different input coordinates.","Reversing the arrows would assign two inputs to the single image 7. The original rule can still be a function.");

section("Verify a whole rule",inverse,4,[166,170],"Compare coefficients for an identity, or restrict and reverse a non-linear function. Return to the original to verify.",
  ["Unknown offset","If ~f(x)=2x+c~ and ~f^{-1}(x)=(x-5)/2~, then ~f(f^{-1}(x))=x-5+c~. This equals x for all inputs only when ~c=5~."]);
ask("Two images in order","Let ~f(x)=2x-7~. Give ~f(5)~ followed by ~f^{-1}(5)~.",
  "fnMirror",[2,-7,5,0,0,0],[3,6],"Use the same input with two different rules.",
  "The forward image is ~10-7=3~.","For the inverse, solve ~2t-7=5~, giving ~t=6~.","ordered");
ask("Swap the endpoints","The rule ~p(x)=7-2x~ is restricted to ~1\\le x\\le4~. Give the lower then upper bound of the domain of its inverse.",
  "fnMirror",[-2,7,4,0,0,1],[-1,5],"A decreasing function sends the larger input to the smaller image.",
  "~p(1)=5~ and ~p(4)=-1~.","The range is the whole interval from −1 to 5. That interval is the inverse domain.","ordered");
ask("A restricted round trip","For ~u(x)=2x^2-3~ on ~x\\le0~, find ~u(-4)~ then ~u^{-1}(29)~.",
  "fnMirror",[2,-3,-4,1,2,0],[29,-4],"Choose the non-positive branch on the way back.",
  "~u(-4)=32-3=29~.","Solving ~2x^2-3=29~ gives ~x^2=16~. The permitted input is −4.","ordered");
ask("An unknown shift","For ~f(x)=4x+b~, suppose ~f^{-1}(6)=-2~. Find b.",
  "rrRule",[4,14,6,0],14,"Rewrite this as a forward statement.",
  "~f(-2)=6~ gives ~-8+b=6~.","Hence ~b=14~. The inverse sends 6 to ~(6-14)/4=-2~.");
reason("When is a rule its own inverse?","Which rule is its own inverse on all real numbers?",[-1,8,2,0,0,0],
  ["~f(x)=x+8~","~f(x)=8-x~","~f(x)=8x~"],1,
  "Apply a candidate twice. For subtraction from 8, ~8-(8-x)=x~.","Adding 8 twice adds 16 and multiplying twice multiplies by 64. Only the subtraction rule works.");
ask("Compare coefficients","Let ~f(x)=ax+b~ and ~g(x)=3x-9~. If ~f(g(x))=x~ for every real x, give a then b.",
  "rrRule",[3,-9,3,0],["1/3",3],"Compare the coefficient of x and the constant separately.",
  "~3ax-9a+b=x~ gives ~3a=1~ and ~b=9a~.","Thus ~a=1/3~ and ~b=3~. In reverse ~3(x/3+3)-9=x~.","ordered");
ask("A point shared with its reflection","For ~f(x)=4x-6~, find the x-coordinate of the point where ~f(x)=x~.",
  "fnMirror",[4,-6,2,0,0,1],2,"A point on the mirror line has matching coordinates.",
  "Solve ~4x-6=x~, giving ~3x=6~.","The point is (2, 2). Swapping its coordinates leaves it unchanged.");
ask("Inverse of a composite","Take ~f(x)=2x+1~ and ~g(x)=3x-2~. Find ~(gf)^{-1}(25)~.",
  "fnChain",[2,1,3,-2,0,4,0],4,"Undo g first, then f.",
  "The input to g was ~(25+2)/3=9~.","The input to f was ~(9-1)/2=4~. Forward check gives ~4\\mapsto9\\mapsto25~.");
ask("Resolve a negative branch","Let ~f(x)=9-x^2~ for ~x\\le0~. Give ~f^{-1}(-16)~ then ~f(f^{-1}(-16))~.",
  "fnMirror",[-1,9,-5,1,2,1],[-5,-16],"Isolate the square and keep the correct sign.",
  "Solve ~9-x^2=-16~ to get ~x^2=25~ and ~x=-5~.","The forward rule gives ~9-25=-16~ as required.","ordered");
ask("Read two directions","For ~f(x)=3x-2~ and ~g(x)=x+4~, give ~gf(-1)~ and then ~(gf)^{-1}(11)~.",
  "fnChain",[3,-2,1,4,0,-1,0],[-1,3],"First simplify the composite.",
  "~gf(x)=3x-2+4=3x+2~. At −1 this gives −1.","For the reverse, solve ~3x+2=11~. The starting input was 3.","ordered");

section("Exit check",composite,4,[171,172,173],"Show the intermediate value, preserve exclusions and justify the inverse branch.");
ask("Exit · two stages","For ~f(x)=4-x~ and ~g(x)=x^2+2~, calculate ~gf(7)~ then ~fg(7)~.",
  "fnChain",[-1,4,1,2,1,7,0],[11,-47],"Reverse the order for the second calculation.",
  "First ~f(7)=-3~, so ~g(-3)=11~.","In reverse ~g(7)=51~, so ~f(51)=-47~.","ordered");
ask("Exit · a missing input","For ~p(x)=5x+10~ and ~q(x)=6/x~, which starting input makes ~qp(x)~ undefined?",
  "fnChain",[5,10,6,0,3,1,0],-2,"Identify what would make the second step fail.",
  "We need ~p(x)=0~.","Solve ~5x+10=0~. Input −2 makes division by zero unavoidable.");
ask("Exit · check the branch","A function ~u(x)=x^2-4~ has domain ~x\\le0~. Find ~u^{-1}(12)~ and its forward image in order.",
  "fnMirror",[1,-4,-4,1,2,0],[-4,12],"The inverse returns values from the non-positive branch.",
  "The equation ~x^2-4=12~ gives ~x^2=16~, hence ~x=-4~ on the domain.","The forward check is ~(-4)^2-4=12~.","ordered");

export const functionNotationDeck=assemble(course[124],groups,cards,{model:"fnChain",seed:[2,3,1,-1,1,2,0]},{
  hook:"One machine doubles a number and adds 3. Another squares it and subtracts 1. Can changing the order change the answer even when the starting input is the same?",
  objective:"Read functions and their images, form composites, check domains and verify inverse functions in both directions.",
  success:"I can show which rule acts first, identify a forbidden input, restrict a branch and justify both inverse identities.",
  codes:"E2.13 · E2.5 · E2.3",
  homework:"Create two functions for which order matters. Test them at a fraction and a negative integer. Then choose a branch of a quadratic, find its inverse and test both directions at an endpoint and an interior point.",
  examples,notes:[
    ["Extended","This lesson develops Extended function notation. The full route separates evaluation, missing inputs, composite rules and inverse checks."],
    ["Domain and range","The domain lists permitted inputs. The range contains their actual images. Every permitted input must have exactly one image."],
    ["Signed powers","Insert brackets before applying a power. A reciprocal additionally requires a non-zero denominator."],
    ["Composition","~gf(x)=g(f(x))~. The starting value must belong to the domain of f and its image must be accepted by g."],
    ["Inverse","Exchange input and output, then rearrange. A function must be one-to-one to have an inverse function on its range."],
    ["Two directions","Check both ~f^{-1}(f(x))=x~ and ~f(f^{-1}(y))=y~ on the appropriate domains. The graphs reflect in the line ~y=x~."]
  ]
});
