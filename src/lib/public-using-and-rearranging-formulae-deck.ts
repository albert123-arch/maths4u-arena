import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const simple="equations-formulae",advanced="equations-advanced-formulae",sub="intro-algebra-substitution",
  prisms="mensuration-prisms",circles="mensuration-circles";

section("What is the subject?",simple,4,[1,4],"Identify what must stand alone and name the last operation acting on it.",
  ["A fixed charge","If ~p=4n+11~, subtract 11 from both sides to get ~p-11=4n~. Divide by 4 for ~n=(p-11)/4~."]);
ask("Recover a rim radius","A circular lid has circumference ~19\\pi~ cm. Use ~C=2\\pi r~ to find its radius, then its diameter, in cm.",
  "ufDisc",[8,0,0],[9.5,19],"Divide both sides by the entire coefficient of r.",
  "~r=C/(2\\pi)=19/2=9.5~ cm.","The diameter is ~2r=19~ cm. Its circumference is ~19\\pi~ cm.","ordered");
ask("Isolate a starting amount","A counter reads ~y=x-17~. Write the expression for x in terms of y.",
  "rrRule",[1,-17,35,0],"y+17","Undo the reduction.",
  "Add 17 on both sides of ~y=x-17~.","The right side reduces to x, so ~x=y+17~.","expression");
ask("Reverse a grouped change","For ~p=6(t+4)~, enter an expression for t in terms of p.",
  "rrRule",[6,4,30,1],"p/6-4","Divide before subtracting.",
  "~p/6=t+4~. The four is inside the bracket.","Subtracting 4 gives ~t=p/6-4~.","expression");
ask("All six faces","A closed cuboid has sides a, b and h. Its total area is ~S=2ab+2(a+b)h~. Which formula gives h?",
  "svBox",[4,6,8,0,30],"~h=\\frac{S-2ab}{2(a+b)}~","Remove the identical base and top first.",
  "~S-2ab=2(a+b)h~ counts just the four walls.","Divide by their total width ~2(a+b)~. A physical cuboid has ~a+b>0~.",
  ["~h=\\frac{S-2ab}{2(a+b)}~","~h=\\frac{S}{2(a+b)}-2ab~","~h=\\frac{S-ab}{a+b}~"]);

section("Undo a chain",simple,4,[7,8],"Keep the whole numerator together. Extended Q8 asks how many signed inputs can give the same output.",
  ["Compare the placement of brackets","For ~y=5x-8~, ~x=(y+8)/5~. For ~y=5(x-8)~, ~x=y/5+8~. Check both at ~y=10~."]);
ask("A scaled reading","An instrument uses ~v=7u+11~. Enter the expression for u.",
  "rrRule",[7,11,32,0],"(v-11)/7","Remove the offset.",
  "Subtract 11 to give ~v-11=7u~.","Divide the whole difference by 7. This gives ~u=(v-11)/7~.","expression");
ask("A negative multiplier","Make x the subject of ~s=9-4x~. Enter the expression for x.",
  "rrRule",[-4,9,1,0],"(9-s)/4","Move the negative product to the left.",
  "Adding ~4x~ gives ~s+4x=9~.","Thus ~4x=9-s~, so ~x=(9-s)/4~.","expression");
ask("Clear the whole numerator","Given ~z=(x-8)/3~, enter an expression for x.",
  "lnClear",[1,-8,3,0,5,1,1],"3z+8","Multiply both sides by 3.",
  "~3z=x-8~ after clearing the denominator.","Restore 8, giving ~x=3z+8~.","expression");
ask("Extended · two signed inputs","A calibration has ~y=x^2-8~. For ~y=41~ find all real x.",
  "eqCross",[-7,7,1,3,0],[-7,7],"First isolate the square.",
  "Adding 8 gives ~x^2=49~.","Both −7 and 7 have square 49. No sign restriction is given.");

section("Work with letters",simple,4,[12,15],"Keep unknown constants as letters. Test the new rule with a numerical example.",
  ["One expression twice","Given ~w=2(r-b)~, dividing by 2 gives ~r-b=w/2~, so ~r=b+w/2~."]);
ask("Find the intercept","A sensor uses ~y=8x+c~. Enter c in terms of x and y.",
  "rrRule",[8,6,30,0],"y-8x","Treat 8x as one term.",
  "Subtract ~8x~ from both sides.","This leaves ~c=y-8x~. For ~x=3,y=30~ this is 6.","expression");
ask("Make the offset visible","Given ~y=3(x+b)~, enter b in terms of x and y.",
  "rrRule",[3,5,24,1],"y/3-x","Remove the factor of 3 first.",
  "Dividing gives ~y/3=x+b~.","Subtract x to obtain ~b=y/3-x~.","expression");
ask("A total under a bar","Use ~m=(a+b+c)/3~ to express c in terms of m, a and b.",
  "lnClear",[1,12,3,0,8,1,1],"3m-a-b","Recover the total of all three values.",
  "Multiplying by 3 gives ~3m=a+b+c~.","Subtract the other two values to obtain ~c=3m-a-b~.","expression");
ask("An angle sum","A triangle has angles x°, y° and ~2t~°. Enter t in terms of x and y.",
  "rrRule",[1,45,90,0],"(180-x-y)/2","The third angle is twice t.",
  "From ~x+y+2t=180~ obtain ~2t=180-x-y~.","Halve this angle to get ~t=(180-x-y)/2~. The lab uses half of the angle sum, with coefficient 1 for t.","expression");
ask("Remove a negative bracket","Use ~p=-2(r-5)~ to express r in terms of p.",
  "rrRule",[-2,-5,12,1],"5-p/2","Divide by negative two.",
  "~r-5=-p/2~.","Restore 5 to obtain ~r=5-p/2~. This gives −1 at ~p=12~.","expression");
ask("Cost after discount","A pass costs p dollars before a 20% discount. Its final cost is q dollars. Express p in terms of q.",
  "lnBalance",[4,0,0,40,8,1],"5q/4","The retained fraction is four fifths.",
  "Write ~q=4p/5~ and multiply by 5.","Divide ~5q=4p~ by 4 to give ~p=5q/4~.","expression");
ask("Calibration check","For ~v=12-3(u+2)~, enter the expression for u in terms of v.",
  "rrRule",[-3,6,0,0],"(6-v)/3","Expand to see a single constant.",
  "The right side is ~12-3u-6=6-3u~.","Now ~3u=6-v~, giving ~u=(6-v)/3~.","expression");

section("Substitute last",simple,4,[19,22],"Rearrange using letters. Substitute the given numbers into the new rule, checking units and signs.",
  ["Find a starting speed","From ~v=u+at~ obtain ~u=v-at~. With ~v=25~, ~a=3~ and ~t=6~, the initial speed is ~25-18=7~ in matching units."]);
function reverse(title:string,words:string,a:number,b:number,y:number,bracket=false){
  const offset=b<0?"-"+Math.abs(b):"+"+b;
  const x=bracket?y/a-b:(y-b)/a;
  ask(title,words+" Use ~y="+a+(bracket?"(x"+offset+")":"x"+offset)+"~. Rearrange for x and find x at ~y="+y+"~.",
    "rrRule",[a,b,y,Number(bracket)],x,bracket?"Divide the output by the outside multiplier.":"Undo the constant term before dividing.",
    (bracket?"Divide both sides by "+a+" before isolating x. The rule is ~x=y/("+a+")-("+b+")~.":"First isolate the product. The rule is ~x=(y-("+b+"))/("+a+")~."),
    "Substitute ~y="+y+"~ to get ~x="+x+"~. Check by evaluating the original rule at this input.");
}
reverse("Light meter","The display y includes a fixed adjustment.",4,7,53);
reverse("Frozen scale","A temperature scale has a negative offset.",5,-16,-31);
reverse("Tripled correction","A correction is made before the scale factor.",3,-4,21,true);
reverse("A reversing dial","As the input increases, the pointer moves down.",-6,9,-18);
reverse("Rescale the sum","A monitor enlarges a shifted input.",8,5,20,true);
ask("Bus hire charge","The price p dollars for t hours is ~p=35+10t~. Express t in terms of p, then find the time in hours for $80. Enter the time.",
  "rrRule",[10,35,80,0],4.5,"The fixed charge is paid once.",
  "~p-35=10t~ gives ~t=(p-35)/10~.","At $80 the time is ~45/10=4.5~ hours.");
ask("An average speed","Use ~s=d/t~ with distance 126 km and speed 72 km/h. Find the time in hours and the same time in minutes.",
  "rrRule",[4,0,7,0],[1.75,105],"Multiply by t then divide by the speed.",
  "~t=d/s=126/72=7/4~ hours.","That is 1.75 hours. Multiplying by 60 gives 105 minutes.","ordered");
ask("Trapezium survey","A trapezium has area 72 m² and parallel sides of lengths 9 m and 15 m. Use ~A=(a+b)h/2~ to find h in m.",
  "rrRule",[12,0,72,0],6,"Multiply by 2 and divide by the sum of parallel sides.",
  "~h=2A/(a+b)~.","Substitution gives ~144/24=6~ m.");
ask("Average after a retest","The mean m of scores 14, 16, 20 and x is 17. Find x using ~m=(50+x)/4~.",
  "lnClear",[1,50,4,0,17,1,1],18,"Recover the four-score total.",
  "~x=4m-50~ after clearing the denominator.","Substitute 17. The missing score is ~68-50=18~.");
ask("Start of a journey","For uniform acceleration, ~v=u+at~. When ~t=8~ s and ~a=-1.5~ m/s², the final speed is 7 m/s. Find u in m/s.",
  "rrRule",[1,-12,7,0],19,"Subtract a negative change.",
  "~u=v-at~. The signed change is ~(-1.5)(8)=-12~ m/s.","The starting speed is ~7-(-12)=19~ m/s.");

section("Rotate the solid",prisms,5,[26,29],"Identify the base and its perpendicular height before rearranging. A prism and a pyramid with the same base and height have different volumes.",
  ["Perpendicular length","A prism of volume 150 cm³ and cross-section 25 cm² has length ~L=V/A=6~ cm. Rotate it to identify the repeated cross-section."]);
ask("A pyramid in a display","The formula for a square pyramid is ~V=b^2h/3~. Choose the formula for its perpendicular height h.",
  "svPyramid",[6,8,35],"~h=3V/b^2~","Clear the denominator.",
  "Multiply by 3 to give ~3V=b^2h~.","Divide by the square base area. Thus ~h=3V/b^2~.",["~h=V/(3b^2)~","~h=3V/b^2~","~h=3V/b~"]);
ask("A tapered container","A cone has volume ~V=\\pi r^2h/3~. Its radius is positive. Choose the formula for h.",
  "svCone",[3,7,55],"~h=\\frac{3V}{\\pi r^2}~","Rotate the cone to distinguish vertical height from slant length.",
  "Clear the 3 to get ~3V=\\pi r^2h~.","Divide both sides by the base area ~\\pi r^2~.",
  ["~h=\\frac{V}{3\\pi r^2}~","~h=\\frac{3V}{\\pi r}~","~h=\\frac{3V}{\\pi r^2}~"]);
ask("A wedge of resin","A right triangular prism has volume 336 cm³. Its triangular end has base 8 cm and perpendicular height 7 cm. Find the length in cm.",
  "svPrism",[8,7,10,45],12,"Make length the subject of V = bhL/2.",
  "Rearrange to ~L=2V/(bh)~.","The length is ~672/(8\\times7)=12~ cm.");
ask("A stackable crate","A closed cuboid encloses 720 cm³ and has base 9 cm by 8 cm. Find its height in cm, then its total surface area in cm².",
  "svBox",[9,8,6,0,30],[10,484],"First use V = lwh. Then count three pairs of opposite faces.",
  "~h=V/(lw)=720/72=10~ cm.","~S=2(72+90+80)=484~ cm².","ordered");
ask("The triangular end","A triangular prism has volume 560 cm³ and length 14 cm. One side of its triangular end is 10 cm. Find the perpendicular height to this side in cm.",
  "svPrism",[10,6,14,50],8,"The repeated cross-sectional area is V divided by length.",
  "Use ~h=2V/(bL)~.","Substitute to obtain ~1120/(10\\times14)=8~ cm.");

section("Forward then reverse",sub,4,[31,35],"Use the same rule in both directions. Extended Q34–36 introduce square roots of circular areas.",
  ["A cycle journey","Use ~d=vt~. At 12 km/h for 2.5 h the distance is 30 km. To travel the same distance at 15 km/h, ~t=d/v=2~ hours."]);
ask("A regular tariff","A loading company charges ~C=9+4m~ dollars for a load of m kg. Calculate C when ~m=7.5~.",
  "rrRule",[4,9,39,0],39,"Multiply by the mass before adding the fee.",
  "Substitute to get ~9+4(7.5)~.","The mass charge is $30. Add $9 to get $39.");
ask("Work back from a receipt","A different tariff is ~C=14+5m~. A bill is $66.50. Find the load in kg.",
  "lnMachine",[10,28,133,0],10.5,"Rearrange for m in dollars before inserting values.",
  "~m=(C-14)/5~. The lab doubles the equation to use whole numbers.","The mass is ~(66.50-14)/5=10.5~ kg.");
ask("Find the rate instead","Use ~C=9+km~. A 12 kg parcel costs $45. Find k in dollars per kg.",
  "rrRule",[12,9,45,0],3,"Separate the part of the cost that depends on mass.",
  "~k=(C-9)/m~.","Substitute to get ~36/12=3~ dollars per kg.");
ask("Extended · area of a medal","A circular medal has face area ~20.25\\pi~ cm². Find its radius in cm.",
  "ufDisc",[3,1,0],4.5,"Remove π before taking the square root.",
  "~r^2=A/\\pi=20.25~.","The positive radius is ~\\sqrt{20.25}=4.5~ cm.");
ask("Extended · diameter of a pond","A circular pond has area ~49\\pi~ m². Find its diameter in metres.",
  "paRing",[0,5],14,"The positive square root gives the radius.",
  "~r=\\sqrt{A/\\pi}=7~ m.","The diameter is ~2r=14~ m.");
ask("Extended · empty centre","A metal ring has outer radius 10 cm and area ~64\\pi~ cm². Find the inner radius in cm.",
  "paRing",[4,6],6,"Subtract the hole area from the larger disc.",
  "From ~A=\\pi(100-r^2)~ obtain ~r^2=100-A/\\pi~.","Hence ~r^2=36~. The inner radius must be positive, so it is 6 cm.");
ask("Reading a rail gauge","A gauge shows ~y=(x+14)/8~. Find x for a reading of 3.5.",
  "lnMove",[1,14,0,28,1],14,"Multiply the reading by 8 before subtracting the offset.",
  "~x=8y-14~.","Substitution gives ~8(3.5)-14=14~.");

section("Extended · choose the inverse",advanced,4,[38,42],"Squaring can hide a sign. The square root symbol itself always returns the non-negative root.",
  ["A fork in the route","~x^2=16~ has two roots. In contrast ~\\sqrt{x}=4~ gives just ~x=16~. Check the permitted inputs before choosing a sign."]);
ask("A length from a square","Given ~y=x^2+7~, find the non-negative x when ~y=56~.",
  "rrSquare",[7,56,1],7,"Isolate the square before using a root.",
  "Subtract 7 to obtain ~x^2=49~.","Here ~x\\ge0~, so ~x=7~.");
ask("No sign stated","Use ~p=h^2-18~ with ~p=46~. Find all possible real h.",
  "rrSquare",[-18,46,0],[-8,8],"Undo subtraction first.",
  "~h^2=46+18=64~.","Both signed roots work. They are −8 and 8.");
ask("Radius as the subject","A circular plate has area A. Which expression gives its positive radius?",
  "ufDisc",[5,1,0],"~\\sqrt{A/\\pi}~","The radius is squared before multiplication by π.",
  "~A=\\pi r^2~ gives ~r^2=A/\\pi~.","Take the positive square root of the entire quotient.",
  ["~\\sqrt{A}/\\pi~","~\\sqrt{A/\\pi}~","~A/(2\\pi)~"]);
ask("Scale after taking a root","Use ~y=5\\sqrt{x}+6~ with ~y\\ge6~. Enter an expression for x.",
  "rrRoot",[5,6,21,0],"((y-6)/5)^2","Divide by 5 before squaring.",
  "~\\sqrt{x}=(y-6)/5~ after subtracting 6 and dividing.","Squaring gives ~x=((y-6)/5)^2~.","expression");
ask("Scale inside the root","For ~y=\\sqrt{5x}+6~ with ~y\\ge6~, enter an expression for x.",
  "rrRoot",[5,6,21,1],"(y-6)^2/5","Square to undo the root before dividing.",
  "Isolate ~\\sqrt{5x}=y-6~. Now ~5x=(y-6)^2~.","Divide by 5 to obtain ~x=(y-6)^2/5~.","expression");

section("Extended · both branches",advanced,4,[46,49],"Find both signed square roots of a positive number. If a bracket was squared, undo its shift for each branch.",
  ["Shift the centre","~(x-3)^2=16~ means ~x-3=4~ or ~x-3=-4~. The solutions 7 and −1 are equally far from 3."]);
function branches(title:string,formula:string,line:string,centre:number,dist:number){
  const lo=centre-dist,hi=centre+dist;
  ask(title,formula+" Find all real x.","eqCross",[lo,hi,1,centre,0],[lo,hi],
    "Isolate the squared quantity before taking both signs.",
    line+" The distance from "+centre+" is "+dist+".",
    "Subtract and add "+dist+" to the centre "+centre+". The solutions are "+lo+" and "+hi+".");
}
branches("Remove a scale factor","Use ~p=3x^2+8~ at ~p=83~.","Subtract 8 and divide by 3 to give ~x^2=25~.",0,5);
branches("Negative leading coefficient","Let ~w=27-2x^2~ and ~w=-5~.","Rearrange to ~2x^2=32~, hence ~x^2=16~.",0,4);
branches("Halved square","For ~z=x^2/2-3~ use ~z=15~.","Add 3 and double the result, so ~x^2=36~.",0,6);
branches("Move both branches","Given ~p=(x-4)^2+5~, take ~p=54~.","Subtract 5 to obtain ~(x-4)^2=49~.",4,7);
branches("A negative centre","In ~d=2(x+5)^2~ set ~d=18~.","Divide by 2 so that ~(x+5)^2=9~.",-5,3);
branches("A square of a product","For ~v=(2x-6)^2~ set ~v=100~.","Factor out 2 inside the square. Divide by 4 for ~(x-3)^2=25~.",3,5);
branches("One root at zero","For ~p=16-(x+4)^2~ use ~p=0~.","Rearrange to ~(x+4)^2=16~.",-4,4);

section("Extended · principal roots",advanced,5,[54,57],"Check that the isolated square root is non-negative. Then square, undo any factors and substitute back.",
  ["Check before squaring","~3+\\sqrt{x}=1~ would give ~\\sqrt{x}=-2~, which is impossible. The candidate 4 from squaring gives 5 in the original rule."]);
function radical(title:string,a:number,b:number,y:number,inside:boolean){
  const diff=y-b,den=inside?a:a*a,x=diff*diff/den;
  const root=inside?"\\sqrt{"+a+"x}":a+"\\sqrt{x}";
  ask(title,"For ~y="+root+(b<0?"-":"+")+Math.abs(b)+"~, find x when ~y="+y+"~.","rrRoot",[a,b,y,Number(inside)],x,
    "First undo the constant. Check that the remaining term is non-negative.",
    "The root term satisfies ~"+root+"="+diff+"~. Squaring both sides gives ~"+den+"x="+diff**2+"~.",
    "Divide by "+den+" to get ~x="+x+"~. Substitution gives the required reading of "+y+".");
}
radical("Three times a root",3,4,16,false);
radical("A multiplier of nine inside",9,-5,7,true);
radical("A reading below zero",2,-17,-3,false);
radical("Exactly at the limit",7,12,12,true);
radical("A fractional radicand",4,9,15,false);
radical("Six inside the radical",6,2,14,true);
radical("A negative adjustment",5,-8,17,false);
ask("False result after squaring","A student claims ~x=9~ solves ~\\sqrt{x}+8=5~. How many real solutions does this equation have?",
  "rrRoot",[1,8,5,1],0,"Check the sign before squaring.",
  "The isolated root would be −3, impossible for a real principal square root.","Substituting 9 gives 11. There are zero real solutions.");
ask("Move the constant under the root","Use ~y=\\sqrt{x+12}~ with ~y=8~. Calculate x.",
  "rrSquare",[-12,52,1],52,"Square both sides before subtracting 12.",
  "We have ~y^2=x+12~, so ~x=y^2-12~.","Substitute ~y=8~ to obtain ~x=64-12=52~. In the lab the input and output trade places.");
branches("Compare two times","An algebraic time shift obeys ~k=3(x-6)^2-2~. Take ~k=46~. Negative shifts are allowed.","Add 2 and divide by 3, obtaining ~(x-6)^2=16~.",6,4);

section("Extended · collect and divide",advanced,5,[60,64],"Write down any excluded values. Move all terms containing the new subject to one side and factor it out.",
  ["One variable on two sides","In ~ax+b=cx+d~, collect to get ~(a-c)x=d-b~. Divide only when ~a\\ne c~. If ~a=c~, compare b with d."]);
ask("Repeated variable","Make x the subject of ~ax+5=3x+17~ for ~a\\ne3~. Evaluate x for ~a=7~, then state the excluded a for the division.",
  "ufTerms",[7,5,3,17,0],[3,3],"Subtract 3x and 5.",
  "~(a-3)x=12~ gives ~x=12/(a-3)~.","At ~a=7~, ~x=3~. The divisor vanishes at ~a=3~, when the original equation is inconsistent.","ordered");
ask("Removing two brackets","From ~5(x+b)=2x+21~ make x the subject. Enter the expression for x.",
  "lnExpand",[5,1,3,1,2,21,1],"(21-5b)/3","Expand before collecting.",
  "~5x+5b=2x+21~ gives ~3x=21-5b~.","Divide by 3 for ~x=(21-5b)/3~.","expression");
ask("A quotient with a shift","Given ~y=42/(x-3)~, find x at ~y=6~ and then the forbidden value of x.",
  "rrDiv",[42,-3,6],[10,3],"The denominator must be non-zero.",
  "~x-3=42/y~. Hence ~x=3+42/6=10~.","The original denominator is zero at 3. Substituting 10 gives 6.","ordered");
ask("The subject in two places","Given ~y=(2x+15)/(x+1)~, find x when ~y=3~. Then give the excluded x.",
  "rrCollect",[2,15,1,3],[12,-1],"Multiply both sides by x + 1 where x is not −1.",
  "~yx+y=2x+15~ gives ~(y-2)x=15-y~.","At ~y=3~, ~x=12~. It differs from the excluded input −1.","ordered");
ask("A cancelling numerator","How many real values of x satisfy ~(4x+8)/(x+2)=3~?",
  "rrCollect",[4,8,2,3],0,"Test any candidate in the original denominator.",
  "Cross multiplication gives ~4x+8=3x+6~, hence ~x=-2~.","That input makes the quotient undefined. Every permitted input gives 4, so there are no solutions.");
ask("Quadratic after collecting","For ~p=x^2+3x~ and ~p=2x+42~, find all common values of x.",
  "eqCross",[-7,6,1,2,0],[-7,6],"Eliminate p.",
  "Subtract the second expression to get ~x^2+x-42=0~.","Factor as ~(x+7)(x-6)=0~. The roots are −7 and 6.");

section("Extended · verify the domain",advanced,4,[68,70],"Return each candidate to the original formula. Check the output sign and each denominator.",
  ["A missing input","For ~y=(x+2)/(x+2)~, every permitted input gives 1. The input −2 remains excluded, even after cancelling."]);
ask("A non-negative result","For ~p=7-\\sqrt{x}~, make x the subject and evaluate it when ~p=2~.",
  "rrRoot",[1,0,5,1],25,"Move the root to the other side.",
  "~\\sqrt{x}=7-p~ requires ~p\\le7~. Thus ~x=(7-p)^2~.","At ~p=2~, the answer is 25. Check ~7-\\sqrt{25}=2~.");
ask("Moving the entire factor","Given ~t=\\sqrt{3x}-4~ at ~t=5~, find x.",
  "rrRoot",[3,-4,5,1],27,"Add 4 before squaring.",
  "~3x=(t+4)^2~ and ~t\\ge-4~.","Divide 81 by 3. The result ~x=27~ gives ~\\sqrt{81}-4=5~.");
ask("An unavailable output","For ~y=(5x+4)/(x-2)~, give the excluded input x and then the output y that can never be obtained.",
  "rrCollect",[5,4,-2,5],[2,5],"Compare the x coefficients after multiplying through.",
  "The input 2 makes the denominator zero. For permitted x, ~(y-5)x=4+2y~.","At ~y=5~ this reads ~0=14~. Every other y gives ~x=(4+2y)/(y-5)~, which cannot equal 2.","ordered");
ask("An offset and a square","A non-negative variable r satisfies ~Q=4r^2-13~. Calculate r when ~Q=68~.",
  "rrSquare",[0,81,1],4.5,"You can take the square root of the whole product.",
  "~(2r)^2=Q+13=81~. Choose the non-negative root.","Now ~2r=9~. Divide by 2 to get 4.5.");
ask("Match the coefficients","For ~ax+9=4x+d~, give a then d so that every real x works.",
  "ufTerms",[4,9,2,13,0],[4,9],"Make both the variable terms and constants identical.",
  "~(a-4)x=d-9~ must hold even for ~x=0~, so ~d=9~.","The coefficient ~a-4~ must then vanish. Thus ~a=4~ and ~d=9~.","ordered");

section("Extended · a physical answer",advanced,4,[72,75],"Keep units consistent through the calculation. A time since release, a mass or a radius cannot be negative.",
  ["A length conversion","If a formula needs metres, a 35 cm side becomes 0.35 m before squaring. Its square is 0.1225 m²."]);
ask("Two scales on a dial","A dial reads ~y=8x+3~, with x in metres. When the dial shows 47 find x in centimetres.",
  "rrRule",[8,3,47,0],550,"First solve in metres.",
  "~x=(y-3)/8=5.5~ m.","Multiply by 100 to obtain 550 cm.");
ask("A time in seconds","A controller displays ~p=6t-5~, where t is measured in minutes. When ~p=16~ find t in seconds.",
  "rrRule",[6,-5,16,0],210,"Reverse the formula before changing units.",
  "~t=(p+5)/6=3.5~ minutes.","There are 60 seconds in a minute, so ~3.5(60)=210~ seconds.");
ask("Weigh an ingredient","A kitchen sensor reads ~s=4(m+2)~ where m is in kilograms. Find m in grams when ~s=11~.",
  "rrRule",[4,2,11,1],750,"Divide by 4 before subtracting.",
  "~m=s/4-2=0.75~ kg.","Multiply by 1000 to get 750 g.");
ask("Recover the input depth","A well gauge has ~D=58-2h~, where h is in cm. At ~D=21~ find h in millimetres.",
  "rrRule",[-2,58,21,0],185,"Isolate the positive quantity 2h.",
  "~h=(58-D)/2=18.5~ cm.","One cm is 10 mm. The depth is 185 mm.");
ask("Stopping distance model","A model gives ~d=v^2/8~ metres for a speed v in m/s. Calculate d at ~v=12~, then the speed at ~d=32~. Give the answers in order.",
  "eqCross",[-16,16,1,12,0],[18,16],"Use the formula forwards and backwards.",
  "~d=12^2/8=18~ m. Rearranging gives ~v^2=8d~.","At 32 m the speed is ~\\sqrt{256}=16~ m/s. Speed is non-negative.","ordered");
ask("The sign in the model","A distance is modelled by ~d=2t^2~ where t is time since a switch closed. Which rule recovers t?",
  "rrSquare",[0,36,0],"~t=\\sqrt{d/2}~","Time since an event has a sign restriction.",
  "Dividing by 2 gives ~t^2=d/2~.","Use the non-negative branch because the timing starts when the switch closes.",
  ["~t=-\\sqrt{d/2}~","~t=\\sqrt{d/2}~","~t=\\sqrt{d}/2~"]);

section("Extended · circular measurements",circles,5,[79,82],"Leave π exact while rearranging. Convert a squared or cubed unit with the corresponding power of the length factor.",
  ["One litre","A litre is 1000 cm³. A cylinder with radius 5 cm holds one litre to depth ~1000/(25\\pi)=40/\\pi~ cm."]);
ask("Height of a cylindrical roll","A cylinder of radius 6 cm has volume ~540\\pi~ cm³. Find its height in centimetres.",
  "svCylinder",[6,10,2,30],15,"Use the circular cross-sectional area.",
  "~h=V/(\\pi r^2)~.","Divide ~540\\pi~ by ~36\\pi~ to obtain 15 cm.");
ask("Recover a cylinder radius","For a cylinder of positive height h and volume V, choose the radius formula.",
  "svCylinder",[5,9,2,60],"~r=\\sqrt{V/(\\pi h)}~","Isolate the square before taking its positive root.",
  "~V=\\pi r^2h~ implies ~r^2=V/(\\pi h)~.","The physical radius is the positive square root.",
  ["~r=\\sqrt{V}/(\\pi h)~","~r=V/(2\\pi h)~","~r=\\sqrt{V/(\\pi h)}~"]);
ask("Area in square metres","The circular base of a mosaic has area ~1.44\\pi~ m². Give its radius in centimetres.",
  "ufDisc",[100,1,1],120,"Take the root while the area is still in square metres.",
  "~r=\\sqrt{1.44}=1.2~ m.","Convert the length by multiplying by 100. The radius is 120 cm.");
ask("From millimetres to area","A circular gear has circumference ~240\\pi~ mm. Find its radius in cm and the coefficient of π in its area in cm².",
  "ufDisc",[10,0,0],[12,144],"Convert the radius before finding the area.",
  "~r=C/(2\\pi)=120~ mm or 12 cm.","The area is ~12^2\\pi=144\\pi~ cm².","ordered");
ask("Changing area units","Which area in m² equals ~900\\pi~ cm²?",
  "ufDisc",[30,1,0],"~0.09\\pi~","Square the length conversion.",
  "One square metre contains ~100^2=10\\,000~ cm².","Divide the coefficient 900 by 10 000 to get ~0.09\\pi~ m².",["~9\\pi~","~0.09\\pi~","~0.3\\pi~"]);
ask("Water in a round tank","A cylindrical tank holds ~4\\pi~ litres to depth 10 cm. Find the internal radius in cm using 1000 cm³ per litre.",
  "svCylinder",[14,10,1,55],20,"Convert the volume to cubic centimetres.",
  "~V=4000\\pi~ cm³. Then ~r^2=V/(\\pi h)=400~.","Choose the positive root. The internal radius is 20 cm.");

section("Exit check",simple,4,[83,84,85],"Rearrange, substitute and test the result against the stated conditions.");
ask("Exit · express the input","For ~y=9-6x~, enter x in terms of y.",
  "rrRule",[-6,9,3,0],"(9-y)/6","Isolate 6x first.",
  "Move ~6x~ to the left and y to the right to get ~6x=9-y~.","Thus ~x=(9-y)/6~.","expression");
ask("Exit · recover the height","A triangle of base 16 cm has area 88 cm². Find its perpendicular height in cm.",
  "rrTriangle",[16,8,35,0],11,"Multiply the area by 2 before dividing by the base.",
  "From ~A=bh/2~, obtain ~h=2A/b~.","Then ~h=176/16=11~ cm.");
ask("Exit · Extended quotient","Given ~y=(3x+14)/(x+2)~, find x when ~y=5~ and then the excluded input.",
  "rrCollect",[3,14,2,5],[2,-2],"Keep x + 2 non-zero when clearing the fraction.",
  "~5x+10=3x+14~ gives ~2x=4~ and ~x=2~.","Check ~20/4=5~. The excluded input is −2.","ordered");

export const usingFormulaeDeck=assemble(course[123],groups,cards,{model:"ufDisc",seed:[25,0,0]},{
  hook:"A dial shows circumference in cm. Another shows area in cm². If both readings are divided by 100, have both instruments switched to metres correctly?",
  objective:"Change the subject of a formula, substitute values and check any restrictions on inputs, outputs and measurement units.",
  success:"I can undo operations in reverse order, collect a repeated subject and explain when I need both roots or just one.",
  codes:"C2.5 / E2.5 · C2.1 / E2.1 · E2.5",
  homework:"Write a conversion rule with a scale factor and an offset. Test its inverse with two inputs. For Extended, create a quotient with a forbidden input and show why one output is unavailable.",
  examples,notes:[
    ["Core route","Use Q1–7, Q9–33, Q37 and Q83–84. Start with numerical substitution, then check each symbolic rule."],
    ["One operation at a time","Apply the same operation to both sides. Keep a sum together if it is multiplied or divided as a whole."],
    ["Units","Convert lengths before calculating areas or volumes, or square and cube the conversion factor as needed."],
    ["Extended · branches","~x^2=p~ has two real solutions for positive p. The symbol ~\\sqrt{p}~ denotes just the non-negative one."],
    ["Extended · collect","In ~ax+b=cx+d~, factor out x to obtain ~(a-c)x=d-b~. If ~a=c~, check the constants instead of dividing."],
    ["Extended · exclude","A solution must leave every original denominator non-zero. Check signs before squaring a root equation."]
  ]
});
