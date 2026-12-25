import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-standard-form";

const shift="s9PowerShift",shape="s9TileScale";
section("Track the value of a digit",reader,8,[1,3,4,6],
  "Keep the place-value columns fixed. Multiplying by 10 shifts each digit one column to the left. Dividing shifts it right. For a negative integer exponent, ~10^{-n}=1/10^n~. Predict the size, show your method to a partner and compare on the chart.",
  ["Two ways to shrink","Multiplying 26.8 by ~10^{-2}~ is dividing by 100. The 2 moves from tens to tenths and the result is 0.268. Dividing by ~10^{-2}~ instead multiplies by 100, giving 2680."]);
ask("From tens to thousands","In ~47.2\\times10^2~, what is the new value of the digit 4?",shift,[472,1,2,0,0],4000,
  "Locate the 4 before multiplying.","It starts in the tens column with value 40.","Scaling by 100 moves it to thousands. Its new value is 4000.");
ask("Write a reciprocal","Write ~10^{-4}~ as an ordinary decimal.",shift,[1,0,-4,0,0],0.0001,
  "Start with a 1 in the units column.","The negative index gives the reciprocal of 10 000.","Four places right puts the digit in the ten-thousandths column, giving 0.0001.");
ask("Divide by a small number","Find ~0.603\\div10^{-2}~. Explain why the answer is larger than 0.603.",shift,[603,3,-2,1,0],60.3,
  "How many hundredths make one unit?","Dividing by 0.01 counts hundredths, so multiply by 100.","The answer is 60.3. Division by a positive number less than 1 increases this positive input.");
ask("Trailing zeros","A learner writes ~7.46\\times10^3=7.46000~. Supply the correct value and explain why the written method fails.",shift,[746,2,3,0,0],7460,
  "Compare 7.46 with 7.46000.","Appending zeros to a decimal fraction leaves its value unchanged.","Each digit must become worth 1000 times as much. The 7 moves to thousands and the result is 7460.");
ask("Two equivalent operations","Select every expression equal to ~518\\times10^{-3}~.",shift,[518,0,-3,0,0],"518 ÷ 1000|518 × 0.001",
  "Rewrite the negative power as a fraction.","The target is ~518/1000=0.518~.","Both division by 1000 and multiplication by 0.001 produce it. Division by 0.001 would enlarge 518.",["518 ÷ 1000","518 ÷ 0.001","518 × 0.001","518 × 1000"]);
ask("No movement","Calculate ~8.04\\div10^0~. Use a quotient of equal powers to justify the value of the divisor.",shift,[804,2,0,1,0],8.04,
  "Try dividing 100 by itself.","We have ~10^2/10^2=10^0=1~.","Division by 1 leaves 8.04 unchanged.");

section("Multiply by a power",reader,7,[7,9,11,14],
  "Write the first non-zero digit in its destination column. Keep every internal zero. Supply a zero before the decimal point if the result is less than 1.",
  ["An internal zero","In ~5.08\\times10^4~, the 5 moves to ten-thousands and the 8 to hundreds. The answer is 50 800. The gap between 5 and 8 stays in place."]);
function move(title:string,prompt:string,seed:number[],answer:number,hint:string,first:string,last:string){
  ask(title,prompt,shift,[...seed,0],answer,hint,first,last);
}
move("An integer launch","Calculate ~3067\\times10^3~.",[3067,0,3,0],3067000,"Start in the thousands column.","The 3 moves three places to millions.","The product is 3 067 000. The zero between 3 and 6 stays.");
move("A single step","Work out ~93.08\\times10~.",[9308,2,1,0],930.8,"Watch the 8 in the hundredths column.","The 8 moves to tenths and 9 moves to hundreds.","The result is 930.8.");
move("Cross the units column","Find ~0.0047\\times10^5~.",[47,4,5,0],470,"Start with the 4 in thousandths.","Five places left moves the 4 to hundreds.","The 7 is now worth 70, giving 470.");
move("Keep a fractional part","Evaluate ~0.0806\\times10^2~.",[806,4,2,0],8.06,"Work out where the 6 goes.","The 6 begins in ten-thousandths and finishes in hundredths.","The 8 is now in units. The answer is 8.06.");
move("A negative index","Find ~904\\times10^{-2}~.",[904,0,-2,0],9.04,"Replace the power by a division.","Dividing by 100 moves the 9 from hundreds to units.","The result is 9.04, with zero tenths.");
move("From one decimal to four","Calculate ~68.5\\times10^{-3}~.",[685,1,-3,0],0.0685,"Predict a result below one tenth.","The new value of 6 is six hundredths.","The result is 0.0685. Multiplying back by 1000 restores 68.5.");
move("Two small factors","Find ~0.021\\times10^{-2}~.",[21,3,-2,0],0.00021,"The answer must be smaller than 0.021.","The 2 moves from hundredths to ten-thousandths.","The final 1 occupies hundred-thousandths, so the product is 0.00021.");
move("A sensor reading","A sensor reports ~4.09\\times10^{-4}~ metres. Enter the reading as an ordinary decimal in metres.",[409,2,-4,0],0.000409,"Count columns from the units place.","The 4 moves four places to the right and the 9 moves to millionths.","The exact reading is 0.000409 m.");

section("Divide and reverse",reader,7,[15,18,20,22,23],
  "Dividing by a power is multiplying by its reciprocal. Reversing a negative exponent gives a positive shift. Check a division by multiplying the result by the original divisor.",
  ["Count the portions","There are ~2.3\\div10^{-2}=230~ portions of size 0.01 in 2.3. A check is ~230\\times0.01=2.3~."]);
move("An exact quotient","Evaluate ~8700\\div10^2~.",[8700,0,2,1],87,"Move the digits towards smaller values.","The 8 moves from thousands to tens.","The quotient is 87, since ~87\\times100=8700~.");
move("Through an internal zero","Calculate ~506\\div10^3~.",[506,0,3,1],0.506,"The dividend is smaller than the divisor.","The 5 moves to tenths and the 6 to thousandths.","This gives 0.506.");
move("Share a decimal","Find ~1.83\\div10^2~.",[183,2,2,1],0.0183,"Divide by ten twice.","One division gives 0.183.","The next gives 0.0183.");
move("A small quotient","Work out ~0.72\\div10^4~.",[72,2,4,1],0.000072,"Start at the tenths place, then move four places.","The 7 becomes seven hundred-thousandths.","The 2 moves to millionths. The answer is 0.000072.");
move("Dividing by tenths","Find ~361\\div10^{-1}~.",[361,0,-1,1],3610,"How many tenths fit into 1?","There are ten tenths per unit.","Multiplying 361 by 10 gives 3610.");
move("Reverse a shrink","Calculate ~0.036\\div10^{-3}~.",[36,3,-3,1],36,"Write the divisor as a decimal.","Dividing by 0.001 asks how many thousandths are in 0.036.","There are 36 of them.");
move("Back to units","Evaluate ~0.00059\\div10^{-4}~.",[59,5,-4,1],5.9,"The reciprocal of the divisor is 10 000.","The 5 moves from ten-thousandths to units.","The quotient is 5.9. Check that ~5.9\\times0.0001=0.00059~.");
move("Large result","Find ~24.07\\div10^{-5}~.",[2407,2,-5,1],2407000,"Track 2 and 7 independently.","The 2 reaches millions and the 7 reaches thousands.","The answer is 2 407 000.");
ask("Challenge the sign","A pupil claims ~0.84\\div10^{-3}~ is less than ~0.84\\times10^{-3}~. Enter the two values in the order written to test the claim.",shift,[84,2,-3,1,0],[840,0.00084],
  "Toggle the operation without changing the exponent.","Dividing by a thousandth gives 840. Multiplying by a thousandth gives 0.00084.","The first is larger. Reversing the sign of the exponent as well as the operation would give equality.","ordered");

section("Find the missing exponent",reader,10,[24,25,28,31,32,35],
  "Compare a non-zero digit before and after the change. Record how many places it moved and in which direction. Use the operation sign to recover the exponent. In each pair the starting and finishing values agree.",
  ["An inverse pair","To change 0.45 into 450, multiply by ~10^3~ or divide by ~10^{-3}~. Both send the 4 from tenths to hundreds."]);
function missing(name:string,from:string,to:string,block:number,places:number,k:number,digit:string){
  const action=k>0?"left":"right",opposite=k>0?"negative":"positive";
  ask(name+" · Multiply","Find n in ~"+from+"\\times10^n="+to+"~.",shift,[block,places,0,0,0],k,
    "Follow a non-zero digit.",digit+" That is "+Math.abs(k)+" places "+action+".",
    "Multiplying by ~10^{"+k+"}~ produces "+to+". The exponent is "+k+".");
  ask(name+" · Divide","Find n in ~"+from+"\\div10^n="+to+"~.",shift,[block,places,0,1,0],-k,
    "Division has the reverse effect of multiplication by the same power.",digit+" The required divisor has a "+opposite+" exponent.",
    "Dividing by ~10^{"+(-k)+"}~ multiplies by ~10^{"+k+"}~ and gives "+to+".");
}
missing("Print size","3.27","3270",327,2,3,"The 3 moves from units to thousands.");
missing("Thin coating","510","0.051",510,0,-4,"The 5 moves from hundreds to hundredths.");
missing("Map change","0.0063","0.63",63,4,2,"The 6 moves from thousandths to tenths.");
missing("A smaller scale","98.02","0.9802",9802,2,-2,"The 9 moves from tens to tenths.");
missing("Signal gain","0.009","900",9,3,5,"The 9 moves from thousandths to hundreds.");
missing("Reduce a label","8060","0.0806",8060,0,-5,"The 8 moves from thousands to hundredths.");

section("From a row to a cube",reader,11,[36,37,38,40,42],
  "A length scaled by 10 covers ten unit intervals. A square scaled in both directions has ten rows of ten unit squares. In a cube there are ten such layers. Experiment with the line, square and cube, then predict the reverse factors.",
  ["A smaller square","Changing every side by a factor ~10^{-1}~ changes the area by ~10^{-1}\\times10^{-1}=10^{-2}~. A square of side 8 cm becomes a square of side 0.8 cm and area 0.64 cm²."]);
ask("Scale a tile","A square tile has side 7 cm. A display model enlarges every length by a factor of ten. Find its new side in cm.",shape,[1,7,1,30,0],70,
  "Count one row of ten intervals.","A length is multiplied by the scale factor once.","The new side is ~7\\times10=70~ cm.");
ask("Tile the model","How many original 7 cm square tiles would cover one 70 cm square with no gaps?",shape,[2,7,1,30,0],100,
  "Find the number in one row and the number of rows.","There are ten tiles across and ten down.","The square contains ~10\\times10=100~ tiles.");
ask("A common area error","The side of a square changes from 7 cm to 70 cm. A student says the new area is 490 cm². Give the correct area in cm² and identify the missing factor.",shape,[2,7,1,30,0],4900,
  "There are two perpendicular directions.","The original area is 49 cm². Both directions scale by ten.","The area factor is 100, so the answer is 4900 cm². The student applied just one factor of ten.");
ask("Build a cube","A cube of edge 3 cm is enlarged by a factor of 10 along every edge. How many small cubes of edge 3 cm fit in one layer across the base?",shape,[3,3,1,32,0],100,
  "Rotate the cube to look at the top grid.","There are ten rows of ten cubes.","One layer holds 100 cubes.");
ask("Stack the layers","A cube of edge 30 cm is built from 3 cm cubes. How many small cubes are needed altogether?",shape,[3,3,1,40,0],1000,
  "First count the layers.","The height gives ~30/3=10~ layers, each with 100 cubes.","The total is 1000 cubes. This is a volume factor of ~10^3~.");
ask("Reduce every edge","All edges of a cube of side 6 cm are multiplied by ~10^{-1}~. Find the area of one new face in cm².",shape,[2,6,-1,18,0],0.36,
  "The new edge is six tenths of a centimetre.","Each face has two dimensions scaled by a tenth.","The new face area is ~0.6^2=0.36~ cm².");
ask("The miniature volume","A cube with edge 6 cm is scaled down by a tenth along each edge. Find the volume of the new cube in cm³.",shape,[3,6,-1,25,0],0.216,
  "Use the area of a small face and one more length.","The area of one face is 0.36 cm². The depth is 0.6 cm.","The product ~0.36\\times0.6=0.216~ cm³ is one thousandth of the original 216 cm³.");

section("Compare the factors",reader,10,[43,46,47,50,51,52],
  "Read the ratio in the requested direction. When every side changes by ~10^k~, the new measure divided by the original is ~10^k~ for length, ~10^{2k}~ for area and ~10^{3k}~ for volume. Swapping the ratio reverses the exponent.",
  ["A model street","A wall on a model has each length one hundredth of the full-size wall. Its area is ~10^{-4}~ of the actual area. In the other direction the full-size area is 10 000 times the model area."]);
ask("A · Map to ground","A plan has a scale of 1 to 100. A line on it is 12 cm long. Find the real length in cm.",shape,[1,12,2,0,0],1200,
  "Use the same length unit throughout.","Each plan centimetre represents 100 actual centimetres.","The distance is ~12\\times100=1200~ cm.");
ask("A · Compare areas","At scale 1 to 100, divide the actual area by the plan area, both measured in cm².",shape,[2,12,2,0,0],10000,
  "Scale two directions.","The area factor is ~10^2\\times10^2=10^4~.","The required ratio is 10 000.");
ask("B · Small to large","A model cube has edges one tenth of the full-size edges. Divide the model edge length by the real edge length.",shape,[1,9,-1,0,0],0.1,
  "Identify which length goes on top.","The model is smaller.","The quotient is ~1/10=0.1~.");
ask("B · Compare capacities","A model tank is one tenth as long, as wide and as deep as the real tank. Find model capacity divided by real capacity.",shape,[3,9,-1,17,0],0.001,
  "Use all three dimensions.","The factors are ~0.1\\times0.1\\times0.1~.","The capacity ratio is 0.001. Each factor is positive.");
ask("C · Area to length","Two squares have area ratio 10 000 to 1. Find the ratio of larger side to smaller side as a single number.",shape,[2,4,2,0,0],100,
  "Which positive number has square 10 000?","Both lengths use the same factor, so its square gives the area ratio.","The length ratio is the square root, 100.");
ask("C · Corresponding volumes","Two cubes have the same edge ratio, 100 to 1. Find the larger volume divided by the smaller.",shape,[3,4,2,26,0],1000000,
  "Multiply three factors of 100.","Writing the factors as powers gives ~10^{2+2+2}=10^6~.","The larger volume is 1 000 000 times the smaller.");
ask("D · A reverse exponent","A drawing scales each length by ~10^{-2}~. Write the area factor as ~10^n~. Find n.",shape,[2,5,-2,0,0],-4,
  "Add two negative exponents.","Area involves two lengths, so the power is ~-2+(-2)~.","The exponent is −4. The area has shrunk.");
ask("D · Change direction","A miniature cube has lengths scaled by ~10^{-2}~ from the original. The original volume divided by the miniature volume is ~10^n~. Find n.",shape,[3,5,-2,33,0],6,
  "The larger volume is now in the numerator.","Miniature divided by original is ~10^{-6}~.","The requested reciprocal is ~10^6~, so n is 6.");
ask("E · A face ratio","Cube P has volume 1000 times the volume of cube Q. Divide the area of one face of P by that of one face of Q.",shape,[3,2,1,31,0],100,
  "Recover the edge ratio first.","The edges have ratio ~\\sqrt[3]{1000}=10~.","The face areas have ratio ~10^2=100~.");
ask("E · Compare total surface","Two cubes have edge ratio 10 to 1. Their total surface areas are compared in the same order. What single number gives this ratio? Explain why six faces do not add another factor.",shape,[3,2,1,21,0],100,
  "Write both surface areas as six times a face area.","The common factor of 6 cancels in the ratio.","Each face area scales by 100. The whole surface therefore scales by 100.");

section("Exit check",reader,7,[53,54,55],
  "Predict whether the result should grow or shrink, calculate and verify by undoing the operation.");
move("Exit · Reverse a divisor","Find ~0.0475\\div10^{-3}~.",[475,4,-3,1],47.5,"Divide by a thousandth.","This multiplies the input by 1000.","The answer is 47.5. Multiplying that by 0.001 gives 0.0475.");
move("Exit · Keep the zero","Find ~902.1\\times10^{-4}~.",[9021,1,-4,0],0.09021,"Place 9 in its new column first.","The 9 moves four places from hundreds to hundredths.","The internal zero stays, giving 0.09021.");
ask("Exit · A scaled cube","A cube of side 8 cm is copied at one tenth of the original edge length. Give the area of one new face in cm² and the new volume in cm³, in that order.",shape,[3,8,-1,32,0],[0.64,0.512],
  "The new edge is 0.8 cm.","Its square is 0.64 cm².","Multiply by another 0.8 cm to get 0.512 cm³. The factors from the original are 0.01 and 0.001.","ordered");

export const powerScale9Deck=assemble(lowerLessons[198],groups,cards,{model:shift,seed:[603,3,-2,1,0]},{
  hook:"Does dividing always make a number smaller? Start with a positive decimal and try a divisor of one hundredth.",
  objective:"Multiply and divide integers and decimals by powers of ten, including negative powers, and compare changes in length, area and volume.",
  success:"I can trace a digit between place-value columns, reverse an operation and justify why an area or volume factor uses two or three lengths.",
  codes:"9Np.01",
  homework:"Make a pair of whiteboard problems with the same start and finish, one using a product and one using a quotient. Include a decimal with an internal zero. Then scale a cube by one hundredth and justify the new edge, face area and volume using powers of ten.",
  examples,notes:[
    ["Positive power","Multiplying by ten raises the value of every digit by a factor of ten."],
    ["Negative power","~10^{-n}=1/10^n~. Dividing by this number multiplies by ~10^n~."],
    ["Placeholders","Keep zeros inside the digit block and fill empty places where needed."],
    ["Area","Scaling every length by ~10^k~ scales area by ~10^{2k}~."],
    ["Volume","A third length gives a volume factor of ~10^{3k}~."]
  ]
});
