import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-area";

section("Warm-up · shifts and scales",reader,9,[1,4,7,10,13,14],"Rehearse multiplying and dividing by powers of ten. Read a plan in two directions.",
  ["Moving the digits","For ~0.705\\times100~, the 7 tenths become 7 tens. The 5 thousandths become 5 tenths. The result is 70.5. Divide by 100 to get back to 0.705."]);
ask("Ribbon lengths","One band uses 0.46 m of ribbon. How many metres do 10 bands and then 100 bands use?","s7FixedPoint",[46,2,1,0],[4.6,46],
  "Each set of ten makes the total ten times as large.","Ten bands use 4.6 m. Ten sets of ten use 46 m.","The same digits now stand for tens and ones.","ordered");
ask("Stack of thin boards","Each board is 1.05 mm thick. Give the heights of 100 and 1000 boards in mm, ignoring gaps.","s7FixedPoint",[105,2,2,0],[105,1050],
  "Keep the zero between the 1 and the 5.","One hundred lots of 1.05 mm make 105 mm.","Ten times that makes 1050 mm.","ordered");
ask("Share a roll","A 68 m roll is divided equally. Find the length in metres of one piece for 10 pieces, then for 100 pieces.","s7FixedPoint",[68,0,2,1],[6.8,0.68],
  "More pieces give a shorter length.","Divide by ten to get 6.8 m.","Divide by ten again to get 0.68 m.","ordered");
ask("Water drops","A thousand equal drops fill 37 mL. How many mL in one drop and in ten drops?","s7FixedPoint",[37,0,3,1],[0.037,0.37],
  "One drop is a thousandth of the total.","The digits 3 and 7 move three places right in a place-value chart.","One drop is 0.037 mL and ten are 0.37 mL.","ordered");
ask("Sticker price","A shop pays $0.09 for each sticker. Find the cost in dollars for 100, then 10 000 stickers.","s7FixedPoint",[9,2,4,0],[9,900],
  "One hundred cents make a dollar.","At nine cents each, one hundred cost nine dollars.","A hundred such packs cost 900 dollars.","ordered");
ask("A machine setting","A machine multiplies each input by 100. What inputs give outputs 7.4 and 803 in that order?","s7FixedPoint",[74,1,2,1],[0.074,8.03],
  "Undo the multiplication.","Divide 7.4 by 100 to get 0.074.","Divide 803 by 100 to get 8.03. Multiply back to check.","ordered");
ask("Two jumps","Start at 2.08. Multiply by 100, then multiply the result by 100 again. Give both results.","s7ScaleWall",[208,2,2,0],[208,20800],
  "There are two jumps of two places.","The first jump gives 208.","The second gives 20 800. Together the jumps multiply by 10 000.","ordered");
ask("Parcel labels","A row has 100 labels. A box holds 100 rows. How many labels are there in a box and in 3.5 boxes filled at that rate?","s7ScaleWall",[1,0,2,0],[10000,35000],
  "There are a hundred groups of a hundred.","One box holds 10 000 labels.","Three boxes plus half a box hold 30 000 plus 5000 labels.","ordered");
ask("Tiny marks","An ink test uses 0.007 mL for each mark. Find the volume in mL for 1000 and 10 000 marks.","s7FixedPoint",[7,3,3,0],[7,70],
  "The 7 starts in thousandths.","One thousand marks use 7 mL.","Ten such sets use 70 mL.","ordered");
ask("Recover a length","A distance of 3050 mm is shown on a card. Express it in cm and then m.","s7FixedPoint",[3050,0,3,1],[305,3.05],
  "Count tens of millimetres and then thousands.","There are 305 full centimetres.","A metre has 1000 mm, giving 3.05 m.","ordered");
ask("Different directions","For 6.12 give the result of multiplying by 1000, then the result of dividing the original number by 1000.","s7FixedPoint",[612,2,3,1],[6120,0.00612],
  "Each part starts at 6.12.","Multiplication moves the 6 to the thousands column.","Division moves it to thousandths. The results are 6120 and 0.00612.","ordered");
ask("Count the jumps","What powers of ten turn 0.53 into 53 and 0.53 into 5300 by multiplication? Give the two exponents in order.","s7FixedPoint",[53,2,4,0],[2,4],
  "Count how many positions the 5 moves.","The first move takes tenths to tens, two places.","The second takes tenths to thousands, four places.","ordered");
ask("Studio plan","On a floor plan 3 cm stands for 6 m. A studio measures 7 cm by 5 cm on the plan. Give its true dimensions in metres in that order.","s7PlanScale",[3,6,7,0],[14,10],
  "Start with the real distance for 1 cm.","Each centimetre represents 2 m.","Multiply both lengths by two to get 14 m and 10 m.","ordered");
ask("Courtyard drawing","A line of 8 cm represents 20 m. A rectangular courtyard is drawn 6 cm by 4 cm. Give its actual length and width in metres, then its area in m².","s7PlanScale",[8,20,6,0],[15,10,150],
  "Use the scale for each side before finding the product.","Each centimetre represents 2.5 m. The sides measure 15 m and 10 m.","Multiplying the real lengths gives 150 m².","ordered");

section("Build a square from rows",reader,13,[15,16,18,19,21,22,23],"Conjecture how many small squares fit. Convince a partner by counting across and down.",
  ["Count both directions","A square sticker is 5 cm wide. A row of five 1 cm squares covers only the bottom strip. Five identical rows cover the sticker, so its area is ~5\\times5=25~ cm²."]);
ask("A plan square","On a hall plan 1 cm stands for 4 m. How many square metres does one square centimetre on the plan represent?","s7PlanScale",[1,4,1,0],16,
  "Trace the bottom edge and the left edge of a plan square.","Both edges represent 4 m.","The square covers ~4\\times4=16~ m².");
ask("Zoom into a centimetre","Predict the number of 1 mm squares across a 1 cm square, the number of rows and the total number of squares.","s7InsideUnit",[0,0],[10,10,100],
  "The same length rule applies in both directions.","Each row contains 10 millimetre squares and there are 10 rows.","This gives 100 mm² for 1 cm².","ordered");
ask("Still to shade","A 1 cm square has four complete rows of 1 mm squares shaded. Give the shaded and unshaded areas in mm².","s7InsideUnit",[0,1],[40,60],
  "Count ten little squares in each row.","Four rows contain 40 squares.","The six rows left contain 60 squares.","ordered");
ask("One row is not enough","Ivy counts 100 small squares of side 1 cm across a square metre. What fraction of the whole square metre is covered by this single row?","s7InsideUnit",[1,1],"1/100",
  "How many rows would fill the height?","A row is only 1 cm high. The height is 100 cm.","The row is one of 100 equal strips, so it covers ~1/100~ of the area.");
ask("Predict a square metre","Give the number of 1 cm squares in each row of a 1 m square, the number of rows and the total. Explain why 100 cannot be the total.","s7InsideUnit",[1,0],[100,100,10000],
  "Think how far the first hundred squares reach up the side.","One hundred squares cover only the first centimetre of height.","A hundred rows of one hundred give 10 000 cm².","ordered");
ask("A side halfway across","A square mat is 50 cm wide. What fraction of a square metre does it cover?","s7InsideUnit",[1,2],"1/4",
  "Try two mats across and two up.","Two sides of 50 cm together measure 1 m.","Four mats cover 1 m². Each mat covers one quarter.");
ask("A stronger argument","Select every statement that proves 1 cm² is 100 mm².","s7InsideUnit",[0,0],"Ten rows of ten 1 mm squares fill it.|Its sides are 10 mm, so its area is 10 × 10 mm².",
  "A length fact needs a second step to prove an area fact.","Rows of equal squares show how the whole area is covered.","Multiplying the two lengths in mm gives the same count. Perimeter counts only the boundary.",
  ["Ten rows of ten 1 mm squares fill it.","It has perimeter 40 mm, so it covers 40 mm².","Its sides are 10 mm, so its area is 10 × 10 mm².","One row holds 100 millimetre squares."]);
ask("A million little squares","A mosaic is 1 m by 1 m. Each tiny square is 1 mm by 1 mm. How many tiny squares cover it without gaps?","s7InsideUnit",[2,0],1000000,
  "A metre contains a thousand millimetres.","Each row needs 1000 tiles and 1000 rows are needed.","The product is 1 000 000, so 1 m² equals 1 000 000 mm².");
ask("Compare the counts","A fixed square is measured first in cm² and then in mm². By what factor is the second numerical measure greater?","s7InsideUnit",[0,1],100,
  "Split every centimetre square into millimetre squares.","There are ten times as many squares across and ten times as many rows.","The count increases by a factor of 100. The square itself has not changed.");

section("Match the same surface",reader,10,[24,26,28,30,32],"Convert in either direction. Use the size of one unit to check whether the count should grow or shrink.",
  ["Small squares into large squares","A patch of 670 mm² contains six complete groups of 100 mm² with 70 mm² left. Its area is ~670\\div100=6.7~ cm²."]);
ask("Two patches","Convert 6 cm² and 19 cm² to mm² in order.","s7InsideUnit",[0,0],[600,1900],
  "Each square centimetre contains one hundred square millimetres.","Six groups of 100 give 600 mm².","Nineteen groups give 1900 mm².","ordered");
ask("An enamel pin","One face has area 3.4 cm² and the back has area 2.05 cm². Give the areas in mm² in that order.","s7InsideUnit",[0,1],[340,205],
  "Change from large squares to small squares.","Multiply 3.4 by 100 to get 340.","Multiply 2.05 by 100 to get 205. The second area is smaller.","ordered");
ask("Measuring leaves","A leaf scanner records two areas, 925 mm² and 48 mm². Express them in cm² in order.","s7InsideUnit",[0,0],[9.25,0.48],
  "How many hundreds of mm² do you have?","Divide 925 by 100 to obtain 9.25 cm².","The second area is smaller than a square centimetre. It is 0.48 cm².","ordered");
ask("Paint samples","Red paint covers 0.8 m² and blue covers 1.75 m². Give the areas in cm², red first.","s7InsideUnit",[1,2],[8000,17500],
  "One square metre is 10 000 cm².","Eight tenths of 10 000 is 8000.","One and three quarters of 10 000 is 17 500.","ordered");
ask("Glass panels","Panels have areas 26 000 cm² and 450 cm². Give the two areas in m² in order.","s7InsideUnit",[1,0],[2.6,0.045],
  "Group centimetre squares into sets of ten thousand.","The first area is ~26000\\div10000=2.6~ m².","The second is ~450\\div10000=0.045~ m².","ordered");
ask("Screen film","A roll covers 0.24 m². Give its area first in cm² and then in mm².","s7InsideUnit",[2,0],[2400,240000],
  "Go through centimetre squares.","Multiply by 10 000 to obtain 2400 cm².","Each cm² gives a further factor of 100, making 240 000 mm².","ordered");
ask("Window label","A label covers 18 500 mm². Give the area in cm² and m² in that order.","s7InsideUnit",[2,1],[185,0.0185],
  "Move to larger units in two steps.","First divide by 100, giving 185 cm².","Then divide by 10 000, giving 0.0185 m².","ordered");
ask("Two names for one surface","An artist writes 0.006 m² on a stamp design. Complete the matching labels in cm² and mm².","s7InsideUnit",[1,1],[60,6000],
  "Check the count grows when each unit gets smaller.","Six thousandths of 10 000 is 60.","The stamp covers 60 cm² or 6000 mm².","ordered");
ask("Find all matches","Which labels could describe the same front face as 0.32 m²?","s7InsideUnit",[2,0],"3200 cm²|320 000 mm²",
  "Use the 100 by 100 grid, then split every cell into a second grid.","Multiplying 0.32 by 10 000 gives 3200 cm².","Multiplying that by 100 gives 320 000 mm².",
  ["32 cm²","3200 cm²","32 000 mm²","320 000 mm²"]);
ask("Which is larger?","A card covers 760 mm². A badge covers 8.2 cm². Give the badge area in mm² and the difference between the areas in mm².","s7InsideUnit",[0,0],[820,60],
  "Compare numbers only after the units agree.","The badge covers ~8.2\\times100=820~ mm².","It is larger by ~820-760=60~ mm².","ordered");

section("Measure, convert and compare",reader,11,[34,36,40,42,45],"Choose one unit before adding or subtracting. Check a conversion by changing both lengths instead.",
  ["Measure two ways","A lid measures 20 cm by 30 cm. In cm its area is ~20\\times30=600~ cm². In metres the sides are 0.2 m and 0.3 m, so the product is 0.06 m². Dividing 600 by 10 000 confirms the match."]);
ask("Postage label","A label is 32 mm by 25 mm. Give its area in mm² and cm².","s7InsideUnit",[0,2],[800,8],
  "Use both lengths in mm first.","The product is 800 mm².","Divide by one hundred for 8 cm².","ordered");
ask("Greenhouse pane","A rectangle of glass is 75 cm wide and 120 cm long. Give its area in cm² and m².","s7InsideUnit",[1,0],[9000,0.9],
  "Find the product before converting.","The area is ~75\\times120=9000~ cm².","This is nine tenths of a square metre, or 0.9 m².","ordered");
ask("A narrow border strip","A strip is 2 m long and 8 cm wide. Give its length in cm, its area in cm² and its area in m².","s7InsideUnit",[1,1],[200,1600,0.16],
  "Convert the length using 100. Use the area factor only after multiplying.","The sides are 200 cm and 8 cm, giving 1600 cm².","Divide by 10 000 for 0.16 m².","ordered");
ask("A square patch","A square patch has side 0.3 m. Give its side in cm, then its area in cm² and m².","s7InsideUnit",[1,2],[30,900,0.09],
  "Square the side in each unit.","A side of 30 cm gives ~30^2=900~ cm².","Using metres gives ~0.3^2=0.09~ m².","ordered");
ask("Tiny sensor","A rectangular sensor measures 1.6 cm by 9 mm. Give the first length in mm, then the area in mm² and cm².","s7InsideUnit",[0,0],[16,144,1.44],
  "Express both lengths in millimetres.","The first length is 16 mm. Multiplying by 9 gives 144 mm².","Divide by 100 for 1.44 cm².","ordered");
ask("Felt shapes","Two separate felt pieces measure 0.17 m² and 650 cm². Give their total area in cm² and m².","s7InsideUnit",[1,1],[2350,0.235],
  "Change 0.17 m² into centimetre squares before adding.","Add 1700 and 650 for 2350 cm².","The total is 0.235 m².","ordered");
ask("Remaining cloth","A maker cuts 4200 cm² from 1.25 m² of cloth. Give the starting area and the area left, both in cm², then the area left in m².","s7InsideUnit",[1,0],[12500,8300,0.83],
  "Convert first. Check the result is less than 1 m².","The cloth starts at 12 500 cm². Subtracting 4200 gives 8300 cm².","Divide by 10 000 to get 0.83 m².","ordered");
ask("Photo mount","A mount covers 540 cm². Its rectangular opening measures 150 mm by 200 mm. Give the opening area and the visible border area in cm².","s7InsideUnit",[0,2],[300,240],
  "Find the opening area in mm², then convert.","The opening is 30 000 mm² or 300 cm².","Subtract 300 from 540 to obtain 240 cm².","ordered");
ask("Dimensions from area","A shelf is 80 cm long and has area 0.28 m². Give its area in cm² and its width in cm.","s7InsideUnit",[1,0],[2800,35],
  "First get an area that matches the length unit.","The area is 2800 cm².","Divide by the length. The width is ~2800\\div80=35~ cm.","ordered");
ask("A sheet of squares","A sheet has area 0.48 m². It is cut without waste into rectangles each of area 300 cm². Give the sheet area in cm² and the number of pieces.","s7InsideUnit",[1,1],[4800,16],
  "Express the whole sheet in the units used for each piece.","There are 4800 cm² available.","Dividing by 300 gives 16 equal pieces.","ordered");
ask("Repair a conversion","Noah writes 2.3 m² as 230 cm². Give the correct answer in cm² and the factor by which his value must be multiplied.","s7InsideUnit",[1,0],[23000,100],
  "He counted 100 columns. Did he count 100 rows as well?","Multiplying by 10 000 gives 23 000 cm².","The missing row factor is ~23000\\div230=100~.","ordered");
ask("One design, three estimates","Which statement is true about a rectangle 2 m by 25 cm?","s7InsideUnit",[1,1],"It covers half a square metre.",
  "Write the width in metres.","Its width is 0.25 m so its area is 0.5 m².","This equals 5000 cm². Multiplying numbers with unlike units does not directly give cm².",
  ["Its area is 50 cm².","It covers half a square metre.","It has the same area as a square of side 50 cm."]);

section("Floors with a corner missing",reader,12,[46,48,49,51,52,53],"Choose a unit for the tiles, read a scale plan and justify two ways of counting an L-shaped floor.",
  ["Two ways to count","An 8 by 6 tiled floor loses a 2 by 3 corner. Subtract ~48-6=42~. Or split it into a 6 by 3 upper strip and an 8 by 3 lower strip. The sum is ~18+24=42~ tiles."]);
ask("Music room","A floor is 12 square tiles across and 8 up. Each tile has side 25 cm. Give the number of tiles and the floor area in m².","s7CornerFloor",[12,8,0,0,25,0],[96,6],
  "Each tile covers 625 cm².","There are ~12\\times8=96~ tiles covering 60 000 cm².","The room covers 6 m². Its sides are 3 m and 2 m.","ordered");
ask("Twice the tile edge","Two murals each use a grid of 10 by 5 square tiles. The edges are 20 cm in one and 40 cm in the other. Give the two areas in m² and the factor between them.","s7CornerFloor",[10,5,0,0,20,0],[2,8,4],
  "Try doubling the edge in the model without changing the count.","Fifty tiles of area 400 cm² cover 2 m². Fifty of area 1600 cm² cover 8 m².","Doubling the edge multiplies the area by four.","ordered");
ask("Read the hall plan","On a plan 4 cm stands for 10 m. The hall is drawn 8 cm by 6 cm. Give the real side lengths in metres in order, then the floor area in m².","s7PlanScale",[4,10,8,0],[20,15,300],
  "Each cm represents 2.5 m in both directions.","Convert both sides to 20 m and 15 m.","The real area is 300 m².","ordered");
ask("A display on the plan","Each 1 cm on a plan means 3 m. A rectangular display takes up 5 cm² on the plan. Give the real area represented by 1 cm², then the real display area, both in m².","s7PlanScale",[1,3,5,0],[9,45],
  "First scale a square with side 1 cm.","The real square measures 3 m each way, so it covers 9 m².","Five plan squares represent ~5\\times9=45~ m².","ordered");
ask("Make a tile order","A floor needs 7.5 m² of tiles. Each tile covers 625 cm². Ignoring waste, give the area needed in cm² and the number of tiles.","s7CornerFloor",[12,10,0,0,25,0],[75000,120],
  "Keep the same area unit for both amounts.","The total is 75 000 cm².","Dividing by 625 gives 120 tiles.","ordered");
ask("Count around a cupboard","A tiled rectangle would have 9 columns and 7 rows. A cupboard replaces the top right 3 columns of the top 2 rows. Give the number removed, tiles left and area left in m² for 50 cm tiles.","s7CornerFloor",[9,7,3,2,50,0],[6,57,14.25],
  "Work with whole tiles before converting.","Remove six from 63 to leave 57 tiles.","Each covers 0.25 m², so the tiled area is 14.25 m².","ordered");
ask("Two methods for a lobby","A lobby would take 14 by 10 tiles except for a 4 by 3 cut at the top right. Which expressions count just the floor tiles?","s7CornerFloor",[14,10,4,3,20,0],"14 × 10 − 4 × 3|10 × 3 + 14 × 7|10 × 10 + 4 × 7",
  "Remove the cut or split along one of its edges.","Subtracting the cut gives ~140-12=128~ tiles.","A horizontal split gives 30 plus 98. A vertical split gives 100 plus 28.",
  ["14 × 10 − 4 × 3","10 × 3 + 14 × 7","10 × 7","10 × 10 + 4 × 7"]);
ask("A missing corner in metres","A rectangle of 15 by 12 tiles has a 5 by 4 corner removed. Each square tile has edge 25 cm. What area in m² remains?","s7CornerFloor",[15,12,5,4,25,0],10,
  "How many 25 cm squares fit inside one square metre?","There are 180 minus 20, or 160, tiles.","Four tiles each way make a square metre, so ~160\\div16=10~ m².");

section("Exit · justify the unit",reader,5,[54,55,56],"Use rows to defend a conversion, reverse it and check an unfamiliar floor.");
ask("Exit · a second factor","How many rows of 1 mm squares cover a 1 cm square, and how many squares are needed altogether?","s7InsideUnit",[0,0],[10,100],
  "Each row is one millimetre high.","The height requires ten rows.","Ten squares per row make one hundred squares.","ordered");
ask("Exit · rescue the label","A small mirror has area 860 cm². Write its area in m².","s7InsideUnit",[1,0],0.086,
  "A larger unit needs a smaller count.","One square metre holds ten thousand centimetre squares.","The mirror covers ~860\\div10000=0.086~ m².");
ask("Exit · the reading nook","A nook takes 11 rows of 8 square tiles except for a 2 by 4 corner. Each tile is 30 cm wide. Give the number of tiles and the area in m².","s7CornerFloor",[8,11,2,4,30,0],[80,7.2],
  "Count the missing tiles first.","Subtract eight from 88 to leave 80.","Each tile covers 0.09 m², so the total is 7.2 m².","ordered");

export const areaUnitsDeck=assemble(lowerLessons[74],groups,cards,{model:"s7InsideUnit",seed:[1,0]},{
  hook:"A metre is 100 centimetres long. If you placed 100 centimetre squares along the bottom of a square metre, how much would still be bare?",
  objective:"Convert between mm², cm² and m², justify the factors and apply them to scale plans and tiled floors.",
  success:"I can explain the two factors in an area conversion and check the same surface by counting in two ways.",
  codes:"7Gg.04",
  homework:"Sketch a 12 by 8 tile floor with any rectangular corner removed. Choose a tile edge in cm. Label the area in cm² and m². Convince someone by splitting the floor a different way.",
  examples,notes:[
    ["Across and up","When each length contains ten smaller units, the square contains ten rows of ten."],
    ["Centimetre squares","1 cm² = 100 mm². 1 m² = 10 000 cm²."],
    ["Millimetre squares","1 m² = 1 000 000 mm²."],
    ["Direction","Smaller squares give a larger count. Changing the unit leaves the area itself unchanged."],
    ["Plans","Apply the scale to both sides. If 1 cm represents 5 m, then 1 cm² represents 25 m²."],
    ["Corners","Remove a rectangle or split the remaining floor into two rectangles. Keep every area in the same unit."]
  ]
});
