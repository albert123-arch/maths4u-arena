import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-units-volume";

const area="lower-0862-s9-circles-compound",sweep="s9LayerPrism",tube="s9BoredCylinder",cube="s9Immersion",tank="s9VolumeFill";
const exact=" Give only the number multiplying π in the exact volume in cm³.";
section("Slide a section through a solid",reader,11,[1,2,4,5,6,8],
  "A right prism has the same cross-section all along its length when cut parallel to its ends. Imagine stacking unit-thick layers. Each contributes the numerical area of the end in cubic units. A fraction of a layer contributes the same fraction of its volume. So ~V=A\\ell~, with section area A and perpendicular length ~\\ell~.",
  ["Three and a half layers","A section of 14 cm² sweeps through 3.5 cm. Three centimetres contribute 42 cm³ and the final half centimetre contributes 7 cm³. The total is 49 cm³."]);
ask("Three layers","A rectangular end is 5 cm by 4 cm. It moves 3 cm perpendicular to itself. Find the swept volume in cm³.",sweep,[5,4,3,1,100,34,0],60,
  "Calculate the area before counting layers.","Each centimetre of length contributes ~5\\times4=20~ cm³.","Three such layers have volume 60 cm³.");
ask("Half the bounding rectangle","A right triangular section has perpendicular sides 5 cm and 4 cm. It sweeps through 3 cm. Find the volume in cm³.",sweep,[5,4,3,2,100,34,0],30,
  "Compare with the rectangular end.","The triangle has area ~5\\times4/2=10~ cm².","The volume is ~10\\times3=30~ cm³.");
ask("A trapezium end","A trapezium has parallel sides 8 and 4 cm, 6 cm apart. It is the end of a right prism of length 5 cm. Find the volume in cm³.",sweep,[8,6,5,3,100,30,0],180,
  "Use the average of the two parallel sides.","The section has area ~ (8+4)\\times6/2=36 ~ cm².","Multiplying by 5 gives 180 cm³.");
ask("A missing corner","Start with an 8 cm by 6 cm end. Remove a 4 cm by 3 cm rectangle from its top right corner along the full 5 cm length of a block. What volume remains, in cm³?",sweep,[8,6,5,4,100,30,0],180,
  "Use the section left behind.","The remaining area is ~48-12=36~ cm².","The prism has volume 180 cm³. A different outline can give the same volume.");
ask("Identify a usable section","You can see a triangular end and three rectangles on a right triangular prism. Which area can be multiplied directly by the perpendicular distance between its triangular ends?",sweep,[6,8,9,2,50,38,0],"The area of one triangular end",
  "Look along the length. Imagine a cut halfway between the triangular ends.","Parallel cuts give the same triangle throughout.","Use the area of one triangular end. A rectangular side uses the length already.",["The area of one triangular end","The area of any rectangular side","The sum of both triangular end areas"]);
ask("The same rule for a circle","A cylinder has a circular section of area ~9\\pi~ cm² and height 9 cm."+exact,tube,[3,9,0,50,46,0],81,
  "The area is supplied. A radius is unnecessary.","Each section parallel to the circular end has area ~9\\pi~ cm².","Multiplying by 9 gives ~81\\pi~ cm³.");
ask("A partial sweep","An end has area 36 cm². It has moved three quarters of the way through a prism of length 12 cm. What volume has it swept out, in cm³?",sweep,[8,6,12,4,75,26,0],324,
  "Calculate the length covered so far.","Three quarters of 12 cm is 9 cm.","The swept volume is ~36\\times9=324~ cm³.");
ask("Predict two changes","A new prism has twice the cross-sectional area and half the length of an old one. Compare their volumes.",sweep,[4,4,8,1,100,52,0],"They are equal",
  "Track both factors in the volume formula.","The new product is ~2A\\times(\\ell/2)~.","The factors cancel to leave the original volume.",["The new one has twice the volume","They are equal","The new one has half the volume"]);

section("Choose an end and a length",reader,10,[9,10,11,12],
  "Start with the cross-section you know how to measure. In a cuboid, changing the choice of end also changes the corresponding length. For a cylinder use ~V=\\pi r^2h~ and measure h at right angles to the base. Keep π until a decimal result is requested.",
  ["Work backwards","A right prism of volume 120 cm³ is 8 cm long. The section area is ~120/8=15~ cm². If the section is a triangle with base 6 cm, its perpendicular height is ~2\\times15/6=5~ cm."]);
ask("Use a different face","A cuboid measures 4 cm by 7 cm by 9 cm. Choose the 7 cm by 9 cm face as the end. Enter its area in cm² and the corresponding length in cm, in that order.",sweep,[7,9,4,1,50,40,0],[63,4],
  "The end already uses two of the three dimensions.","Its area is ~7\\times9=63~ cm².","The length perpendicular to this face is 4 cm.","ordered");
ask("Check the diameter","A cylinder has diameter 10 cm and axial length 7 cm."+exact,tube,[5,7,0,100,35,0],175,
  "Halve the diameter before squaring.","The radius is 5 cm, so the end area is ~25\\pi~ cm².","The volume is ~175\\pi~ cm³.");
ask("A roof section","A right prism has volume 168 cm³ and length 8 cm. Its triangular end has base 7 cm. Find the perpendicular height of that triangle in cm.",sweep,[7,6,8,2,55,45,0],6,
  "First recover the area of the triangle.","The end area is ~168/8=21~ cm².","Solve ~7h/2=21~ to get 6 cm.");
ask("A square end","A prism is 11 cm long. Its volume is 396 cm³ and its end is a square. Find the side length in cm.",sweep,[6,6,11,1,45,44,0],6,
  "Divide to get an area, then recover a side.","The area is ~396/11=36~ cm².","The positive square root is 6 cm.");
ask("Recover the radius","The volume of a right cylinder is ~392\\pi~ cm³ and its height is 8 cm. Find the radius in cm.",tube,[7,8,0,45,65,0],7,
  "Divide by height and by π.","The equation is ~r^2=392/8=49~.","The radius is 7 cm.");

section("Match units and split the end",area,11,[14,16,17,19,20],
  "Convert all lengths into the same unit before multiplying. If a section is made of simple shapes, add the areas of non-overlapping pieces or remove the missing part. Only then multiply by the common length.",
  ["A change of units","A cylinder with a 20 mm radius and a height of 6 cm has radius 2 cm. Its volume is ~\\pi\\times2^2\\times6=24\\pi~ cm³. The radius conversion factor is squared in the area."]);
ask("A short roller","A cylindrical roller has radius 35 mm and width 12 cm along its axis."+exact,tube,[3.5,12,0,100,44,0],147,
  "Convert 35 mm to centimetres.","The radius is 3.5 cm and its square is 12.25 cm².","The volume is ~12.25\\times12\\pi=147\\pi~ cm³.");
ask("A vertical drum","A cylinder has radius 6 cm and height 0.4 m."+exact,tube,[6,40,0,75,47,0],1440,
  "Convert the height to centimetres.","The height is 40 cm.","The volume is ~6^2\\times40\\pi=1440\\pi~ cm³.");
ask("An axle","A solid cylindrical axle has diameter 18 mm and length 50 mm."+exact,tube,[9,50,0,40,57,0],4.05,
  "The model can use millimetres throughout. Convert the result to cm³.","The radius is 9 mm. The volume is ~9^2\\times50\\pi=4050\\pi~ mm³.","Divide by 1000, since 1 cm³ is 1000 mm³. This gives ~4.05\\pi~ cm³.");
ask("A cylindrical cup","The internal radius is 4 cm and the inside depth is 10 cm. Use ~\\pi=3.14~ for this estimate. How many mL would fill the cup to the brim?",tube,[4,10,0,100,46,0],502.4,
  "The model displays the exact multiple of π.","The internal volume is ~160\\pi~ cm³.","Using 3.14 gives 502.4 cm³ or 502.4 mL.");
ask("Find the height","A cylinder holds exactly ~0.18\\pi~ litres. Its inside radius is 3 cm. What is its inside height in cm?",tube,[3,20,0,30,25,0],20,
  "One litre is 1000 cm³.","Its volume is ~180\\pi~ cm³ and base area is ~9\\pi~ cm².","Dividing gives 20 cm.");
ask("A house-shaped end","The cross-section consists of a rectangle 10 cm wide and 4 cm high, topped by a triangle of base 10 cm and height 4 cm. Find the cross-sectional area in cm².",sweep,[10,8,14,5,0,0,0],60,
  "The two parts share a boundary but have no overlapping area.","The rectangle has area 40 cm² and the triangle has area 20 cm².","Add to get 60 cm².");
ask("A solid doorstop","A doorstop has a constant house-shaped end consisting of a 10 cm by 4 cm rectangle with a triangular roof of base 10 cm and height 4 cm. The length is 14 cm. Find its volume in cm³.",sweep,[10,8,14,5,100,40,0],840,
  "The roof area is half that of the rectangle.","The end area is ~40+20=60~ cm².","The volume is ~60\\times14=840~ cm³.");

section("Compare and reverse",reader,11,[21,23,24,26,27],
  "Test a comparison using section area and length as separate factors. If the volume is known, divide by the known factor. A hollow section needs the area of the outer shape less the area removed, with the whole difference swept through the full length.",
  ["A tube","A hollow cylinder has outside radius 5 cm and inside radius 4 cm. Its material occupies ~\\pi(25-16)=9\\pi~ cm² at each cross-section. A 3 cm length contains ~27\\pi~ cm³ of material."]);
ask("A square bar","A square bar has side 6 cm and length 15 cm. Find the volume in cm³.",sweep,[6,6,15,1,100,60,0],540,
  "Multiply the square of the side by the length.","The area of the end is 36 cm².","There are 15 such unit layers, giving 540 cm³.");
ask("A triangular bar","A triangular bar has cross-sectional base 12 cm, perpendicular height 6 cm and length 15 cm. Find its volume in cm³.",sweep,[12,6,15,2,100,60,0],540,
  "Find the area of the triangular end.","It is ~12\\times6/2=36~ cm².","The volume is 540 cm³.");
ask("An equal-volume challenge","A bar has a constant 36 cm² section and length 15 cm. A second bar has a 45 cm² section. Find the length in cm required for equal volumes.",sweep,[9,5,12,1,100,65,0],12,
  "The wider cross-section needs a shorter length.","The common volume is 540 cm³.","Dividing by 45 gives 12 cm.");
ask("Material in a pipe","A straight pipe has outside radius 6 cm, inside radius 3 cm and length 20 cm. Calculate the volume of the material."+exact,tube,[6,20,50,100,54,0],540,
  "Subtract the squares of the radii before multiplying by π.","The material has cross-sectional area ~\\pi(36-9)=27\\pi~ cm².","The pipe contains ~540\\pi~ cm³ of material.");
ask("Restore a missing dimension","A trapezoidal prism has volume 900 cm³. The end has parallel sides 10 cm and 5 cm separated by 8 cm. Find the prism length in cm.",sweep,[10,8,15,3,50,28,0],15,
  "Use the perpendicular separation to calculate the trapezium area.","The cross-section has area ~ (10+5)\\times8/2=60 ~ cm².","The length is ~900/60=15~ cm.");
ask("A misleading subtraction","A pipe has outer radius R and inner radius r, with ~0<r<R~. A pupil suggests using a solid cylinder of radius ~R-r~ instead. Which expression is the correct area of the material?",tube,[6,10,50,35,58,0],"π(R² − r²)",
  "Draw two concentric circles and identify the removed area.","The large circle has area ~\\pi R^2~ and the removed one has area ~\\pi r^2~.","Subtract the areas. Squaring the difference of the radii gives a different result.",["π(R − r)²","π(R² − r²)","π(R + r)²"]);
ask("Constraint on a length","A solid square-ended prism has volume 864 cm³. Its length is four times the side of its square end. What is that side in cm?",sweep,[6,6,24,1,25,60,0],6,
  "Call the side x and write the length as 4x.","The volume is ~4x^3=864~, so ~x^3=216~.","The positive cube root is 6.");

section("Three applications",reader,11,[28,29,30],
  "For a drilled solid subtract the volume removed. For an immersed object the submerged part displaces an equal volume of water. For a filling problem divide the volume still required by the volume delivered per unit of time. Each model needs an assumption about what remains constant.",
  ["A rising level","A solid object displaces 150 cm³ in a straight-sided tank with base 25 cm by 12 cm. The volume of the rise is base area times rise, so the water rises ~150/300=0.5~ cm, provided it cannot spill."]);
ask("Drill a thick disc","A circular disc has radius 8 cm and thickness 5 mm. A central hole of radius 2 cm is drilled right through it. Find the remaining volume."+exact,tube,[8,.5,25,100,28,0],30,
  "Use 0.5 cm for the thickness.","The remaining face area is ~ (64-4)\\pi=60\\pi ~ cm².","Multiply by 0.5 to get ~30\\pi~ cm³.");
ask("Submerge a cube","Water stands 12 cm deep in a tank with a 20 cm by 16 cm internal base and vertical sides. A solid cube of side 8 cm is fully submerged without spilling water. What is the new water depth in cm?",cube,[20,16,8,0,22,0],13.6,
  "Distinguish the rise from the final reading.","The cube displaces 512 cm³. The rise is ~512/(20\\times16)=1.6~ cm.","Add the starting depth to get 13.6 cm.");
ask("Finish filling a tank","A rectangular tank measures 60 cm by 40 cm by 50 cm internally. It is one quarter full. Water enters at 6 L per minute, with no leaks. How many more minutes are needed to fill it?",tank,[60,40,50,25,0,25,0],15,
  "Calculate the unfilled volume in litres.","The full capacity is 120 L, so three quarters of it is 90 L.","At 6 L per minute the remaining time is 15 minutes.");

section("Exit check",reader,6,[31,32,33],"Apply the volume rule to an unfamiliar end, a cylinder and a problem in reverse.");
ask("Exit · A stepped bar","A right prism has a rectangular end 12 cm by 8 cm with a 6 cm by 4 cm corner removed. Its length is 10 cm. Find its volume in cm³.",sweep,[12,8,10,4,80,32,0],720,
  "Subtract the area removed from the bounding rectangle.","The end area is ~96-24=72~ cm².","The volume is ~72\\times10=720~ cm³.");
ask("Exit · A can","A right circular cylinder has diameter 12 cm and height 9 cm."+exact,tube,[6,9,0,50,32,0],324,
  "Use radius 6 cm.","The end area is ~36\\pi~ cm².","The volume is ~324\\pi~ cm³.");
ask("Exit · Recover a length","A triangular prism has volume 210 cm³. Its end has base 10 cm and perpendicular height 7 cm. Find its length in cm.",sweep,[10,7,6,2,50,42,0],6,
  "Recover length by dividing volume by area.","The end area is 35 cm².","The required length is ~210/35=6~ cm.");

export const prismVolume9Deck=assemble(lowerLessons[191],groups,cards,{model:sweep,seed:[8,6,5,3,25,32,0]},{
  hook:"A carpenter cuts two different ends. Could the two finished bars contain precisely the same volume of wood?",
  objective:"Derive the volume rule for a constant cross-section, apply it to cylinders and compound prisms, and work backwards from volume.",
  success:"I can select the correct perpendicular length, change units, subtract a bore and explain a rise in water level.",
  codes:"9Gg.04",
  homework:"Design three right prisms with volume 240 cm³. Use a rectangular, a triangular and a compound end. Give all dimensions, justify the volume and identify a pair with different lengths. Explain how you checked your drawings.",
  examples,notes:[
    ["Layer rule","Multiply the area of a constant end by the perpendicular distance between the ends."],
    ["Cylinder","The circular end has area ~\\pi r^2~. Its volume is ~\\pi r^2h~."],
    ["Hollow solid","Subtract the inner cross-sectional area before multiplying by length."],
    ["Units","1 cm³ = 1000 mm³ and 1000 cm³ = 1 litre."],
    ["Displacement","Submerged volume equals base area times rise in a straight-sided tank if no liquid is lost."]
  ]
});
