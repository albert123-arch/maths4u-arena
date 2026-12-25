import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-area-distance";

const solids="lower-0862-s8-solids",scale="s8MileScale",both="s8TwoTrips",slice="s8PrismSlice",net="s8TriangleNet",tent="s8PyramidNet";
const rule=" Use 5 miles ≈ 8 km.";
section("Follow the signs",reader,10,[1,2,3],
  "A group is setting up a travelling science exhibition. Keep a record of the measurements you use. Begin with the route signs. Decide which sign shows the longer distance before converting.",
  ["A sign at the depot","The depot is 45 miles from the first village. One group of 5 miles is about 8 km. Nine groups give about 72 km. A second route of 70 km would be a little shorter."]);
ask("Arrival by road","Two signs point to the exhibition. One says 15 miles. What number of kilometres should its replacement show?"+rule,scale,[15,0,0],24,
  "Find the number of groups of five miles.","Fifteen miles is three groups.","Multiply ~3\\times8=24~ km.");
ask("Which sign is closer?","The yellow sign shows 13 miles to the hall. The green sign shows 21 km. Which indicates the shorter journey?"+rule,both,[13,21,0],"Yellow",
  "Convert the yellow sign and use the same units for both.","The yellow route is about ~13\\times1.6=20.8~ km.","It is about 0.2 km shorter.",["Green","Yellow","Equal"]);
ask("Replace a faded unit","Two boards at the same place give distances of 40 and 64 to the same destination. One uses miles and one uses kilometres. Which unit belongs after 40?"+rule,both,[40,64,0],"Miles",
  "One mile covers more road than one kilometre.","The smaller number must go with the longer unit.","The ratio checks, as ~40\\times1.6=64~. The first board uses miles.",["Miles","Kilometres"]);
section("Check the journey log",reader,8,[4,5],
  "For a mixed journey convert before adding. Put a prediction next to each answer. Check whether the total exceeds each individual distance.",
  ["Out and back","A van drives 14 miles out and uses a different 24 km route back. The return distance is about ~24\\times5/8=15~ miles, so the total is about 29 miles."]);
ask("A different return road","A delivery driver covers 26 km outward and 14.5 miles back. Estimate the total in miles."+rule,scale,[26,1,0],30.75,
  "Divide the kilometre measurement by 1.6.","The outward distance is about 16.25 miles.","The round trip covers about ~16.25+14.5=30.75~ miles.");
ask("A late departure","A van travels at 45 miles per hour for 40 minutes. Estimate the distance travelled in kilometres."+rule,"s8JourneyTime",[45,40,0],48,
  "Forty minutes is a fraction of one hour.","The journey covers ~45\\times2/3=30~ miles.","Six groups of five miles give about 48 km.");
section("Cut the display panels",reader,10,[6,7],
  "Draw and label each panel. Indicate the perpendicular height with a right angle. Explain the calculation by moving a triangle or by joining a second panel.",
  ["A folded banner","A trapezium of perpendicular height 5 m and parallel sides 4 m and 10 m can be paired with a copy. The resulting area is ~14\\times5=70~ m². One banner covers 35 m²."]);
ask("A sloping logo","A parallelogram on the exhibition wall has base 18 dm and perpendicular height 7.5 dm. Work out its area in dm².","s8SlideTriangle",[18,7.5,40,0],135,
  "Slide a corner into place to make a rectangle.","The new rectangle has the same area and measures 18 dm by 7.5 dm.","The product is 135 dm².");
ask("A trapezium in two units","A sign has parallel sides of 2 m and 140 cm, with perpendicular height 80 cm. Find its area in m².","s8DoubleTrap",[20,14,8,40,0],1.36,
  "The diagram uses decimetres. Work in metres or convert the final area carefully.","The mean length is 1.7 m and height is 0.8 m.","The sign covers ~1.7\\times0.8=1.36~ m².");

section("Fill or wrap?",solids,10,[8,9,10],
  "Make two sketches of the same display. Mark a cross-section on one sketch and draw the net beside the other. Use cubic units for the filling and square units for the covering.",
  ["Inside and outside","A prism of length 7 cm has a right triangle of sides 3, 4 and 5 cm at each end. The inside holds ~6\\times7=42~ cm³. The outside covers ~12+12\\times7=96~ cm²."]);
ask("Fill a hanging sign","A hanging sign is a triangular prism of length 16 dm. Its triangular end has base 8 dm, height 3 dm and equal sides of 5 dm. How many litres of foam fill the sign? One cubic decimetre is one litre.",slice,[8,3,16,38,50,50,0],192,
  "Calculate an end area before using the length.","The triangular end covers 12 dm².","The sign holds ~12\\times16=192~ dm³, equivalent to 192 litres.");
ask("Decorate the rectangles","The prism is 16 dm long with triangular ends of sides 8 dm, 5 dm and 5 dm. What area in dm² is needed for the rectangular panels alone?",net,[5,16,1,30,1,0],288,
  "Find the perimeter around one triangular end.","The strip is ~8+5+5=18~ dm across.","Its area is ~18\\times16=288~ dm².");
ask("Include both ends","The rectangular panels cover 288 dm². Each triangular end has base 8 dm and perpendicular height 3 dm. What is the total area in dm²?",net,[5,16,1,30,0,0],312,
  "Two triangles of equal area complete the surface.","Together the ends cover ~8\\times3=24~ dm².","The full covering needs ~288+24=312~ dm².");
section("Check the canopy",solids,8,[11,12],
  "Use a pyramid net to check the difference between the face height and the vertical height. Cover only the specified faces. Look underneath before giving the final area.",
  ["Fabric over a stand","The square base measures 8 m on each edge. Four triangular sides of slant height 5 m cover ~4\\times8\\times5/2=80~ m². Adding a floor would require another 64 m²."]);
ask("An open canopy","A canopy is a square pyramid with base side 12 m and vertical height 8 m. The slant height of each triangular face is 10 m. Find the area of the four faces in m².",tent,[4,1,34,0,0],240,
  "Use the height on the face itself.","One triangle has area ~12\\times10/2=60~ m².","The four faces cover 240 m².");
ask("A smaller display","A closed square pyramid has base side 6 dm. Its total area is 96 dm². Find the slant height of each of its four identical triangular faces in dm.",tent,[2,1,30,1,1],5,
  "Find the area left after subtracting the base. Choose a matching design in the lab.","Each face covers ~(96-36)/4=15~ dm².","Its height is ~2\\times15/6=5~ dm.");
section("Challenge a design",solids,8,[13,14,15],
  "Compare a proposed change in three ways. Predict the effect, calculate it and turn the solid to see which faces changed. Use an example to test a general statement.",
  ["A longer carton","Keep two triangular ends of area 6 cm² each. If the wrap doubles from 60 to 120 cm², the whole area goes from 72 to 132 cm². A doubled length only doubles the wrap."]);
ask("Double the prism length","A triangular display of base 6 dm and height 4 dm grows from length 7 dm to length 14 dm. By what factor does the volume change?",slice,[6,4,7,31,50,50,0],2,
  "Compare the ratio of the lengths with the unchanged end area.","The volumes are ~12\\times7=84~ and ~12\\times14=168~ dm³.","The ratio is ~168/84=2~.");
ask("The extra covering","A prism with triangular end sides 6, 5 and 5 dm increases in length from 7 dm to 14 dm. Find the extra covering in dm².",net,[4,7,1,36,2,0],112,
  "Do the triangular ends get any bigger?","Only the rectangles grow. Each gains 7 dm in length.","The extra area is ~(6+5+5)\\times7=112~ dm².");
ask("Change all dimensions","The measurements of a square pyramid are all doubled. What factor multiplies the surface area?",tent,[1,1,33,0,0],4,
  "Set the scale to two. Examine a triangle and a square.","Each triangular base and its face height double. Each square side also doubles.","Every face area becomes four times as large. Their sum does too.");
ask("Scale and capacity","All dimensions of a triangular container are increased by a factor of 3. What factor multiplies its capacity?",slice,[6,3,12,35,50,50,0],27,
  "There are two measurements on the end and a third along the container.","The area increases by a factor of 9 and the length by a factor of 3.","Their product gives a capacity factor of 27.");
ask("A same-volume swap","A triangular prism has base 10 cm, height 6 cm and length 8 cm. Its height is halved and the base is unchanged. What length in cm preserves the volume?","s8PrismDesign",[10,3,8,35,240,0,0],16,
  "Keep the volume fixed in the design lab.","The original volume is 240 cm³, and the new end covers 15 cm².","A length of 16 cm gives the original volume.");
ask("One fewer face","A closed square pyramid of side 8 cm and face height 5 cm loses its square base. What fraction of its original surface area is left?",tent,[2,1,30,1,1],"5/9",
  "Compare the triangles with all five faces.","The sides cover 80 cm² and the full surface covers 144 cm².","The remaining fraction is ~80/144=5/9~.");
section("Exit check",reader,6,[19,20,21],"For each situation, name the quantity and the appropriate units before calculating.");
ask("Exit · Distance","A van travels 34 miles to its final stop. Estimate the distance in kilometres."+rule,scale,[34,0,0],54.4,
  "Expect a larger number of kilometres.","Each mile represents about 1.6 km.","The estimate is ~34\\times1.6=54.4~ km.");
ask("Exit · Width","A trapezium with area 81 cm² and height 6 cm has one parallel side of 16 cm. Find the other side in cm.","s8TargetArea",[16,8,6,81,0],11,
  "Divide by height to find the mean of the parallel lengths.","The mean is 13.5 cm and the lengths total 27 cm.","The missing length is ~27-16=11~ cm.");
ask("Exit · Fill the case","A triangular case holds 288 cm³ and has end base 9 cm and end height 4 cm. Find its internal length in cm.","s8PrismDesign",[9,4,12,34,288,0,0],16,
  "Divide the volume by the end area.","The area of the triangular end is ~9\\times4/2=18~ cm².","The length is ~288/18=16~ cm.");

export const distanceReview8Deck=assemble(lowerLessons[162],groups,cards,{model:net,seed:[5,16,1,30,0,0]},{
  hook:"A travelling exhibition needs directions, display panels and packing material. Which measurements belong on a route map and which belong on a net?",
  objective:"Select and justify methods for converting distances, finding plane areas and measuring the inside and outside of solids.",
  success:"I can name the measurement, calculate in consistent units and use a drawing or a model to check the result.",
  codes:"8Gg.03 · 8Gg.04 · 8Gg.06 · 8Gg.08 · TWM.02",
  homework:"Design a closed triangular case. Show its volume and the area of its net. Double its length and predict each new measurement before calculating. Explain why the two scale factors differ.",
  examples,notes:[
    ["Distance","~5~ miles ~\\approx8~ km. Convert before adding."],
    ["Plane area","Use base or mean parallel length times perpendicular height."],
    ["Volume","Multiply the constant cross-sectional area by length."],
    ["Covering","Sum the areas of the exposed faces."],
    ["Check","Doubling every length multiplies each face area by four."]
  ]
});
