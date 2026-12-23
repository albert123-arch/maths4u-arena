import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const model="equations-model",linear="equations-linear",quadratic="equations-quadratic",
  graphs="graphs-functions-quadratic-plots",surface="mensuration-prism-surface";

section("Group the words",model,4,[1,5],"Let x stand for the input. Try a small number to check which operation happens first.",
  ["An order ticket","A ticket costs $x. Three tickets plus a single $2 booking fee cost ~3x+2~. Three separate fees would give ~3(x+2)~."]);
ask("Triple the new amount","A machine adds 4 to the input x, then triples the result. Select the output expression.",
  "lnMachine",[3,4,30,1],"3(x + 4)","Draw a box around the amount to be tripled.",
  "The amount after one step is ~x+4~.","Three copies of that amount give ~3(x+4)~.",["3x + 4","3(x + 4)","4x + 3"]);
ask("Ignore the order?","Starting at 8, multiply by 5 then add 2. A second machine adds 2 before multiplying by 5. Give the two outputs in order.",
  "lnMachine",[5,2,42,0],[42,50],"Draw two paths from the same input.",
  "Multiplication first gives ~5(8)+2=42~.","Addition first gives ~5(8+2)=50~. The second machine adds five lots of 2.","ordered");
ask("The final deduction","A team triples its score then loses 7 points. It finishes with 38. How many points did it start with?",
  "lnMachine",[3,-7,38,0],15,"Restore the 7 points before sharing.",
  "With x starting points, ~3x-7=38~.","Add 7 to get ~3x=45~, so ~x=15~.");
ask("Subtract from a fixed number","I subtract twice x from 30. Which expression describes the amount left?",
  "lnBalance",[-2,30,0,18,6,1],"30 − 2x","What did you have before subtracting?",
  "Begin with 30 and take away the product ~2x~.","The result is ~30-2x~. At ~x=6~ the remainder is 18.",["2x − 30","2(30 − x)","30 − 2x"]);
ask("Two copies after a cut","I reduce a length by 9 cm and double what remains to get 34 cm. Find the original length in cm.",
  "lnMachine",[2,-9,34,1],26,"Halve the final length.",
  "If x is the original length then ~2(x-9)=34~.","One copy measures 17 cm. Restore 9 cm to obtain 26 cm.");

section("Reverse a sequence",linear,4,[6,10],"Write an equation, undo the last step first and check by substitution.",
  ["An empty jar","Five identical scoops and an 80 g jar weigh 155 g. ~5x+80=155~ gives ~5x=75~, so one scoop has mass 15 g."]);
function undo(title:string,words:string,a:number,b:number,out:number,inside:boolean){
  const sum=(b<0?"-":"+")+Math.abs(b),first=inside?out/a:out-b,x=inside?first-b:first/a;
  ask(title,words+" The result is "+out+". Find the input x.","lnMachine",[a,b,out,Number(inside)],x,
    inside?"Undo the outside multiplication first.":"Remove the final change first.",
    (inside?"~"+a+"(x"+sum+")="+out+"~. Divide by "+a+" to get ~x"+sum+"="+first+"~.":"~"+a+"x"+sum+"="+out+"~. Isolate the product to get ~"+a+"x="+first+"~."),
    (inside?"Undo the change of "+b:"Divide by "+a)+". This gives ~x="+x+"~. Check by substituting it into the original expression.");
}
undo("A negative finish","Multiply by 4 and subtract 11.",4,-11,-23,false);
undo("Enlarge the difference","Subtract 6 and then multiply by 7.",7,-6,49,true);
undo("A bonus after scaling","Multiply by 8 and add 3.",8,3,47,false);
undo("Below zero before doubling","Add 8 and double the sum.",2,8,-10,true);
ask("One quarter remains","Subtract 7 from a number and divide the difference by 4. The output is 6. Find the number.",
  "lnClear",[1,-7,4,0,6,1,1],31,"Multiply both sides by 4.",
  "The equation is ~\\frac{x-7}{4}=6~. Hence ~x-7=24~.","Add 7 to get 31. The check is ~(31-7)/4=6~.");
ask("Fifth then a fee","One fifth of a fund plus $9 makes $23. How many dollars are in the fund?",
  "lnClear",[1,0,5,0,14,1,1],70,"Take away the $9 before multiplying.",
  "Let x be the fund in dollars. ~x/5+9=23~ gives ~x/5=14~.",
  "Five equal portions total $70.");
undo("Scaling a small amount","Multiply by 6 and subtract 14.",6,-14,1,false);
undo("Five copies of the sum","Increase the input by 12 and multiply the new number by 5.",5,12,0,true);
ask("Back through three gates","I add 2, multiply the sum by 3 and subtract 8. My final value is 10. Find my starting number.",
  "lnMachine",[3,2,18,1],4,"Change the final value back into a product first.",
  "From ~3(x+2)-8=10~ obtain ~3(x+2)=18~.","Divide by 3 to get 6, then subtract 2. The start was 4.");

section("Name the unit",model,4,[15,18],"Choose a single unknown with units. Distinguish one fixed charge from a cost paid for every item.",
  ["A coach fare","A group pays $18 to reserve a coach and $7 per passenger. For a total of $81, ~18+7p=81~, so 9 passengers travel."]);
ask("A print run","Binding costs $4 per booklet. The printer charges $13 once for the design. Which equation gives the number n of booklets for $65?",
  "lnMachine",[4,13,65,0],"4n + 13 = 65","Use one copy of the design charge.",
  "Binding n copies costs ~4n~ dollars.","The complete bill is ~4n+13=65~. It pays for 13 copies.",["4(n + 13) = 65","4n + 13 = 65","13n + 4 = 65"]);
ask("Cups on a tray","An empty tray weighs 350 g. With six identical cups it weighs 1.13 kg. Find the mass of a cup in grams.",
  "lnMachine",[6,35,113,0],130,"Convert both masses to grams or to tens of grams.",
  "With x in tens of grams, ~6x+35=113~ and ~6x=78~.","One cup is 13 tens of grams, which is 130 g.");
ask("A swimming pass","Entry costs $6. A swimmer pays for a locker and entry with $10 and gets $1.60 change. Find the locker charge in dollars.",
  "lnMove",[1,60,0,84,1],2.4,"Find the amount actually spent.",
  "The total is ~10-1.60=8.40~ dollars.","In tenths of a dollar ~60+x=84~. The charge is 24 tenths or $2.40.");
ask("Unused seats","A hall has 9 equal rows. With 97 people seated, 11 places are free. How many places are in each row?",
  "lnMachine",[9,-11,97,0],12,"Let x count seats, including empty ones, in one row.",
  "The occupied count is ~9x-11=97~.","There are 108 seats. Each row holds 12.");
ask("The original ribbon","Five lengths of 1.4 m are used from a roll. Another 60 cm remains. Find its original length in metres.",
  "lnMove",[1,-70,0,6,1],7.6,"Work in tenths of a metre.",
  "The pieces use ~5(14)=70~ tenths. For a total x in tenths, ~x-70=6~.","The original roll had 76 tenths or 7.6 m.");
ask("Extra distance","A walker covers 3 km and then walks at 4 km/h for t hours. The total distance is 13 km. Find t in hours.",
  "lnMachine",[4,3,13,0],2.5,"The initial distance is independent of t.",
  "The distance model is ~3+4t=13~.","The remaining 10 km takes ~10/4=2.5~ hours.");
ask("Mosaic repair","A square panel has 64 positions. Four equal packs of tiles are used and 8 positions remain bare. Find the number of tiles in each pack.",
  "lnMachine",[4,8,64,0],14,"Count the bare positions as part of the panel.",
  "If there are x tiles per pack, ~4x+8=64~.","The packs contain 56 tiles altogether, so each holds 14.");
ask("Change the starting point","After falling by 3°C each hour for 5 hours, the temperature is −8°C. Find the initial temperature in °C.",
  "lnMove",[1,-15,0,-8,1],7,"Use a signed temperature change.",
  "Write ~T-5(3)=-8~.","Restore the fall of 15°C. The initial reading was 7°C.");

section("Two expressions",model,5,[23,24,26],"Use the same variable for both prices. When finding the perimeter count opposite sides twice.",
  ["Equal costs","Two shops quote ~9+2n~ and ~3+3n~ dollars. Set the quotes equal. At 6 items both are $21."]);
ask("A picture frame","A rectangular frame has perimeter 86 cm. Its long edge is 7 cm longer than its short edge. Find the lengths in cm, shorter first.",
  "eqSides",[12,7,0],[18,25],"The two different sides total half the perimeter.",
  "Let x be the width. Then ~x+(x+7)=43~ gives ~2x=36~.","The sides are 18 and 25 cm. Twice their sum is 86 cm.","ordered");
ask("Museum hire","Studio A charges $19 plus $4 an hour. Studio B charges $7 plus $6 an hour. Find the number of hours when the prices agree and that price in dollars.",
  "lnBalance",[4,19,6,7,4,1],[6,43],"Compare the charges for the same time t.",
  "~19+4t=7+6t~ gives ~12=2t~, so ~t=6~.","Both charges are $43. Check ~7+6(6)=43~.","ordered");
ask("Three sides of a pen","A wall forms one long side of a rectangular pen. The other three sides use 41 m of fence. The length exceeds the width by 5 m. Find the width in metres.",
  "eqSides",[10,5,0],12,"Subtract the wall edge from the full perimeter.",
  "The fence covers two widths and one length. Thus ~2w+(w+5)=41~.","Solve ~3w=36~ to get 12 m. The fenced lengths are 12, 17 and 12 m.");
ask("Match the balances","Two savings accounts start at $62 and $20. The first receives $3 each week and the second $9. After how many weekly deposits are they equal?",
  "lnBalance",[3,62,9,20,5,1],7,"Each week closes the original gap by the difference in deposits.",
  "Set ~62+3n=20+9n~. The gap is $42 and closes by $6 a week.","So ~n=7~. Both balances then read $83.");

section("Difference and total",linear,4,[27,30],"Write the larger amount as the smaller plus a fixed difference. Check whether the total counts both amounts once.",
  ["Two parcels","Two parcels total 37 kg and one is 5 kg heavier. Subtract 5 kg and halve the remaining 32 kg to obtain the lighter mass of 16 kg."]);
function pair(title:string,words:string,total:number,gap:number){
  const x=(total-gap)/2;
  ask(title,words+" Find the two amounts, smaller first.","lnBalance",[2,gap,0,total,2*x-4,2],[x,x+gap],
    "Name the smaller amount x. The larger is x plus the difference.",
    "The equation ~x+(x+"+gap+")="+total+"~ gives ~2x="+(total-gap)+"~.",
    "Halve to obtain "+x+". Add "+gap+" to get "+(x+gap)+". The sum is "+total+".","ordered");
}
pair("Two language groups","Two groups contain 55 learners in total. The larger has 9 more learners.",55,9);
pair("Twin batteries","Two batteries supply 81 Wh altogether. One supplies 17 Wh more than the other. Work in Wh.",81,17);
pair("A divided trail","The two sections of a 13 km trail differ by 4 km. Work in kilometres.",13,4);
ask("The difference survives","Nia is 6 years older than her brother. In 4 years their ages will total 38 years. Find their current ages in years, younger first.",
  "lnMove",[2,14,0,38,1],[12,18],"The difference stays fixed. Both ages increase.",
  "If her brother is x now, ~(x+4)+(x+6+4)=38~ gives ~2x=24~.","Their ages are 12 and 18. In four years, ~16+22=38~.","ordered");
ask("A balance after moving","A shelf holds 16 more books than another. How many books must move from the fuller shelf to make the counts equal?",
  "lnBalance",[1,0,-1,16,3,1],8,"Every move increases one count and decreases the other.",
  "Relative to the smaller original count, the two new amounts are x and ~16-x~.","Set ~x=16-x~. Then ~2x=16~ so 8 books move.");
ask("One wire, two shapes","A square of side x cm and a rectangle with sides 6 cm and (x + 4) cm have the same perimeter. Find x in cm.",
  "eqSides",[6,5,0],10,"Write separate expressions for the two boundaries.",
  "Set ~4x=2(6+x+4)~ to obtain ~4x=2x+20~.","The square side is 10 cm and the rectangle measures 6 by 14 cm. Both perimeters are 40 cm.");

section("Compare changing quantities",model,4,[33,36],"Decide what changes, what stays fixed and whether a multiplier refers to the original or the new amount.",
  ["Two containers","A tank holds triple the water in a jug. With 4 litres added to the jug the amounts agree, so ~3x=x+4~. Initially the jug holds 2 litres."]);
ask("The long recording","One recording lasts 3 minutes longer than twice a short clip. Their total is 48 minutes. How long is the short clip in minutes?",
  "lnMachine",[3,3,48,0],15,"Include the short clip in the total.",
  "Let its duration be t minutes. Then ~t+2t+3=48~.","The short clip takes 15 minutes and the long recording takes 33.");
ask("Row of trees","A single row of trees stretches 84 m from first tree to last. The spacing is 7 m. How many trees are there?",
  "lnMachine",[7,-1,84,1],13,"With n trees there is one fewer gap.",
  "Each gap is 7 m long, so ~7(n-1)=84~.","There are 12 gaps and 13 trees.");
ask("An older cousin","A cousin is now three times my age. In 8 years she will be twice my age then. How old am I now, in years?",
  "lnBalance",[3,8,2,16,5,1],8,"Double the whole of your future age.",
  "If my present age is x, then ~3x+8=2(x+8)~.","Subtract ~2x+8~ to obtain ~x=8~. The future ages are 16 and 32.");
ask("Standard and premium","A stall sells 18 tickets, some for $3 and the rest for $5. It collects $74. How many tickets cost $5?",
  "lnMove",[2,54,0,74,1],10,"If x tickets are premium, the other count is 18 − x.",
  "The takings give ~5x+3(18-x)=74~.","Simplify to ~2x=20~, so 10 are premium. Check ~50+24=74~.");
ask("The original marbles","I give away a third of my marbles, then 4 more. I retain 14. How many did I have?",
  "lnClear",[2,0,3,0,18,1,1],27,"Giving away a third leaves two thirds.",
  "The equation ~2m/3-4=14~ gives ~2m/3=18~.","Each third has 9 marbles. The original count was 27.");

section("Extended · products",quadratic,6,[38,39,41],"A product of two changing lengths usually gives a quadratic. Solve first, then check every root against the conditions.",
  ["A rectangle of area 54","Sides x and ~x+3~ give ~x^2+3x-54=(x-6)(x+9)=0~. Only 6 gives positive lengths, so the sides are 6 and 9."]);
ask("A courtyard path","A rectangular paving area measures 88 m². The length exceeds the width by 3 m. Give its width and length in metres.",
  "eqSides",[6,3,1],[8,11],"Multiply the sides for area.",
  "With width x, ~x(x+3)=88~, so ~(x-8)(x+11)=0~.","Reject −11 m as a width. The lengths are 8 m and 11 m.","ordered");
ask("Keep both integers","An integer times the integer 4 greater than it is 45. Give every possible value of the first integer.",
  "eqCross",[-9,5,1,1,0],[-9,5],"The question allows negative integers.",
  "Write ~n(n+4)=45~. Factorise ~n^2+4n-45=(n-5)(n+9)~.","Both 5 and −9 work. In particular ~(-9)(-5)=45~.");
ask("Total fencing and area","A rectangular garden has perimeter 38 m and area 84 m². Find the shorter and longer sides in metres, in order.",
  "eqSides",[5,5,1],[7,12],"The adjacent sides add to 19 m.",
  "Write ~x(19-x)=84~. Rearrangement gives ~(x-7)(x-12)=0~.","The two roots exchange the dimensions. The garden is 7 m by 12 m.","ordered");
ask("Algebra before geometry","A rectangle has width x and length ~x+7~ in metres. Its area is 60 m². Give both algebraic roots for x, including any rejected root.",
  "eqSides",[4,7,1],[-12,5],"Set the product equal to 60.",
  "Rearrange ~x(x+7)=60~ to ~(x+12)(x-5)=0~.","The algebra gives −12 and 5. Only 5 m is a physical width.");
ask("A gap of two","Two integers differ by 2 and their product is 80. Give all possible smaller integers.",
  "eqCross",[-10,8,1,1,0],[-10,8],"Write the other integer as x + 2.",
  "From ~x(x+2)=80~ obtain ~(x-8)(x+10)=0~.","The pairs are 8 and 10 or −10 and −8. The smaller integers are 8 and −10.");

section("Extended · restrictions",quadratic,4,[43,45],"Test positivity, order and integrality separately. Read what the question wants you to return.",
  ["Number or length?","~x(x+1)=12~ has roots 3 and −4. A length must be positive. A signed integer may have either value."]);
ask("Two positive odd numbers","The product of consecutive positive odd integers is 143. Find the smaller integer.",
  "eqCross",[-13,11,1,9,0],11,"Consecutive odd integers differ by 2.",
  "~n(n+2)=143~ gives ~(n+13)(n-11)=0~.","Reject −13 because the numbers must be positive. The required pair starts at 11.");
ask("The missing seating plan","A hall has three more seats per row than rows. There are 130 seats. Give the number of rows followed by seats per row.",
  "eqCross",[-13,10,1,8,0],[10,13],"Let the row count be r.",
  "~r(r+3)=130~ gives ~(r-10)(r+13)=0~.","Rows cannot be negative, so there are 10 rows of 13.","ordered");
ask("Two signed starts","An integer n satisfies ~n(n-5)=24~. Select all true statements.",
  "eqCross",[-3,8,1,0,0],"−3 works|8 works","Bring the product and 24 to the same side.",
  "The equation is ~n^2-5n-24=0~, or ~(n-8)(n+3)=0~.","Both 8 and −3 work. They give ~8(3)=24~ and ~(-3)(-8)=24~.",["−3 works","3 works","8 works","Only positive n can work"]);
ask("Add a border","A square tile of side 6 cm is surrounded on all four sides by a uniform border. The entire square has area 100 cm². Find the border width in cm.",
  "eqSides",[10,0,1],2,"The border adds twice its width to each dimension.",
  "Write ~(6+2w)^2=100~. The side is positive so ~6+2w=10~.","The extra 4 cm spans both borders, giving ~w=2~ cm.");
ask("A square and its neighbour","The sum of the squares of consecutive integers is 85. Give all possible smaller integers.",
  "eqCross",[-7,6,2,1,0],[-7,6],"Let the pair be n and n + 1.",
  "~n^2+(n+1)^2=85~ simplifies to ~n^2+n-42=0~.","Factorise as ~(n+7)(n-6)=0~. Both −7 and 6 can be the smaller number.");

section("Extended · geometry",quadratic,6,[48,49,51,52],"Translate geometry into a product or a pair of corresponding ratios. Sum diagonal counts once per unordered pair.",
  ["A pentagon","Each of 5 vertices connects to 2 others by diagonals. Counting from both ends gives ~5(2)/2=5~ different diagonals."]);
ask("A longer poster","A poster was originally square. Its width is unchanged and its length increases by 4 cm. Its new area is 165 cm². Find the original side in cm.",
  "eqSides",[8,4,1],11,"Use the original side s twice.",
  "We have ~s(s+4)=165~, giving ~(s-11)(s+15)=0~.","A side is positive, so take 11 cm. The new area is ~11(15)=165~ cm².");
ask("A polygon of 35 diagonals","A convex polygon has 35 diagonals. Each of its n vertices joins to n − 3 others by a diagonal. Find n.",
  "eqCorners",[8,1,0],10,"Each diagonal has two ends.",
  "Use ~n(n-3)/2=35~. Then ~n^2-3n-70=(n-10)(n+7)=0~.","Only 10 can count vertices. Check ~10(7)/2=35~.");
ask("The double count","A student gives ~n(n-3)~ as the number of diagonals of a convex polygon. Why is a factor of one half needed?",
  "eqCorners",[7,3,0],"Each diagonal was counted at two ends","Compare a segment from A to B with a segment from B to A.",
  "Both AB and BA occur in the list of segments from every vertex.","The two names describe the same diagonal. Dividing by 2 counts each once.",["Each diagonal was counted at two ends","Half of all vertices are adjacent","Diagonals always bisect one another"]);
ask("Cut a similar card","A card of width ~x+5~ and height 6 loses a vertical strip of width 5. The remaining x by 6 card is similar after a quarter turn, with ~1<x<6~. Which equation follows?",
  "eqSlice",[3,5,0],"(x + 5)/6 = 6/x","Turn the remaining card so its long edge is horizontal.",
  "The original long-to-short ratio is ~(x+5)/6~.","After turning, the new ratio is ~6/x~. Similarity gives equality.",["(x + 5)/6 = x/6","(x + 5)/6 = 6/x","5/6 = 6/x"]);
ask("Solve the cut equation","A similarity condition gives ~x(x+5)=36~. Give both algebraic roots.",
  "eqCross",[-9,4,1,2,0],[-9,4],"Find factors of −36 with sum 5.",
  "Bring 36 to the left and factorise ~x^2+5x-36=(x+9)(x-4)~.","One factor must vanish, giving −9 or 4.");

section("Extended · test the model",quadratic,4,[54,55],"Return to the original dimensions or integer conditions to decide which values have meaning.",
  ["Permitted roots","For dimensions ~x-3~ and x, insist that ~x>3~. A positive root of 2 would still produce a negative side."]);
ask("Reject a negative width","After a strip of width 5 is cut off, a card has dimensions x by 6. Similarity gives roots −9 and 4 for x. Select the reason for rejecting −9.",
  "eqSlice",[4,5,1],"The remaining width must be positive","Read the meaning of x.",
  "A negative value can solve an algebraic equation.","Here x is a physical width, so ~x>0~. The only possible value is 4.",["All quadratic roots are positive","The remaining width must be positive","Negative integers cannot be multiplied"]);
ask("Compare the two cards","A 9 by 6 card leaves a similar 4 by 6 rectangle. Give the scale factor from the smaller card to the original, followed by the area ratio original to smaller as a single number.",
  "eqSlice",[4,5,0],[1.5,2.25],"Compare 9 with 6 after turning the smaller card.",
  "The length factor is ~9/6=6/4=1.5~.","The area factor is ~1.5^2=2.25~. Check by dividing 54 by 24.","ordered");
ask("Adjacent integers","Consecutive integers have product 132. Give every possible value of the lesser one.",
  "eqCross",[-12,11,1,-3,0],[-12,11],"Represent the larger by x + 1.",
  "Rearrange ~x(x+1)=132~ to ~(x+12)(x-11)=0~.","Both −12 and 11 are valid. The pairs are −12, −11 and 11, 12.");
ask("Three in a row","The sum of the squares of three consecutive integers is 77. Give all possible middle integers.",
  "eqCross",[-5,5,3,1,0],[-5,5],"Take x as the middle integer.",
  "~(x-1)^2+x^2+(x+1)^2=77~ gives ~3x^2+2=77~.","So ~x^2=25~. Both −5 and 5 give a sum of 77.");
ask("Choose the frame","A convex wire frame in a plane has 54 diagonals. Find its number of vertices using ~D=n(n-3)/2~.",
  "eqCorners",[9,2,1],12,"Multiply the diagonal count by two.",
  "Solve ~n^2-3n-108=0~ by writing ~(n-12)(n+9)=0~.","Only 12 is a possible vertex count. It gives ~12(9)/2=54~.");

section("Extended · read the interval",graphs,5,[58,60],"Graph the difference from the required level. A crossing gives a time, while a duration is the difference between two times.",
  ["Height above a line","If the difference is ~-(t-1)(t-4)~, it vanishes at 1 s and 4 s. A test at 2 s gives a positive value. The object is above the line for 3 s."]);
ask("A fountain jet","A droplet has height ~h=12t-2t^2~ metres at time t seconds for ~0\\le t\\le6~. At which two times is it 10 m high?",
  "eqCross",[1,5,2,2,1],[1,5],"Set the height equal to 10 and divide the equation by −2 after rearranging.",
  "We get ~t^2-6t+5=(t-1)(t-5)=0~.","Both 1 and 5 seconds are in the flight interval.");
ask("Above the rail","A model gives height above a rail in cm as ~y=-(t-2)(t-8)~ for ~0\\le t\\le10~ seconds. Use the graph to give the first and last times level with the rail, then the duration above it, in seconds.",
  "eqCross",[2,8,1,5,1],[2,8,6],"Read where y = 0. Test the sign halfway between.",
  "The intercepts are 2 s and 8 s. At 5 s the height above the rail is 9 cm.","The graph is positive between the crossings, for ~8-2=6~ seconds.","ordered");
ask("A limited recording","A gauge records the difference from a safe level as ~y=(t-3)(t-9)~ for minutes 0 to 7 only. Give the first time it reaches zero and how many recorded minutes are below zero.",
  "eqCross",[3,9,1,6,0],[3,4],"Clip the graph at the end of minute 7.",
  "The graph meets the axis at 3 and 9. Only 3 is in the recorded interval.","The difference is negative from just after 3 through 7. The duration is ~7-3=4~ minutes.","ordered");
ask("A rising then falling signal","For ~0\\le t\\le 12~ seconds a signal has strength ~t(12-t)~. Find both times in seconds at which it has strength 32.",
  "eqCross",[4,8,1,7,1],[4,8],"Subtract 32 to turn the target level into zero.",
  "~t(12-t)-32=-(t-4)(t-8)~.","The strength is 32 at 4 s and 8 s. Both lie in the time window.");

section("Extended · one circular end",surface,3,[62],"Build a surface from a curved wrapper and exactly the ends that are present.",
  ["A can without a lid","A base of radius 2 cm contributes ~4\\pi~ cm². A height of 7 cm adds ~2\\pi(2)(7)=28\\pi~ cm². The total is ~32\\pi~ cm²."]);
ask("An open rain collector","A thin cylindrical collector has a circular base, no lid and height 5 cm. Its total material area is ~96\\pi~ cm². Find the radius in cm.",
  "svCylinder",[4,5,1,30],6,"Rotate the collector and count one disc. A wrapper has width equal to the circumference.",
  "The area gives ~\\pi r^2+2\\pi r(5)=96\\pi~. Cancel π to get ~r^2+10r-96=0~.",
  "Factorise as ~(r-6)(r+16)=0~. The radius is 6 cm because −16 cm is impossible.");

section("Extended · interpret a crossing",graphs,3,[64],"Check intersections against the domain in the question. A touch can give one time even when the equation is quadratic.",
  ["Only the later time","~(t+1)(t-6)=0~ gives −1 and 6. For time since release only 6 is allowed."]);
ask("When two sensors agree","Two sensors display ~x^2+2~ and ~6x-3~ for readings x from 0 to 8. Find all x at which the displays agree.",
  "eqCross",[1,5,1,3,0],[1,5],"Take the difference of the displays.",
  "~x^2+2=6x-3~ gives ~(x-1)(x-5)=0~.","At x = 1 both read 3. At x = 5 both read 27. Both inputs are allowed.");
ask("Just touches the threshold","For ~0\\le t\\le 8~ the temperature in °C is ~20+(t-4)^2~. Read the graph of temperature minus 20. Give the time in hours at the threshold of 20°C, then the number of hours below it.",
  "eqCross",[4,4,1,2,0],[4,0],"Compare a double root with two distinct crossings.",
  "The square vanishes only at ~t=4~. The curve touches the horizontal axis there.","The square is never negative. The temperature is below the threshold for 0 hours.","ordered");

section("Exit check",model,4,[65,66,67],"Name the unknown, write the equation, solve it and explain which roots count.");
ask("Exit · one fee","A repairer charges $12 plus $8 per hour. How many hours were charged on a $48 bill?",
  "lnMachine",[8,12,48,0],4.5,"Take away the one-off amount.",
  "Write ~12+8t=48~, giving ~8t=36~.","Thus ~t=4.5~ hours. The hourly cost totals $36.");
ask("Exit · split the ribbon","A 72 cm ribbon is cut into two pieces. One is 14 cm longer. Give the two lengths in cm, shorter first.",
  "lnBalance",[2,14,0,72,30,1],[29,43],"Give the shorter piece the name x.",
  "The two lengths add to ~x+x+14=72~. Subtract 14 to obtain ~2x=58~.","The pieces measure 29 cm and 43 cm. Their sum is 72 cm.","ordered");
ask("Exit · Extended crossing","A sensor is active when ~-(t-1)(t-7)>0~. Its power is available only from t = 0 to t = 5 minutes. How many minutes can it be active?",
  "eqCross",[1,7,1,2,1],4,"Intersect the positive part of the graph with the power window.",
  "The positive part lies between 1 and 7, as a check at 4 confirms.","Only the time from 1 to 5 is available. This lasts 4 minutes.");

export const settingUpDeck=assemble(course[122],groups,cards,{model:"eqSides",seed:[6,4,0]},{
  hook:"Two rectangles each have sides differing by 4 cm. One has perimeter 32 cm and the other has area 32 cm². Will they have the same width?",
  objective:"Translate conditions into equations, solve them and interpret the solutions as counts, lengths or time intervals.",
  success:"I can name my unknown and its units, check my equation against the words and explain why each solution is accepted or rejected.",
  codes:"C2.1 / E2.1 · C2.5 / E2.5 · E2.5 · E2.10",
  homework:"Write a cost problem with a fixed fee and an hourly rate. Change the fee so that the same bill pays for one hour less. For Extended, choose two times, build a quadratic with those zeros and give a time window that contains only one crossing.",
  examples,notes:[
    ["Core route","Use Q1–37 and Q65–66. Describe the variable with a unit before using any symbols."],
    ["Operation order","Triple a sum with ~3(x+a)~. Add after tripling with ~3x+a~."],
    ["Comparing amounts","If two amounts have total T and difference d, the smaller is ~(T-d)/2~. Substitute both amounts back."],
    ["Extended · roots","For ~x(x+d)=A~, solve ~x^2+dx-A=0~. Check each root against length, age or integer restrictions."],
    ["Extended · graphs","Plot actual value minus target. Read zeros, test between them and restrict the interval to the stated domain."],
    ["Extended · one base","A cylinder with exactly one circular end has area ~2\\pi rh+\\pi r^2~. Use the wrapper and count the remaining disc once."]
  ]
});
