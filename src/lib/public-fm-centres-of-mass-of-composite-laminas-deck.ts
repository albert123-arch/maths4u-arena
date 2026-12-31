import {advancedLessons} from "./public-advanced-lessons";
import type {FMLaminasModel} from "./public-fm-centres-of-mass-of-composite-laminas-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMLaminasModel>();
const a="fmLaminasRoof",b="fmLaminasAngle",c="fmLaminasHole",d="fmLaminasSector",e="fmLaminasDensity";
const start=(...v:number[])=>[...v,0];

section("Start with a filled shape",undefined,10,[1,2,4],
  "A thin lamina of uniform surface density ~\\sigma~ and area A has mass ~\\sigma A~. Replace each part by that mass at its own centre. A rectangle has its centre at the intersection of its diagonals. A uniform triangle has its centre at the mean of the three vertex coordinates, one third of its altitude above the base. Use the same origin for every part.",
  ["A triangular cap on a rectangle","A triangle with vertices ~(0,0),(6,0),(3,6)~ m has area 18 m² and centre ~(3,2)~ m. A 6 m by 2 m rectangle fits below the base with centre ~(3,-1)~ m. Both parts have equal surface density. By symmetry ~\\bar x=3~. The signed area moment gives ~\\bar y=(18(2)+12(-1))/30=4/5~ m. The centre lies above the join because the cap contributes the larger first moment."]);
ask("Select the correct mass factor","A thin plate is made of several pieces of equal surface density. Which quantity can replace the mass of each piece in a weighted mean?",
  a,start(0,0,0),"Its area","Express mass as density times a geometric measure.",
  "A piece of surface density ~\\sigma~ has mass ~\\sigma A~. The common density cancels in the ratio of first moment to total mass.",
  "Each weight is therefore the area of its piece.",["Its perimeter","Its longest side","Its area"]);
ask("Average three vertices","A uniform triangular lamina has vertices ~(-3,2),(9,2),(3,11)~ m. Find its centre coordinates in metres, x first.",
  a,start(2,1,0),[3,5],"Use the vertex mean for a filled triangle.",
  "The horizontal mean is ~(-3+9+3)/3=3~.",
  "The vertical mean is ~(2+2+11)/3=5~. Hence ~G=(3,5)~ m.","ordered");
ask("Use a sloping side correctly","A triangular lamina has horizontal base of length 8 m on ~y=2~ and apex on ~y=11~ m. Find its centre height above ~y=0~ in metres.",
  a,start(5,0,1),5,"Add a third of the altitude to the base height.",
  "The altitude is ~11-2=9~ m. The centre is 3 m above the base.",
  "Its coordinate is ~2+3=5~ m. A lateral movement of the apex leaves this value unchanged.");
ask("Join a symmetric roof","A rectangle spans ~0\\le x\\le6,0\\le y\\le4~ in metres. A triangle with the top side as base has apex ~(3,10)~ m. Both are of the same surface density. Find the combined y coordinate in metres.",
  a,start(8,1,1),"26/7","Use the triangle height measured above the rectangle.",
  "The rectangle has area 24 and centre height 2. The triangle has area 18 and centre height ~4+6/3=6~.",
  "Thus ~\\bar y=(24(2)+18(6))/42=156/42=26/7~ m.");
ask("Find the missing vertex","A uniform triangle has vertices ~(0,0),(8,0),(p,6)~ m. Its centre is at ~x=5~ m. Find p in metres.",
  a,start(11,1,0),7,"Apply only the horizontal centroid equation.",
  "The condition is ~(0+8+p)/3=5~.",
  "Thus ~8+p=15~ and ~p=7~ m. Its y coordinate at the centre is 2 m.");

section("Split or subtract an L shape",undefined,10,[6,7,9,10],
  "A composite uniform lamina can be split into pieces with no overlap or treated as an outer shape with material removed. Each removed area and its two first moments enter with negative signs. Keep the actual centre coordinates of the removed piece. Never count an overlap twice.",
  ["Check the same corner two ways","An 8 m by 6 m rectangle has lower left corner O. Remove ~2\\le x\\le8,2\\le y\\le6~. The remaining area is ~48-24=24~ m². The removed centre is ~(5,4)~. Thus ~G=((48(4)-24(5))/24,(48(3)-24(4))/24)=(3,2)~ m. By splitting, use the foot of area 16 at ~(4,1)~ and the upright above it of area 8 at ~(1,4)~. The first moments are 72 and 48, giving the same result."]);
ask("Avoid double counting","An L-shaped lamina consists of a 9 m by 2 m horizontal strip and a 2 m by 7 m vertical strip sharing a 2 m square at the corner. Find the area of their union in m².",
  b,start(0,0,0),28,"Count the common square once.",
  "The two full strip areas add to ~18+14=32~ m². This counts the overlap twice.",
  "Subtract the extra ~2^2=4~ m², leaving 28 m².");
ask("Locate the missing corner","A rectangular cut occupies ~3\\le x\\le9~ and ~2\\le y\\le7~ in metres. Give the centre coordinates of the removed rectangle, x first.",
  b,start(3,1,0),[6,"9/2"],"The coordinates retain their geometric signs.",
  "Its x midpoint is ~(3+9)/2=6~ m. Its y midpoint is ~(2+7)/2=9/2~ m.",
  "Use ~(6,9/2)~ with a negative area contribution. Negating the coordinates as well would reverse the subtraction.","ordered");
ask("Choose a disjoint split","An L is the union of a horizontal strip from ~x=0~ to 9 m and ~y=0~ to 2 m, and a vertical strip from ~x=0~ to 2 m and ~y=0~ to 7 m. If the whole horizontal strip is included, what is the centre height of the extra upright piece in metres?",
  b,start(5,0,1),"9/2","Start the extra upright at the top of the foot.",
  "Its bottom and top coordinates are 2 and 7 m.",
  "The midpoint is ~(2+7)/2=9/2~ m. Using the entire upright would count the corner twice.");
ask("Compute both coordinates","A uniform L consists of a 9 m by 2 m foot at the origin and a 2 m by 5 m upright sitting on its left end. Both extend into the first quadrant. Find its centre coordinates in metres.",
  b,start(9,1,1),["13/4","9/4"],"Use areas 18 and 10 with the upper piece starting at height 2 m.",
  "The area moments are ~18(9/2)+10(1)=91~ and ~18(1)+10(9/2)=63~.",
  "Dividing by ~18+10=28~ gives ~G=(13/4,9/4)~ m.","ordered");
ask("Check a result outside the material","The calculated centre of a uniform L lies in the missing rectangular corner, inside the smallest convex region enclosing the L. Which conclusion is justified?",
  b,start(12,0,0),"The position can be valid","Think of mass acting on both sides of an empty point.",
  "The weighted mean of separated pieces can lie in empty space. A line joining their centres can cross the missing corner.",
  "This location can be valid. Check the signed moments before accepting it.",["The calculation must be wrong","The position can be valid","All such centres lie at the inside corner"]);

section("Subtract holes and their first moments",undefined,11,[11,12,14,15],
  "Let a uniform plate of area A and centre C lose a piece of area a and centre H. The remaining centre G satisfies ~(A-a)\\mathbf G=A\\mathbf C-a\\mathbf H~ using position vectors. Equivalently ~\\mathbf G-\\mathbf C=\\frac{a}{A-a}(\\mathbf C-\\mathbf H)~. This predicts the direction of the shift before calculation. Use the removed material’s density if the plate is not uniform.",
  ["A square aperture","A rectangular sheet spans 10 m right and 6 m up from O. A 2 m square centred at ~(8,4)~ m is removed. With common density the new area is ~60-4=56~ m². The centre is ~((300-32)/56,(180-16)/56)=(67/14,41/14)~ m. Both coordinates have fallen from ~(5,3)~. Removing a second equal square at ~(2,2)~ restores the original centre by half-turn symmetry."]);
ask("Predict the direction of movement","A uniform rectangular plate loses a small circular hole whose centre lies directly to the right of the original centre. How does the remaining centre move?",
  c,start(0,0,0),"Left with no change of height","Use the original centre as origin for first moments.",
  "Removing material at positive x contributes a negative first moment. Its height relative to the original centre is zero.",
  "The remaining centre shifts left along the same horizontal line.",["Left with no change of height","Right with no change of height","Vertically down"]);
ask("Cut an off-centre hole","A uniform 12 m by 8 m plate has lower left corner O. A 4 m by 2 m hole has centre ~(9,4)~ m. Find the x coordinate of the remainder’s centre in metres.",
  c,start(3,1,0),"63/11","Subtract the same area contribution in numerator and denominator.",
  "The area remaining is ~96-8=88~ m². Its x first moment is ~96(6)-8(9)=504~.",
  "Therefore ~\\bar x=504/88=63/11~ m, just below 6 m.");
ask("Restore symmetry","A uniform disk is centred at ~(2,3)~ m. A small hole is centred at ~(5,4)~ m. A second identical hole is cut at the opposite point through the disk centre. Give the second hole’s centre coordinates in metres.",
  c,start(5,0,1),[-1,2],"The original disk centre must bisect the line between holes.",
  "The first offset is ~(3,1)~ m. The second is ~(-3,-1)~ m.",
  "Add to ~(2,3)~ to obtain ~(-1,2)~ m. The two removed first moments about the disk centre cancel.","ordered");
ask("Infer the size of a cut","A uniform plate of area 60 m² has centre at ~x=5~ m. Removing a region centred at ~x=8~ m moves the centre to ~x=4~ m. Find the removed area in m².",
  c,start(8,1,1),15,"Reassemble the original area about the new centre.",
  "Let the cut have area a. We require ~4(60-a)=60(5)-8a~.",
  "Thus ~4a=60~, giving ~a=15~ m². The remaining area is positive.");
ask("Remove a circular disk","A uniform circular plate of radius 6 m is centred at the origin. A disk of radius 2 m centred at ~(3,0)~ m is cut out. Find the remaining signed x coordinate in metres.",
  c,start(13,0,0),"-3/8","Cancel the common factor of ~\\pi~ in both disk areas.",
  "The signed area weights are 36 and ~-4~ at x coordinates 0 and 3.",
  "Hence ~\\bar x=-12/(36-4)=-3/8~ m. The cut fits since ~3+2<6~.");

section("Use the centre of a filled sector",undefined,10,[16,17,19],
  "For a uniform sector of radius r and total angle ~2\\alpha~ radians, use the supplied centre distance ~2r\\sin\\alpha/(3\\alpha)~ along the bisector. The area is ~r^2\\alpha~. For a semicircular lamina the distance is ~4r/(3\\pi)~ from the diameter. A thin arc has its mass farther out. Translate local coordinates to the chosen origin before combining the parts.",
  ["A semicircle above a base","A rectangle extends from ~x=-3~ to 3 m and ~y=-1~ to 0 m. A semicircular lamina of radius 3 m sits above it on the common diameter. At uniform density the rectangle contributes area 6 at height ~-1/2~ and the semicircle area ~9\\pi/2~ at height ~4/\\pi~. The vertical first moment is ~-3+18=15~. Thus ~\\bar y=15/(6+9\\pi/2)=10/(4+3\\pi)~ m and ~\\bar x=0~ by symmetry."]);
ask("Select the correct centroid","A semicircular lamina is made by filling the region inside a semicircular wire of the same radius. Which centre is farther from the common diameter?",
  d,start(0,0,0),"The thin arc centre","Compare the distances for the same radius r.",
  "For the thin arc the distance is ~2r/\\pi~. For the filled semicircle it is ~4r/(3\\pi)~.",
  "The filled centre is two thirds as far from the diameter as the thin arc centre.",["The filled lamina centre","The thin arc centre","They coincide"]);
ask("Calculate sector area","A filled sector of radius 6 m has total angle ~120^\\circ~. Write its area as ~k\\pi~ m² and find k.",
  d,start(2,1,0),12,"The total angle is one third of a turn.",
  "The area is one third of the disk area ~36\\pi~ m².",
  "Hence the sector area is ~12\\pi~ m² and ~k=12~.");
ask("Resolve a quadrant centre","A quarter-disk lamina of radius 9 m occupies the first quadrant with centre of the parent disk at O. Use the supplied quadrant result ~\\bar x=\\bar y=4r/(3\\pi)~. Write the centre as ~(a/\\pi,b/\\pi)~ and give a and b.",
  d,start(5,0,1),[12,12],"Symmetry gives equal coordinates.",
  "Substituting ~r=9~ gives ~4(9)/(3\\pi)=12/\\pi~ m in each direction.",
  "Thus ~a=12,b=12~.","ordered");
ask("Translate the semicircle","A semicircular plate of radius 6 m rests above a horizontal diameter on ~y=4~ m. Given the centre distance ~4r/(3\\pi)~, write its absolute height as ~4+k/\\pi~ m. Find k.",
  d,start(8,1,1),8,"Add the diameter height to the local offset.",
  "Its centre is ~4(6)/(3\\pi)=8/\\pi~ m above the diameter.",
  "The height is ~4+8/\\pi~ m, so ~k=8~.");
ask("Find a circular first moment","A filled semicircle of radius 3 m lies above its diameter on the x axis. Its centre height is ~4/\\pi~ m. Find the area multiplied by the centre height in m³.",
  d,start(13,1,0),18,"Keep the area in exact form.",
  "The semicircle area is ~9\\pi/2~ m².",
  "The vertical first moment is ~(9\\pi/2)(4/\\pi)=18~ m³. The factors of ~\\pi~ cancel.");

section("Vary the material or solve backwards",undefined,12,[21,22,24,26],
  "When surface densities differ, use masses ~\\sigma_i A_i~. A shared factor can still cancel, but the density ratio must remain. For an unknown length or density, multiply by the total mass before solving. Check positivity, the boundary dimensions and any excluded values.",
  ["Locate an interface","A plate covers ~0\\le x\\le8~ and ~0\\le y\\le4~ m. The part from 0 to w has density 2 kg/m². The rest has density 1 kg/m². The total mass is ~8w+4(8-w)=32+4w~ kg. The x first moment is ~8w(w/2)+4(8-w)(8+w)/2=128+2w^2~ kg m. For ~\\bar x=10/3~, simplification gives ~3w^2-20w+32=0~, so ~(3w-8)(w-4)=0~. Both ~w=8/3~ and 4 m fit. In either case ~\\bar y=2~ m."]);
ask("Compute an actual mass","A rectangular lamina 3 m by 2 m has surface density 2.5 kg/m². What is its mass in kg?",
  e,start(0,0,0),15,"Use area before density.",
  "The area is ~3(2)=6~ m².",
  "Multiplying by the surface density gives ~6(2.5)=15~ kg.");
ask("Join two materials","Two 4 m by 2 m rectangles meet along a vertical edge. The left spans ~0\\le x\\le4~ at 3 kg/m². The right spans ~4\\le x\\le8~ at 1 kg/m². Find the x coordinate of the centre in metres.",
  e,start(3,1,0),3,"Equal areas give a mass ratio equal to the density ratio.",
  "Masses 24 and 8 kg act at x coordinates 2 and 6 m.",
  "Thus ~\\bar x=(24(2)+8(6))/32=3~ m.");
ask("Infer a density ratio","Two equal-area regions have centre coordinates ~x=1~ and ~x=7~ m. Their combined centre is at ~x=3~ m. Find the first surface density divided by the second.",
  e,start(5,0,1),2,"Balance the mass moments about the combined centre.",
  "The arms are 2 and 4 m. Thus ~2m_1=4m_2~.",
  "The mass ratio is 2. The equal areas make the density ratio 2 as well.");
ask("Replace rather than add","A 6 m by 4 m lamina with lower left corner O has density 1 kg/m². A 2 m square centred at ~(5,2)~ m is replaced by material of density 3 kg/m². Find the new x coordinate in metres.",
  e,start(8,1,1),"7/2","The original mass in the square must be accounted for exactly once.",
  "Treat the change as an extra ~4(3-1)=8~ kg acting at ~x=5~ m. The original mass was 24 kg at ~x=3~ m.",
  "Thus ~\\bar x=(24(3)+8(5))/32=7/2~ m.");
ask("Recover an unknown width","A uniform rectangle of width w spans from ~x=0~ to ~x=w~. Its centre is 2 m left of the line ~x=7~ m. Find w in metres.",
  e,start(9,1,0),10,"Translate the centre condition into a coordinate.",
  "The centre is at ~x=7-2=5~ m. It also has coordinate ~w/2~.",
  "Hence ~w=10~ m.");
ask("Choose the physical root","A lamina design gives ~w^2-9w+14=0~. The cut width w must be positive and strictly less than the 6 m plate width. Find the acceptable value in metres.",
  e,start(12,0,1),2,"Factor the polynomial before testing the dimensions.",
  "We have ~(w-2)(w-7)=0~, giving 2 or 7 m.",
  "Only 2 m lies in ~0<w<6~. A cut of width 7 m would extend beyond the plate.");
ask("Test a claimed coordinate","A composite plate consists of two positive masses centred at ~x=2~ and ~x=9~ m. Which centre coordinate could the combined plate have?",
  e,start(16,0,0),"6 m","A positive weighted mean lies strictly between distinct values.",
  "The centre must be to the right of 2 m and to the left of 9 m.",
  "Only 6 m qualifies. A mass ratio of ~3:4~ gives ~(3(2)+4(9))/7=6~ m.",["1 m","6 m","10 m"]);

section("Audit the signed areas",undefined,7,[28,29,30],
  "Draw the full outline. Assign each part a contribution with the correct sign and surface density. Keep two coordinate columns. Check the total mass, recalculate a first moment about G and confirm the predicted direction of movement.",
  ["An insert changes a balancing point","An 8 m by 4 m rectangle at O has density 2 kg/m². A 2 m square centred at ~(6,2)~ m is replaced by density 6 kg/m². The original mass is 64 kg at ~(4,2)~. The net added mass is ~4(6-2)=16~ kg at ~(6,2)~. Thus ~G=((64(4)+16(6))/80,2)=(22/5,2)~ m. The check is ~64(4-22/5)+16(6-22/5)=0~. The centre shifts towards the heavier insert."]);
ask("Exit · Place a triangle","A uniform triangular lamina has vertices ~(2,1),(8,1),(2,10)~ m. Give its centre coordinates in metres, x first.",
  a,start(4,0,0),[4,4],"Use the coordinate mean of the vertices.",
  "The x coordinate is ~(2+8+2)/3=4~ m.",
  "The y coordinate is ~(1+1+10)/3=4~ m.","ordered");
ask("Exit · Account for a cut","A uniform plate of area 50 m² has centre at ~x=4~ m. An area of 10 m² centred at ~x=6~ m is removed. Find the x coordinate of the remainder in metres.",
  c,start(8,1,1),"7/2","Remove both area and first moment.",
  "The remaining first moment is ~50(4)-10(6)=140~ and remaining area is ~50-10=40~ m².",
  "The new coordinate is ~140/40=7/2~ m, left of the original centre.");
ask("Exit · Infer the heavier side","Equal-area parts have centres at ~x=0~ and ~x=8~ m. Their combined centre is at ~x=6~ m. Find the right density divided by the left density.",
  e,start(13,1,0),3,"Compare the distances from the combined centre.",
  "The left arm is 6 m and the right arm is 2 m. Thus ~6m_L=2m_R~.",
  "The equal areas give ~\\sigma_R/\\sigma_L=m_R/m_L=3~.");

export const fmLaminasDeck=assemble(advancedLessons.find(l=>l.id==="fmLaminas")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two different positions of a material boundary give a plate exactly the same balance point?",
  objective:"Combine signed areas and surface densities to locate a lamina’s centre and solve inverse problems.",
  success:"I can verify a cut-out calculation by a second decomposition and check every proposed dimension.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A 12 m by 6 m rectangle with lower left corner O has uniform density 2 kg/m². Remove a 4 m by 2 m rectangle centred at (9, 4) m. Find the remaining mass and centre. Fit the hole with material of density 5 kg/m² and find the new centre. Check the signed first moments about the new centre using the remainder and the insert as separate pieces.",
  examples,notes:[
    ["Triangle","Its centre is the coordinate mean of its vertices."],
    ["Lamina","Use surface density times area for mass."],
    ["Removal","Subtract both mass and first moments using actual coordinates."],
    ["Filled sector","Its centroid distance is two thirds of the corresponding arc distance."],
    ["Inverse design","Check for multiple roots and test each against the geometry."]
  ]
});
