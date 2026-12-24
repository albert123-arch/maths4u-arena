import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-area";

section("How big is a hectare?",reader,12,[1,2,4,5,6],"Build a hectare from metre squares, then test whether a hectare has to be square.",
  ["A walk round a field","A square with sides of 100 m has area ~100\\times100=10000~ m². That area is called one hectare, written 1 ha. Walking round its edge takes 400 m. The walk measures a length. The grass covers an area."]);
ask("Count the turf","A square of grass is 100 m across. Imagine it covered with 1 m squares. Give the number of squares in a row, the number of rows and the area in m².","s7InsideUnit",[3,0],[100,100,10000],
  "One row extends all the way along one edge.","A hundred squares cover a strip just one metre wide.","A hundred such strips cover 10 000 m², which is one hectare.","ordered");
ask("The survey grid","A square hectare is split into 10 equal rows and 10 equal columns. Give the edge of one cell in m, its area in m² and the area of a full row in m².","s7LandGrid",[0,1,0,0],[10,100,1000],
  "Divide the edge of 100 m into ten.","Each side is 10 m, so a cell covers 100 m².","Ten cells along the row cover 1000 m².","ordered");
ask("One small plot","On a grid of 100 equal cells covering a hectare, give the area of one cell in m² and in ha.","s7LandGrid",[0,0,1,0],[100,0.01],
  "One cell is one hundredth of the whole.","Divide 10 000 m² by 100 for 100 m².","A hundredth of a hectare is 0.01 ha.","ordered");
ask("Half the meadow","A pond covers five complete rows of a ten-row hectare grid. Give the pond area in m² and ha.","s7LandGrid",[0,5,0,0],[5000,0.5],
  "All ten rows have the same area.","Five rows are half the meadow.","Half a hectare is 5000 m² or 0.5 ha.","ordered");
ask("Test a long field","Lina thinks a field 200 m by 50 m must be larger than one hectare because one side is so long. Give the field area in m², its area in ha and the perimeter in m.","s7LongField",[200,50,1,0],[10000,1,500],
  "Compare the product of the sides with the sum around the edge.","The product is 10 000 m², exactly one hectare.","The perimeter is ~2(200+50)=500~ m. A longer fence can enclose the same area.","ordered");
ask("Another shape for a hectare","A rectangular tree nursery covers 1 ha. Its width is 40 m. Give the required area in m² and the length in m.","s7LongField",[100,40,1,0],[10000,250],
  "Divide a known area by the width.","One hectare is 10 000 m².","The length must be ~10000\\div40=250~ m. Check by building the rectangle.","ordered");

section("Relabel a field",reader,13,[7,9,11,12,14,16],"Use groups of ten thousand to change between hectares and square metres.",
  ["Eight full rows and part of another","A plot covers 83 cells of the hectare grid. Each cell covers 100 m². The plot measures 8300 m², or 0.83 ha. There are 17 cells left."]);
ask("Two pastures","Pastures have areas 4 ha and 11 ha. Give the areas in m² in order.","s7LongField",[400,100,1,0],[40000,110000],
  "Each hectare contributes 10 000 m².","Four hectares cover 40 000 m².","Eleven cover 110 000 m².","ordered");
ask("Part of a hectare","The green area of a park covers 0.3 ha and the paths cover 0.06 ha. Give both in m², green area first.","s7LandGrid",[0,3,0,0],[3000,600],
  "Separate tenths and hundredths of a hectare.","Three tenths of 10 000 is 3000.","Six hundredths of 10 000 is 600.","ordered");
ask("Count the shaded cells","A garden occupies three full rows and seven more cells of a 100-cell hectare grid. Give the number of shaded cells, the area in m² and the area in ha.","s7LandGrid",[0,3,7,0],[37,3700,0.37],
  "A row has ten cells.","The count is ~30+7=37~. Each cell is 100 m².","This makes 3700 m² or 0.37 ha.","ordered");
ask("Beyond one frame","A soft fruit farm has 1.4 ha of berries and 2.08 ha of vines. Give the two areas in m² in that order.","s7LandGrid",[0,4,0,0],[14000,20800],
  "A full frame gives 10 000 m². Use the model for the remaining part.","One frame and four rows cover 14 000 m².","Two frames and eight cells cover 20 800 m².","ordered");
ask("Read the land register","Plots are listed as 65 000 m² and 7200 m². Express the two areas in ha in order.","s7LongField",[650,100,1,0],[6.5,0.72],
  "Count groups of 10 000 m².","The first area is six and a half hectares.","The second area is ~7200\\div10000=0.72~ ha.","ordered");
ask("A narrow strip","A fence separates off 350 m² from 1 ha. Give the strip area in ha and the remaining area in ha.","s7LandGrid",[0,0,3,0],[0.035,0.965],
  "Shade three cells in the model. Allow another half of a cell for the last 50 m².","The strip has area ~350\\div10000=0.035~ ha.","Subtract from one hectare to get 0.965 ha.","ordered");
ask("Old and new units","The farm measures 5 ha and another 2700 m². Give the whole area in m² and ha.","s7LandGrid",[0,2,7,0],[52700,5.27],
  "Convert the five whole hectares first.","The sum is 50 000 plus 2700, or 52 700 m².","Divide by 10 000 for 5.27 ha.","ordered");
ask("Which plot is bigger?","Plot A covers 0.82 ha and plot B covers 8500 m². Give A in m² and the difference in m² between the plots.","s7LandGrid",[0,8,2,0],[8200,300],
  "Use one unit to compare.","Plot A covers 8200 m².","Plot B is larger by 300 m².","ordered");
ask("Take away the pond","An allotment site covers 2.75 ha. A pond uses 1800 m². Give the site area in m², then the land left in m² and ha.","s7LandGrid",[0,1,8,0],[27500,25700,2.57],
  "Convert before subtracting.","The site covers 27 500 m². Subtract 1800 to leave 25 700 m².","The remaining area is 2.57 ha.","ordered");
ask("Equal shares","Five families share a 300 m by 80 m field equally. Give the field area in ha, then one share in m² and ha.","s7LongField",[300,80,5,0],[2.4,4800,0.48],
  "Calculate the whole area before sharing.","The rectangle covers 24 000 m², or 2.4 ha.","A fifth is 4800 m² or 0.48 ha.","ordered");

section("Zoom out to a square kilometre",reader,14,[17,18,19,21,23,24,25],"Predict how many hectares cover a square kilometre. Convince a partner using sides as well as areas.",
  ["A bigger frame","A square of side 1 km has side 1000 m. Ten squares of side 100 m fit across it. Each covers one hectare. Ten rows of ten hectares cover the full square kilometre."]);
ask("Build a reserve","A square reserve has side 1 km. Give that side in m, the number of 100 m sides along it, then the total number of hectares in the reserve.","s7LandGrid",[1,1,0,0],[1000,10,100],
  "The number across is only the first row.","A side of 1000 m holds ten lengths of 100 m.","Ten rows of ten hectares give 100 ha.","ordered");
ask("Double check the area","Find the area in m² of a 1 km square. Then give the area in m² of 100 ha. Compare your answers.","s7LongField",[1000,1000,10,0],[1000000,1000000],
  "Use two different calculations.","The square covers ~1000\\times1000=1000000~ m².","A hundred hectares cover ~100\\times10000=1000000~ m² as well.","ordered");
ask("Same pattern, different frame","On both grids shade 24 cells out of 100. Give the shaded area in ha for the 1 ha grid, then for the 1 km² grid. Give the factor of increase.","s7LandGrid",[0,2,4,0],[0.24,24,100],
  "Change the frame and keep both row controls unchanged.","Each cell on the first grid is 0.01 ha, giving 0.24 ha.","Each cell on the second grid is 1 ha, giving 24 ha. The factor is 100.","ordered");
ask("Pine woods","Two woods measure 0.6 km² and 0.09 km². Give the areas in ha, in order.","s7LandGrid",[1,6,0,0],[60,9],
  "There are 100 ha in one square kilometre.","Six tenths of 100 is 60.","Nine hundredths of 100 is 9.","ordered");
ask("Report in square kilometres","A ranger reports 43 ha of woodland and 158 ha of open land. Give these areas in km² in order.","s7LandGrid",[1,4,3,0],[0.43,1.58],
  "A whole square kilometre is a group of 100 ha.","Forty-three hectares cover 0.43 km².","One hundred and fifty-eight hectares cover 1.58 km².","ordered");
ask("A mixed label","An island measures 3 km² and 7 ha more. Give its area in ha and then in km².","s7LandGrid",[1,0,7,0],[307,3.07],
  "Seven hectares are seven cells on the square kilometre grid.","There are 300 ha in three square kilometres. Add seven for 307 ha.","That is 3.07 km².","ordered");
ask("From metres to a map","Protected land covers 326 000 m². Give its area in ha and then in km².","s7LongField",[1000,330,1,0],[32.6,0.326],
  "The field model gives an upper estimate of 330 000 m². Use the exact area in the question.","Divide by 10 000 for 32.6 ha.","Divide by another 100 for 0.326 km². Both results are a little below the estimate.","ordered");
ask("Planting trees","A planting area is 0.48 km². The team has finished 13 ha. Give the original area in ha, then the area left in ha and m².","s7LandGrid",[1,4,8,0],[48,35,350000],
  "Express the two areas in hectares.","There are 48 ha at first, leaving 35 ha after planting.","Multiply 35 by 10 000 for 350 000 m².","ordered");
ask("A square of marsh","A square marsh has sides of 500 m. Give its area in m², ha and km². Decide whether it covers half of a square kilometre.","s7LongField",[500,500,1,0],[250000,25,0.25],
  "Half of each side gives a quarter of the area.","The product is 250 000 m², or 25 ha.","It covers only 0.25 km². Four of these squares fit in a square kilometre.","ordered");

section("Make a land-use decision",reader,16,[26,27,28,29,31,32],"Interpret a plan, compare plots and distinguish total area from space for whole square plots.",
  ["A sports field","A pitch 120 m long and 50 m wide has area 6000 m² or 0.6 ha. If a path takes up 450 m², there are 5550 m² or 0.555 ha left. Subtract areas only when their units agree."]);
ask("Choose every hectare","Which rectangles have area exactly 1 ha? Lengths are given in metres.","s7LongField",[250,40,1,0],"100 × 100|250 × 40|500 × 20",
  "Calculate the product for each pair.","The products in order are 10 000, 10 000, 7500 and 10 000 m².","Three fields each cover a hectare despite their different shapes.",
  ["100 × 100","250 × 40","150 × 50","500 × 20"]);
ask("A misleading shortcut","A farmer says 1 km² equals 10 ha because 1000 divided by 100 is ten. Select every valid reply.","s7LandGrid",[1,1,0,0],"Ten hectares make just one row.|There are ten rows with ten hectares each.",
  "Sketch the next row of hectare squares.","The division counts how many fit along the side.","Ten such rows give 100 hectares. Area needs both lengths.",
  ["Ten hectares make just one row.","One hectare has an edge of 1 km in every direction.","There are ten rows with ten hectares each.","A square kilometre contains only 10 000 m²."]);
ask("Map of a farm","A map uses 2 cm for 100 m. A rectangular farm measures 7 cm by 4 cm on the map. Give its actual dimensions in m in order and its area in ha.","s7PlanScale",[2,100,7,0],[350,200,7],
  "Find the distance represented by one centimetre.","Each centimetre stands for 50 m, so the dimensions are 350 m and 200 m.","The product is 70 000 m², which is 7 ha.","ordered");
ask("Orchard extension","An orchard 320 m by 150 m grows by another 0.7 ha. What is its new area in hectares?","s7LongField",[320,150,1,0],5.5,
  "Use the area before adding land.","The orchard starts at 48 000 m² or 4.8 ha.","Add 0.7 ha to get 5.5 ha.");
ask("How much fencing?","A rectangular 3 ha field is 200 m wide. How many metres of fencing surround it, without gaps?","s7LongField",[100,200,1,0],700,
  "Recover the missing side before finding the perimeter.","The area is 30 000 m². Divide by 200 m for a length of 150 m.","The boundary is ~2(150+200)=700~ m.");
ask("Space for each group","A school rents 1.8 ha. It reserves 3000 m² for paths and shares the remaining area equally between six groups. How many square metres does each group get?","s7LongField",[150,100,6,0],2500,
  "Take out the paths before dividing. The model represents the usable land.","There are ~18000-3000=15000~ m² available.","Dividing by six gives 2500 m² per group.");
ask("Whole square pens","A 240 m by 160 m field is divided into 100 m by 100 m pens aligned with the sides in a grid. Only complete pens count. Give the field area in ha, the number of complete pens and the area left in ha.","s7LongField",[240,160,1,0],[3.84,2,1.84],
  "Check how many fit along each side. A spare strip can be too narrow for another pen.","The area is 38 400 m² or 3.84 ha. Two pens fit along the length and only one row fits across.","Two pens use 2 ha and leave 1.84 ha. Total area alone does not settle the layout.","ordered");

section("Exit · check the units",reader,5,[33,34,35],"Show that you can move between all three units and justify a missing length.");
ask("Exit · farmland","A farm has 0.73 ha under crops. How many square metres is this?","s7LandGrid",[0,7,3,0],7300,
  "Think of 73 small cells in a hectare.","Each cell has area 100 m².","Seventy-three cells cover 7300 m².");
ask("Exit · a wildlife map","A wildlife corridor covers 0.15 km². Give its area in ha and m².","s7LandGrid",[1,1,5,0],[15,150000],
  "First multiply by 100, then by 10 000.","Fifteen hundredths of a square kilometre is 15 ha.","Fifteen hectares cover 150 000 m².","ordered");
ask("Exit · find the width","A field of 1.2 ha has length 150 m. Find its width in metres.","s7LongField",[150,100,1,0],80,
  "The product of the dimensions must be 12 000 m².","Divide 12 000 by 150 to get 80 m.","Check that a 150 m by 80 m rectangle covers 1.2 ha.");

export const hectaresDeck=assemble(lowerLessons[75],groups,cards,{model:"s7LandGrid",seed:[0,2,4,0]},{
  hook:"Two maps show exactly 24 shaded squares. One map covers a hectare and the other covers a square kilometre. How much land is shaded on each?",
  objective:"Connect hectares, square metres and square kilometres using grids and solve land measurement problems.",
  success:"I can sketch a hectare, explain the factor of 100 between ha and km² and choose a common unit for a comparison.",
  codes:"7Gg.04",
  homework:"Design two rectangular fields of 2 ha with different perimeters. Find the fence length for each and explain which you would choose if fencing were expensive.",
  examples,notes:[
    ["Hectare","A 100 m by 100 m square covers 1 ha or 10 000 m²."],
    ["Shape","A rectangle can cover a hectare without being a square."],
    ["Kilometre grid","Ten hectare squares across and ten rows give 100 ha or 1 km²."],
    ["Common unit","Convert both areas to the same unit before adding, subtracting or comparing."],
    ["Boundary","Multiply side lengths for area. Add the sides to measure fencing."],
    ["Fit","Count whole plots in each direction when the layout matters."]
  ]
});
