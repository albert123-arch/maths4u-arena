import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-area",volume="lower-0862-s7-solids-volume",surface="lower-0862-s7-views-surface";

section("Choose an area unit",reader,10,[1,2,3],"Match a surface to a unit and use the two length factors to check the conversion.",
  ["Test a label","A mat has an area of 1.2 m². A label reading 120 cm² cannot be right. A single square metre already contains 10 000 centimetre squares, so the correct value is 12 000 cm²."]);
ask("A badge and a stamp","A badge covers 7.25 cm² and a stamp covers 690 mm². Give the badge area in mm² and the difference in the two areas in mm².","s7InsideUnit",[0,0],[725,35],
  "The smaller unit makes the count larger.","Multiply 7.25 by 100 to obtain 725 mm².","The badge is larger by ~725-690=35~ mm².","ordered");
ask("A sheet for a sign","A plastic sheet measuring 60 cm by 45 cm is trimmed to remove 300 cm². Give its original area in cm² and remaining area in m².","s7InsideUnit",[1,1],[2700,0.24],
  "Subtract with matching units, then convert.","The sheet covers 2700 cm². Removing the trim leaves 2400 cm².","Divide by ten thousand to get 0.24 m².","ordered");
ask("Challenge a claim","A pupil says 7200 mm² is 0.72 m². Give the correct area in cm² and m². Explain how to check the decimal places.","s7InsideUnit",[2,0],[72,0.0072],
  "Use an intermediate centimetre square.","Divide by 100 to get 72 cm², then by 10 000 to get 0.0072 m².","A direct check divides by one million because a metre has 1000 mm in each direction.","ordered");

section("Measure the land",reader,18,[4,5,6,7,8,9],"Compare hectares with both m² and km². Defend the scale factor before sharing a field.",
  ["A sports site","A rectangle of 200 m by 150 m covers 30 000 m² or 3 ha. A track taking 0.6 ha leaves 2.4 ha for other uses. A quick check in square metres gives 24 000 m²."]);
ask("Grids on different maps","Shade 46 of the 100 equal cells on each of two maps. One frame covers 1 ha, the other 1 km². Give the two shaded areas in m², smaller first.","s7LandGrid",[0,4,6,0],[4600,460000],
  "Switch the frame while keeping the same cells.","Each small-map cell covers 100 m², so 46 cover 4600 m².","A cell of the larger frame covers a hectare, so 46 cover 460 000 m².","ordered");
ask("Community orchard","A rectangular orchard is 350 m by 80 m. Give the area in m² and ha.","s7LongField",[350,80,1,0],[28000,2.8],
  "Find the product of the two lengths.","The orchard covers 28 000 m².","There are 2.8 groups of 10 000, giving 2.8 ha.","ordered");
ask("Complete a boundary","A rectangular field of 3.6 ha is 120 m wide. Give the missing length and perimeter, both in metres.","s7LongField",[100,120,1,0],[300,840],
  "Convert to m² before dividing by the known width.","Divide 36 000 by 120 for a length of 300 m.","Twice the sum of 300 and 120 is 840 m.","ordered");
ask("New woodland","There are 0.27 km² of trees in a reserve. A further 45 000 m² is planted. Give the new planting in ha and the combined woodland in ha.","s7LandGrid",[1,2,7,0],[4.5,31.5],
  "Use hectares for both parts.","The new area is 4.5 ha and the existing woodland covers 27 ha.","Their sum is 31.5 ha.","ordered");
ask("Compare two parks","North Park measures 0.065 km². South Park measures 6 ha and 800 m². Give their areas in m² in that order, then the difference in m².","s7LandGrid",[0,0,8,0],[65000,60800,4200],
  "One square kilometre covers a million square metres.","North Park covers 65 000 m² and South Park covers 60 800 m².","The difference is 4200 m².","ordered");
ask("Eight equal plots","A 400 m by 200 m site reserves 1.6 ha for access. The rest is divided into eight equal plots. Give the area left in ha and one plot in m².","s7LongField",[400,200,8,0],[6.4,8000],
  "Remove the access land before sharing.","The site covers 8 ha. After removing 1.6 ha, 6.4 ha remain.","Share 64 000 m² equally to get 8000 m² per plot.","ordered");

section("Defend a height",reader,9,[10,11],"Show why only the perpendicular distance belongs in a triangle area calculation.",
  ["Check with a rectangle","A triangle of base 5 m and height 6 m fits inside a 5 m by 6 m rectangle if the height lands inside the base. Two right triangles show that it covers half the rectangle, or 15 m². Slide the peak sideways. The base and height still give the same product."]);
ask("Outside the path","A triangle has a horizontal 14 m base. The height meets its extension 4 m to the left and measures 9 m. Give the area of the extra right triangle and the original triangle in m².","s7BaseProof",[14,9,-4,0],[18,63],
  "The surrounding right triangle has a base of 18 m.","The outside part covers half of 4 times 9, or 18 m².","The large triangle covers 81 m². Removing the extra part leaves 63 m².","ordered");
ask("Front of a library","A rectangular wall 16 m wide and 7 m high has a roof triangle of the same width. The peak is 12 m above the ground. Give the rise in m, roof triangle area and total front area in m².","s7RoofCut",[16,7,5,0,0],[5,40,152],
  "Only part of the 12 m is above the wall.","The rise is 5 m. The triangle covers ~16\\times5/2=40~ m².","Add the 40 m² triangle to the 112 m² wall to get 152 m².","ordered");

section("Cover or fill?",volume,11,[12,13,14],"Count layers for volume and faces for surface area. Explain the power on each unit.",
  ["A model brick","A 5 cm by 3 cm by 2 cm brick occupies ~5\\times3\\times2=30~ cm³. The six faces cover ~2(15+10+6)=62~ cm². Wrapping measures area. Making the solid measures volume."]);
ask("Packed cubes","A cuboid 8 cm long and 7 cm deep holds 280 unit cubes of edge 1 cm with no space left. Give the base area in cm² and height in cm.","s7BuildVolume",[8,7,3,38,2],[56,5],
  "How many cubes fill the first layer?","The 8 by 7 base covers 56 cm².","There are ~280\\div56=5~ full layers, so the height is 5 cm.","ordered");
ask("A missing lid","A cuboid measures 12 cm by 5 cm by 4 cm. It rests on the 12 by 5 face. Give its closed surface area, then its area with the lid removed, in cm².","s7FacePairs",[12,5,4,0,0,332],[256,196],
  "The removed face matches the base.","Double ~60+48+20~ for 256 cm².","Without the lid subtract 60 to leave 196 cm².","ordered");
ask("Same material","A block of 10 mm by 6 mm by 4 mm is reshaped without loss into a bar of width 4 mm and height 3 mm. Give the volume in mm³ and the new length in mm.","s7BuildVolume",[10,6,4,35,0],[240,20],
  "The reshaped bar occupies the same volume.","The original product is 240 mm³.","Each 1 mm slice needs 12 mm³. Dividing gives a length of 20 mm.","ordered");

section("Exit · check the dimensions",surface,12,[15,16,17],"Record an answer with its unit and a short justification for each decision.");
ask("Exit · choose the calculation","A closed box measures 4 m by 3 m by 2 m. Which statements are correct?","s7FacePairs",[4,3,2,1,0,331],"The six faces cover 52 m².|The space inside is 24 m³ if thickness is ignored.",
  "Use all three dimensions for volume and three pairs for area.","The faces cover ~2(12+8+6)=52~ m².","The volume is ~4\\times3\\times2=24~ m³.",
  ["The six faces cover 52 m².","The box needs 24 m² of wrapping without overlap.","The space inside is 24 m³ if thickness is ignored.","The area of the largest face is 24 m²."]);
ask("Exit · compare surfaces","A cube of edge 10 cm and a closed cuboid measuring 20 cm by 10 cm by 5 cm have the same volume. Give the two surface areas in cm² in order and the extra area of the larger surface in cm².","s7FacePairs",[20,10,5,1,0,32],[600,700,100],
  "Find both totals even though the volumes match.","The cube has six 100 cm² faces. The cuboid covers ~2(200+100+50)=700~ cm².","The cuboid has 100 cm² more surface.","ordered");
ask("Exit · garden sign","A rectangular sign 2 m wide and 1 m high has a triangle on top of base 2 m and perpendicular height 0.5 m. Give its front area in m² and cm².","s7RoofCut",[4,2,1,0,0],[2.5,25000],
  "Each unit in the model is 0.5 m. Add the separate areas in m² first.","The rectangle covers 2 m². The triangle adds 0.5 m².","Multiply 2.5 by 10 000 to obtain 25 000 cm².","ordered");

export const measureReviewDeck=assemble(lowerLessons[79],groups,cards,{model:"s7FacePairs",seed:[5,3,2,2,0,30]},{
  hook:"A designer needs to buy land, paint a wall and fill a box. Which measurements need two lengths, which need three and how can you check the units?",
  objective:"Review metric area, hectares, triangle and compound area, and the volume and surface area of cuboids.",
  success:"I can select the measure and unit first, calculate it and then check the result using a different method.",
  codes:"7Gg.04 · 7Gg.05 · 7Gg.07 · 7Gg.09",
  homework:"Choose a question where a unit or a hidden face could cause a mistake. Write a plausible wrong answer. Draw a labelled diagram, correct it and explain the first incorrect step.",
  examples,notes:[
    ["Land","1 km² = 100 ha. 1 ha = 10 000 m²."],
    ["Area units","Count the smaller squares in both directions. 1 m² = 10 000 cm²."],
    ["Triangle","Use half the product of the base and perpendicular height."],
    ["Volume","Count a layer and multiply by the number of layers. State a cubic unit."],
    ["Surface","Count each exposed face once. State a square unit."]
  ]
});
