// Independent public teaching cards. No Task identities, private presentation text or graded attempts.
import {assemble,course,type Card,type Section,type PowerModel} from "./public-lesson";
import {primeList,powerText} from "./public-prime-tools";
import {packs} from "./public-power-tools";

const groups:Section[]=[],cards:Card[]=[],examples:string[][]=[];
function section(title:string,reading:Section["reading"],min:number,picks:number[],aim:string,example?:[string,string]){
  groups.push({title,reading,min,picks,aim,start:cards.length+1});
  if(example)examples.push(example);
}
function ask(title:string,prompt:string,model:PowerModel,seed:number[],answer:number|string|number[],
  hint:string,first:string,last:string,options?:string[]|"ordered"){
  const choices=Array.isArray(options)?options:undefined;
  cards.push({n:cards.length+1,title,prompt,model,seed,answer:String(answer),hint,steps:[first,last],choices,
    format:choices?"pick":options==="ordered"?"ordered":Array.isArray(answer)?"set":"value"});
}
const root=(n:number,p:number)=>(p===2?"\\sqrt":"\\sqrt["+p+"]")+"{"+n+"}";

// 1–16. Retrieve each square from 1 to 15, including unfamiliar arrangements.
section("Square numbers","squares",6,[1,12],"Connect the side, the area and the new border.",
  ["Grow from 6 to 7","A square of side 6 has 36 tiles. Add a row of 6 and a column of 7, including the new corner. Now ~36+6+7=49=7^2~."]);
ask("The corner counts once","An 8 by 8 mosaic grows to 9 by 9. How many new tiles are needed? Find the result by counting the border in two pieces.","tiles",[8],17,
  "One new strip includes the shared corner. The other stops just before it.","Keep the original 64 tiles. Add 8 tiles along one edge and 9 along the next.","The border uses ~8+9=17~ tiles. Check ~9^2-8^2=81-64=17~.");
const squares:[number,string,string][]=[
  [1,"One light","A square display has one light in each row and the same number of rows as columns. How many lights are there?"],
  [2,"Four corners","A stamp prints a solid square of dots with 2 dots along each side. How many dots are printed?"],
  [3,"Read the index","Evaluate ~3^2~. Explain what the raised 2 tells you to do."],
  [4,"Patchwork","A square quilt has 4 patches in each row. All patches are equal squares. How many patches cover the quilt?"],
  [5,"Fill the centre","A frame surrounds a square opening 5 unit tiles wide. How many unit tiles fill just the opening?"],
  [6,"A square on a grid","A square has side length 6 cm. Give its area in square centimetres."],
  [7,"Repeated factors","Seven teams each choose seven players. Write the total as a square, then enter its value."],
  [8,"Equal rows","A square keypad has 8 rows of keys. How many keys does it have?"],
  [9,"A second factor","A printer repeats a row of nine marks nine times. How many marks does it print in all?"],
  [10,"Centimetre squares","A square card has side 10 cm. How many squares of side 1 cm cover it without overlap?"],
  [11,"Beyond a hundred","Find ~11^2~. Check how much greater it is than 100."],
  [12,"The gallery wall","A square display uses 12 rows of 12 photographs. How many photographs are displayed?"],
  [13,"Two equal factors","A number is the product of 13 and itself. Find the number without a calculator."],
  [14,"Square of an even number","Calculate ~14^2~. Check your answer by doubling 14 copies of 7."],
  [15,"The final row","In a square arrangement there are 15 seats along the front and the same number of rows. How many seats are there?"]
];
for(const [n,title,prompt] of squares){
  const area=n*n;
  ask(title,prompt,"tiles",[Math.max(1,n-1)],area,"Use two equal factors. The index tells you how many copies of the base are multiplied.",
    "~"+n+"^2="+n+"\\times "+n+"="+area+"~.",
    n===1?"There is only one row of one. Squaring 1 leaves it unchanged.":
    n===14?"Half the rows contain ~14\\times7=98~ items. Doubling 98 gives 196.":
    "As a check, start with "+(n-1)**2+" tiles and add a border of "+(2*n-1)+". The total is "+area+".");
}

// 17–34. Inverse recall, then distinguish a root from the solutions of an equation.
section("Square roots","squares",6,[17,32],"Reverse a square and distinguish a root from an equation.",
  ["One value or two?","~\\sqrt{36}=6~ is the non-negative square root. The equation ~x^2=36~ has two solutions, 6 and −6. Squaring either gives 36."]);
const reverse=[13,4,9,2,15,7,10,1,12,6,14,3,11,5,8];
for(const [i,n] of reverse.entries()){
  const area=n*n;
  const context=[
    ["Square floor","A square floor uses "+area+" identical square tiles in a complete grid. How many tiles lie along one edge?"],
    ["Undo the square","Find the value of ~\\sqrt{"+area+"}~."],
    ["Missing factor","The product of two equal positive integers is "+area+". Find one of the integers."],
    ["Side from area","A square label has area "+area+" square centimetres. How long is one edge in centimetres?"],
    ["Find the input","A machine squares a non-negative integer and displays "+area+". Which number went in?"]
  ][i%5];
  ask(context[0]+" · "+area,context[1],"tiles",[Math.max(1,n-2)],n,
    "Which non-negative number multiplies by itself to make "+area+"?",
    "~"+n+"\\times "+n+"="+area+"~. Both factors are the same.",
    "So ~\\sqrt{"+area+"}="+n+"~. The square root symbol selects the non-negative value.");
}
ask("One symbol, two solutions","Enter every real solution of ~x^2=144~. How would the answer change if the question simply asked for ~\\sqrt{144}~?","brackets",[12,2],[-12,12],
  "What happens when two negative numbers multiply?","~12^2=144~ and ~(-12)^2=144~. A number with a different magnitude cannot give 144.","The two solutions are −12 and 12. The expression ~\\sqrt{144}~ has the single value 12.");
ask("At zero","How many distinct real solutions does ~x^2=0~ have?","machine",[0,2],1,
  "Are zero and its opposite different numbers?","If ~x\\times x=0~, the factor must be zero.","Both signs give the same value, 0. There is one distinct solution.");
ask("Which statements survive?","Select all true statements about real numbers.","brackets",[7,2],"~\\sqrt{49}=7~|~(-7)^2=49~",
  "Separate the square root symbol from the instruction to solve an equation.","~\\sqrt{49}=7~ is non-negative and ~(-7)^2=49~ because both factors are negative.","The value −7 is a solution of ~x^2=49~, but it is not the value of ~\\sqrt{49}~. Without brackets ~-7^2=-49~.",
  ["~\\sqrt{49}=7~","~\\sqrt{49}=-7~","~(-7)^2=49~","~-7^2=49~"]);

// 35–44. SoW investigations: consecutive odd subtractions and palindromic squares.
section("Odd layers","squares",7,[35,41],"Use odd subtractions and investigate squares that read both ways.",
  ["Take away one border at a time","Start with 16. Subtract 1, 3, 5 and 7. The remainders are 15, 12, 7 and 0. These four borders rebuild a 4 by 4 square, so ~\\sqrt{16}=4~."]);
ask("A square without a root key","Start at 64 and subtract consecutive odd numbers beginning with 1. How many subtractions take you exactly to zero? Explain why the count gives the square root.","odds",[64,0],8,
  "Keep a running count. Each new border changes one square into the next.","The remainders are 63, 60, 55, 48, 39, 28, 15 and 0.","Eight borders form an 8 by 8 square. Their areas total ~8^2=64~, so eight steps give the root.");
ask("The last odd number","A subtraction experiment reaches zero on its eleventh step. Which odd number was subtracted last?","odds",[121,10],21,
  "The first odd number is 1, and each new number increases by 2.","Moving from step 1 to step 11 adds ten lots of 2.","The last subtraction is ~1+10\\times2=21~. It removes the difference between 121 and 100.");
ask("A remainder that matters","Starting at 75, subtract 1, 3, 5 and so on. Stop just before a subtraction would produce a negative result. Give the step count and then the remainder.","odds",[75,0],[8,11],
  "Compare the totals removed after eight and nine steps.","After eight steps the total removed is 64, leaving 11. The next odd number is 17.","Eleven is less than 17, so stop after 8 steps with 11 left. This also locates ~\\sqrt{75}~ between 8 and 9.","ordered");
ask("Recover the start","After six successive odd subtractions starting with 1, a display reads 13. What was its starting number?","odds",[36,0],49,
  "Undo the subtractions by adding their total back.","The first six odd numbers form a square of area ~6^2=36~.","Add the remainder to obtain ~36+13=49~.");
ask("A hidden border","A new outer row and column add 27 tiles to a square. Find the side length of the larger square in tiles.","tiles",[12],14,
  "Divide the border into two strips with lengths differing by one.","The consecutive lengths adding to 27 are 13 and 14.","The longer strip spans the new square, so the side length is 14.");
ask("Predict the next gap","The gap between two consecutive square numbers is 19. What is the gap between the next pair?","tiles",[10],21,
  "Each of the two strips around the square grows by one.","The first gap is ~10^2-9^2=19~.","The next is ~11^2-10^2=21~. Each new gap increases by 2.");
ask("Mirror hunt","A palindrome reads the same forwards and backwards. Find all three-digit square numbers below 1000 that are palindromes.","mirror",[10],[121,484,676],
  "Test sides from 10 to 31. A three-digit palindrome has matching first and last digits.",
  "Since ~32^2=1024~, stop at 31. The possible squares ending in their hundreds digit are ~11^2~, ~22^2~ and ~26^2~.",
  "They give 121, 484 and 676. Checking every side from 10 to 31 rules out any others.");
ask("Short mirrors","How many positive square numbers below 100 read the same forwards and backwards? Count single digits.","mirror",[3],3,
  "Check the nine positive squares below 100.","The squares are 1, 4, 9, 16, 25, 36, 49, 64 and 81.","Only 1, 4 and 9 read the same both ways. There are three.");
ask("The first non-trivial mirror","What is the smallest integer greater than 1 whose square has at least two digits and is a palindrome?","mirror",[9],11,
  "A two-digit palindrome has identical digits.","The two-digit squares 16, 25, 36, 49, 64 and 81 fail. Ten gives 100, which also fails.","~11^2=121~, so 11 is the first possible base.");
ask("A misleading rule","A student says that squaring any palindrome always gives a palindrome. Select every counterexample among the bases shown.","mirror",[4],"4|7|9",
  "Test the output. All these bases already read the same both ways.","The squares are 4, 9, 16, 49, 81 and 121 in card order.","The non-palindromic outputs 16, 49 and 81 come from 4, 7 and 9.",["2","3","4","7","9","11"]);

// 45–60. Build then reverse the required cube facts.
section("Cubes and layers","cubes",8,[45,53,60],"Relate a layer to volume and recover a missing edge.",
  ["Layers in a crate","A crate measuring 6 by 6 by 6 holds 36 unit cubes in one layer. Six layers contain ~6\\times36=216~ cubes. Reversing the calculation gives ~\\sqrt[3]{216}=6~."]);
ask("Fill the frame","A cube has edges 4 units long. Two complete layers of unit cubes are already in place. How many more unit cubes are needed?","stack",[4,2,35],32,
  "Rotate the frame. How many cubes are in each horizontal layer?","One layer contains ~4\\times4=16~ cubes. There are two empty layers.","The space left holds ~2\\times16=32~ unit cubes.");
const cubeTasks:[number,string,string][]=[
  [1,"A single block","A cube measures 1 cm along every edge. What is its volume in cubic centimetres?"],
  [2,"Stack the squares","An architect stacks two layers, each a 2 by 2 square of unit cubes. How many unit cubes are used?"],
  [3,"Three directions","A solid 3 by 3 by 3 puzzle is assembled from small cubes. Count every small cube, including the hidden centre."],
  [4,"Triple the base?","A pupil claims that 4 cubed means three lots of 4. Calculate the correct value of ~4^3~ and explain the error."],
  [5,"A cube on the shelf","A cube-shaped container measures 5 cm along each inside edge. Find its capacity in cubic centimetres."],
  [10,"From centimetres to a litre","A cube-shaped tank has internal edges of 10 cm. How many cubes of side 1 cm would exactly fill the tank?"]
];
for(const [n,title,prompt] of cubeTasks){
  const volume=n**3;
  ask(title,prompt,"stack",[n,1,32],volume,
    "The number in a layer and the number of layers are different measurements.",
    "Each layer holds ~"+n+"^2="+n*n+"~ unit "+(n===1?"cube":"cubes")+".",
    n===4?"The three equal factors give ~4\\times4\\times4=64~. Three lots of 4 would be addition, giving only 12.":
    "There "+(n===1?"is one layer":"are "+n+" layers")+", so ~"+n+"\\times "+n*n+"="+volume+"~. This gives ~"+n+"^3="+volume+"~.");
}
const cubeRoots:[number,string,string][]=[
  [3,"Twenty-seven blocks","Arrange 27 unit cubes into a single solid cube. How many blocks lie along an edge?"],
  [5,"The unknown edge","A cube has volume 125 cubic metres. Find the length of each edge in metres."],
  [1,"A fixed point","Evaluate ~\\sqrt[3]{1}~. Explain why cubing the result leaves it unchanged."],
  [10,"The thousand mark","A machine cubes a positive input and returns 1000. Find the input."],
  [4,"Choose the operation","A cube holds 64 identical unit blocks. How many complete horizontal layers does it have? Explain why taking a square root gives the wrong count."],
  [2,"A root with a small index","Evaluate ~\\sqrt[3]{8}~. Check by multiplying three equal factors."]
];
for(const [n,title,prompt] of cubeRoots){
  const v=n**3;
  ask(title,prompt,"stack",[Math.max(1,n-1),1,55],n,
    "Look for three equal factors. A positive cube has a positive cube root.",
    "~"+v+"="+n+"\\times "+n+"\\times "+n+"~.",
    n===4?"There are 4 layers of 16. A square root would use two equal factors, ~8\\times8~, which describes a square.":
    "Taking the cube root gives ~\\sqrt[3]{"+v+"}="+n+"~.");
}
ask("What doubled?","A cube changes from side 3 cm to side 6 cm. By what factor has the volume increased?","stack",[3,3,35],8,
  "Each of the three dimensions doubles.","The original volume is 27 cubic centimetres and the new volume is 216 cubic centimetres.","The factor is ~216\\div27=8~. Doubling three dimensions gives ~2^3=8~.");
ask("A larger shell","A solid cube of edge 5 is enlarged to a solid cube of edge 6 by adding unit cubes. How many cubes are added?","stack",[6,5,25],91,
  "Count the two complete volumes to avoid counting a corner more than once.","The original cube has ~5^3=125~ units. The new one has ~6^3=216~.","The extra shell contains ~216-125=91~ cubes. A single 6 by 6 layer would be insufficient.");
ask("A hollow model","The outside of a 5 by 5 by 5 cube is one unit cube thick. The centre is empty. How many unit cubes are used?","stack",[5,5,45],98,
  "The empty region loses a unit at each end of every edge.","The outer volume is 125. The empty cube has side ~5-2=3~, giving volume 27.","Subtract the missing centre once. The shell contains ~125-27=98~ cubes.");

// 61–72. Address the scope of the minus sign and real roots.
section("Signs and brackets","mixed",5,[61,68],"Distinguish a negative base from a negative result.",
  ["Which part is squared?","~(-3)^2=(-3)(-3)=9~. In ~-3^2~, only 3 is squared. Apply the minus afterwards to obtain −9."]);
ask("Same digits, opposite signs","Evaluate ~(-6)^2~ and ~-6^2~ in that order.","brackets",[6,2],[36,-36],
  "Circle the exact base in each expression.","The first base is −6, giving ~(-6)(-6)=36~.","In the second expression the minus is applied last, giving ~-(6^2)=-36~.","ordered");
for(const [a,b] of [[2,5],[3,4],[4,3],[5,2]]){
  const value=(-a)**b;
  ask("A base of −"+a+" · power "+b,"Evaluate ~(-"+a+")^{"+b+"}~. Use the number of negative factors to justify the sign.","brackets",[a,b],value,
    "Each pair of negative factors contributes a positive product.",
    b%2?"There is an unpaired minus sign, so the result is negative.":"The minus signs all pair up, so the result is positive.",
    "The magnitude is ~"+a+"^{"+b+"}="+a**b+"~. After applying the sign the value is "+value+".");
}
ask("Choose the negative values","Which expressions have a negative value?","brackets",[2,4],"~-2^4~|~(-2)^3~|~-(-2)^2~",
  "Apply any sign outside a power after evaluating that power.","In card order the values are −16, 16, −8, −4 and 8.","The first, third and fourth are negative. The last has a second minus outside a negative cube.",
  ["~-2^4~","~(-2)^4~","~(-2)^3~","~-(-2)^2~","~-(-2)^3~"]);
ask("Can a square be negative?","How many real solutions does ~x^2=-25~ have?","brackets",[5,2],0,
  "Check the signs of the two equal factors for a real square.","A positive base squares to a positive value. A negative base also squares to a positive value. Zero gives zero.","No real square is negative, so the equation has zero real solutions.");
ask("A root below zero","Find ~\\sqrt[3]{-125}~. Explain why a negative result is possible.","brackets",[5,3],-5,
  "A cube contains an odd number of factors.","~5^3=125~. To make a negative cube take the base −5.","~(-5)^3=-125~, so the cube root is −5.");
ask("Move the sign","Evaluate ~-\\sqrt{81}~.","brackets",[9,2],-9,
  "Read the position of the minus sign.","First take the principal square root, ~\\sqrt{81}=9~.","The minus is outside the radical. The value is −9.");
ask("A square under a root","Evaluate ~\\sqrt{(-11)^2}~.","brackets",[11,2],11,
  "The symbol for a square root returns a non-negative value.","~(-11)^2=121~.","The principal square root of 121 is 11. The sign of the starting number cannot be recovered from its square alone.");
ask("An odd inverse","Solve ~y^3=-216~ for real ~y~.","brackets",[6,3],-6,
  "Which positive cube equals 216?","~6^3=216~. Cubing changes sign when the base changes sign.","~(-6)^3=-216~, so the unique real solution is −6.");
ask("Always the same?","Which positive exponents shown give equal values for ~(-4)^n~ and ~-4^n~?","brackets",[4,3],"1|3|5",
  "Compare the sign, since the magnitudes are already equal.","The expression with a minus outside is always negative. The negative base produces a negative result for odd powers.","The odd exponents in the list are 1, 3 and 5.",["1","2","3","4","5","6"]);

// 73–86. Exact results without a calculator.
section("Fractions and decimals","mixed",6,[73,81],"Raise both parts of a fraction to a power and reverse the process.",
  ["Keep the place value","~0.4=\\frac4{10}~. Squaring gives ~\\frac{16}{100}=0.16~. The two tenths factors give hundredths."]);
for(const [a,b,p] of [[3,5,2],[5,8,2],[2,3,3],[-3,4,3],[-7,10,2],[1,6,3]]){
  const top=a**p,bottom=b**p;
  ask("Power of a fraction · "+a+"/"+b,"Calculate ~\\left(\\frac{"+a+"}{"+b+"}\\right)^{"+p+"}~. Give an exact fraction.","ratio",[a,b,p],top+"/"+bottom,
    "Apply the exponent separately to the numerator and the denominator.",
    "The numerator becomes ~("+a+")^{"+p+"}="+top+"~. The denominator becomes ~"+b+"^{"+p+"}="+bottom+"~.",
    "The fraction is ~\\frac{"+top+"}{"+bottom+"}~. No prime divides both parts.");
}
ask("Tenths to hundredths","A square sticker has side 0.7 m. Find its area in square metres.","ratio",[7,10,2],"0.49",
  "Write 0.7 as seven tenths.","~0.7^2=(7/10)^2=49/100~.","The area is 0.49 square metres. The answer is smaller than 0.7 because the side is below 1.");
ask("A decimal cube","Calculate ~0.3^3~ without a calculator.","ratio",[3,10,3],"0.027",
  "A tenth cubed is a thousandth.","~3^3=27~ and ~10^3=1000~.","The value is ~27/1000=0.027~.");
ask("A small square root","Find ~\\sqrt{0.0081}~ without a calculator.","ratio",[9,100,2],"0.09",
  "Write the decimal in ten-thousandths.","~0.0081=81/10000~. Take the positive square root of each part.","~9/100=0.09~. Check ~0.09^2=0.0081~.");
ask("Undo a tiny cube","Find ~\\sqrt[3]{0.000064}~.","ratio",[4,100,3],"0.04",
  "Write the decimal as 64 millionths.","The cube roots of 64 and 1000000 are 4 and 100.","The result is ~4/100=0.04~. Cubing 0.04 gives six decimal places before trailing zeros are removed.");
ask("A root of a fraction","Evaluate ~\\sqrt{\\frac{49}{144}}~.","ratio",[7,12,2],"7/12",
  "Find the two non-negative roots.","~7^2=49~ and ~12^2=144~.","The positive root is ~7/12~. Squaring the fraction restores the original value.");
ask("A signed fraction","Evaluate ~\\sqrt[3]{-\\frac{8}{125}}~.","ratio",[-2,5,3],"-2/5",
  "A negative cube has a negative cube root.","The cube root of −8 is −2 and the cube root of 125 is 5.","The answer is ~-2/5~ because ~(-2/5)^3=-8/125~.");
ask("A mixed number","Find the square of ~1\\frac12~. Enter a fraction or a decimal.","ratio",[3,2,2],"9/4",
  "Convert the mixed number to an improper fraction before squaring.","~1\\frac12=3/2~. Both factors are 3/2.","The square is ~9/4=2.25~. Squaring just the fractional part would miss two cross products.");
ask("Smaller or larger?","Which numbers become smaller when squared?","ratio",[1,2,2],"0.2|0.75",
  "Compare each original number with its square.","The squares in order are 0.25, 0, 0.04, 0.5625, 1 and 2.25.","Only 0.2 and 0.75 decrease. Each lies strictly between 0 and 1.",["−0.5","0","0.2","0.75","1","1.5"]);

// 87–98. Higher powers and roots. Even root symbols select non-negative values.
section("Higher powers","higher",6,[87,94],"Read the root index and reverse a fourth or higher power.",
  ["A fourth root","~4^4=4\\times4\\times4\\times4=256~. The small 4 on the radical tells us to find a fourth root, so ~\\sqrt[4]{256}=4~."]);
ask("Four equal factors","A locker code is the fourth power of 3. Find the code.","machine",[3,3],81,
  "The exponent counts the number of equal factors.","Write ~3^4=3\\times3\\times3\\times3~.","Pair the factors to get ~9\\times9=81~. Multiplying 3 by 4 would give a different operation.");
for(const [n,p] of [[2,6],[5,4],[3,5],[4,5]]){
  ask("Repeat "+n+" exactly "+p+" times","Calculate ~"+n+"^{"+p+"}~ without a calculator.","machine",[n,p-1],n**p,
    "Find the previous power and multiply once more by the base.",
    "One fewer factor gives ~"+n+"^{"+(p-1)+"}="+n**(p-1)+"~.",
    "Multiply by "+n+" to obtain ~"+n**(p-1)+"\\times "+n+"="+n**p+"~.");
}
for(const [n,p] of [[2,5],[3,4],[5,4],[3,6],[7,4]]){
  ask("Root of index "+p+" · "+n**p,"Find ~"+root(n**p,p)+"~. Verify your answer by raising it to the indicated power.","machine",[n-1,p],n,
    "The small number on the radical tells you how many equal factors to use.",
    "The positive integer "+n+" gives ~"+n+"^{"+p+"}="+n**p+"~.",
    "The required root is "+n+". The index "+p+" reverses the matching power.");
}
ask("Two equal powers","Which integer greater than 1 can be raised to the third power to give the same result as ~2^6~?","machine",[2,6],4,
  "Pair the six copies of 2 before multiplying the three pairs.","~2^6=(2\\times2)(2\\times2)(2\\times2)=4^3~.","The required integer is 4. Both powers have value 64.");
ask("A fourth-power equation","Enter all real solutions of ~x^4=16~.","brackets",[2,4],[-2,2],
  "A fourth power is a square of a square.","Since ~x^2~ is non-negative, ~x^2=\\sqrt{16}=4~.","Both −2 and 2 square to 4 and give 16 when raised to the fourth power.");

// 99–109. A prime pack represents one factor of the root.
section("Group the primes","higher",5,[99,103],"Identify complete and incomplete groups of equal primes.",
  ["One copy from each group","~400=2^4\\times5^2~. The twos make two pairs. The fives make one pair. Therefore ~\\sqrt{400}=2^2\\times5=20~."]);
for(const [n,p] of [[196,2],[225,2],[729,3],[625,4]]){
  const r=Math.round(n**(1/p));
  ask("Groups of "+p+" in "+n,"Use the prime factorisation of "+n+" to evaluate ~"+root(n,p)+"~.","rootPacks",[n,p],r,
    "Group equal primes in sets of "+p+". Select one prime from each full group.",
    "The prime factorisation is ~"+n+"="+powerText(primeList(n))+"~.",
    "One factor from each group gives ~"+root(n,p)+"="+r+"~. Check ~"+r+"^{"+p+"}="+n+"~.");
}
for(const [n,p] of [[72,2],[192,3],[54,2],[50,3],[162,4]]){
  const need=packs(n,p).filter(x=>x.missing);
  const m=need.reduce((v,x)=>v*x.prime**x.missing,1);
  ask("Fill the gaps in "+n,"Find the smallest positive integer by which "+n+" must be multiplied to make a perfect "+(p===2?"square":p===3?"cube":"fourth power")+".","rootPacks",[n,p],m,
    "Each exponent must be a multiple of "+p+". Supply only the missing copies.",
    "~"+n+"="+powerText(primeList(n))+"~. Add "+need.map(x=>x.missing+(x.missing===1?" copy":" copies")+" of "+x.prime).join(" and ")+".",
    "The smallest multiplier is "+m+". Check ~"+n+"\\times "+m+"="+Math.round((m*n)**(1/p))+"^{"+p+"}~.");
}
ask("Remove rather than add","What is the smallest positive integer by which 288 can be divided to leave a perfect square integer?","rootPacks",[288,2],2,
  "This time remove an unpaired factor.","~288=2^5\\times3^2~. Only the exponent of 2 is odd.","Remove a single 2. Then ~288\\div2=144=12^2~. Dividing by 1 leaves the original non-square.");
ask("Both a square and a cube","Which of these numbers are both perfect squares and perfect cubes?","rootPacks",[64,3],"64|729",
  "A positive prime exponent must be divisible by both 2 and 3.",
  "~64=2^6=8^2=4^3~ and ~729=3^6=27^2=9^3~.",
  "The other options have at least one prime exponent that is not a multiple of 6.",["16","27","64","125","216","729"]);

// 110–121. Bound roots before using powers and roots in longer calculations.
section("Bounds and order","mixed",5,[110,118],"Bracket a root and apply powers before multiplication and addition.",
  ["Order of operations","In ~7+3^2\\times2~, square first, then multiply and finally add. The result is ~7+9\\times2=25~. With brackets, ~(7+3)^2\\times2=200~."]);
for(const [n,p,lo] of [[137,2,11],[215,2,14],[90,3,4],[350,3,7],[500,4,4]]){
  ask("Locate "+rootName(p)+" of "+n,"Between which consecutive integers does ~"+root(n,p)+"~ lie? Enter the smaller one first.","bounds",[n,p,lo-1],[lo,lo+1],
    "Raise consecutive positive integers to the power "+p+" until you pass the target.",
    "~"+lo+"^{"+p+"}="+lo**p+"~ and ~"+(lo+1)+"^{"+p+"}="+(lo+1)**p+"~.",
    "The target lies strictly between these powers, so ~"+lo+"<"+root(n,p)+"<"+(lo+1)+"~.","ordered");
}
function rootName(p:number){return p===2?"the square root":p===3?"the cube root":"the fourth root";}
ask("Near a boundary","Is ~\\sqrt{65}~ closer to 8 or to 9? Enter the nearer integer.","bounds",[65,2,8],8,
  "Compare with the square of the midpoint 8.5.","~8^2=64~ and ~8.5^2=72.25~.","The root lies between 8 and 8.5, so it is closer to 8.");
ask("A square inside a cube root","Evaluate ~\\sqrt[3]{8^2}~.","machine",[4,3],4,
  "Work inside the radical first.","~8^2=64~.","The cube root of 64 is 4 because ~4^3=64~.");
ask("Divide after taking roots","Calculate ~\\sqrt{144}\\div\\sqrt[3]{8}+2^3~.","machine",[2,3],14,
  "Evaluate the powers and roots before the division.","The terms become ~12\\div2+8~.","Division comes first, so the value is ~6+8=14~.");
ask("Move one pair of brackets","Evaluate ~4+3^2\\times2~ and ~(4+3)^2\\times2~ in that order.","order",[4,3,2],[22,98],
  "Mark the base of each square before you calculate.","In the first expression only 3 is squared. The result is ~4+9\\times2=22~.","In the second the sum is squared, giving ~7^2\\times2=98~.","ordered");
ask("A negative result","Calculate ~5-2^3\\times3~.","machine",[2,3],-19,
  "Complete the cube, then the multiplication, before subtracting.","~2^3=8~ and ~8\\times3=24~.","Subtracting gives ~5-24=-19~.");
ask("Floor and perimeter","A square courtyard has area 196 square metres. A 3 m gate needs no fence. Find the length of fencing required in metres.","tiles",[12],53,
  "Recover a side before using the perimeter.","The side is ~\\sqrt{196}=14~ metres. The perimeter is ~4\\times14=56~ metres.","Subtract the gate once. The fence must be ~56-3=53~ metres long.");
ask("From volume to paint","A solid cube has volume 512 cubic centimetres. Find the area to paint all six faces, in square centimetres.","stack",[8,8,35],384,
  "First take the cube root. Each face is a square.","The edge is ~\\sqrt[3]{512}=8~ cm. Each face has area ~8^2=64~ square centimetres.","Six faces need ~6\\times64=384~ square centimetres of paint coverage.");

// 122–124. No worked example on the independent exit cards.
section("Exit check","mixed",6,[122,123,124],"Reverse a cube, compare signs and complete a power.");
ask("Exit · Open the box","A solid cube has volume 1000 cubic centimetres. Give its edge length in centimetres, then the area of one face in square centimetres.","stack",[5,5,40],[10,100],
  "Undo the volume first. Use two copies of the length for one face.","~10^3=1000~, so the edge is 10 cm.","One face measures 10 cm by 10 cm and has area ~10^2=100~ square centimetres.","ordered");
ask("Exit · Watch the sign","Evaluate ~-4^2+\\sqrt{81}+\\sqrt[3]{-8}~.","brackets",[4,2],-9,
  "Check whether the leading minus is inside the square.","The three signed terms are −16, 9 and −2.","Adding gives ~-16+9-2=-9~.");
ask("Exit · A missing multiplier","Find the smallest positive integer that multiplies 96 to make a perfect cube. Then give the cube root of that product.","rootPacks",[96,3],[18,12],
  "Make the exponent of every prime a multiple of 3.","~96=2^5\\times3~. Supply one more 2 and two more copies of 3. The multiplier is ~2\\times3^2=18~.","The result is ~2^6\\times3^3=(2^2\\times3)^3=12^3~. The cube root is 12.","ordered");

export const rootsDeck=assemble(course[3],groups,cards,{model:"stack",seed:[4,3,36]},{
  hook:"Three layers of a cube contain 48 unit blocks. How many more blocks will fill the frame?",
  objective:"Build squares and cubes, reverse a power with its matching root and calculate with signs, fractions and decimals.",
  success:"I can explain why a root is exact, locate a root between integers and show which part of an expression is raised to a power.",
  codes:"C1.3 / E1.3",
  homework:"Find every positive square palindrome below 1000. For one of them, predict the last odd subtraction that reaches zero, then test your prediction.",
  examples,
  notes:[
    ["Base and exponent","In ~a^n~ the base is ~a~. For a positive whole exponent, multiply n copies of the base. A square has two factors alike and a cube has three."],
    ["Shape and units","A square of side s has area ~s^2~ in square units. A cube has s layers, each containing ~s^2~ unit cubes when s is a whole number. Its volume is ~s^3~ cubic units."],
    ["Undo a power","The square root symbol gives a non-negative value. For example ~\\sqrt{100}=10~, while ~x^2=100~ has solutions 10 and −10. An odd root can be negative. For example ~\\sqrt[3]{-64}=-4~."],
    ["Why odd steps work","A square grows by one row and one column sharing a corner. The border adds ~n+(n-1)=2n-1~ cells. The first n odd numbers therefore add to ~n^2~."],
    ["Fractions and decimals","Raise both parts of a fraction to the same power. Convert a decimal to a fraction with a power of ten in the denominator to keep track of place value."],
    ["Check the index","To take a fourth root using prime factors, group equal primes in fours. For an estimate, compare the target with neighbouring fourth powers. Work inside brackets, evaluate powers and roots, then multiply or divide before adding or subtracting."]
  ]
});
