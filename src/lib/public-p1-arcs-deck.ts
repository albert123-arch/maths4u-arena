import {advancedLessons} from "./public-advanced-lessons";
import type {P1ArcsModel} from "./public-p1-arcs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1ArcsModel>();
const tape="p1UnrollArc",turn="p1PiArc",match="p1SameLength",walk="p1SectorWalk",choose="p1OtherArc",wheel="p1RollWheel";
const start=(...v:number[])=>[...v,0];


section("Turn an angle into a length",undefined,8,[1,2,3],
  "A central angle of ~\\theta~ radians uses ~\\theta/(2\\pi)~ of a complete turn. Multiply that fraction by the circumference ~2\\pi r~ to obtain ~s=r\\theta~. This is the distance along the curved edge. The straight shortcut between its endpoints is a chord.",
  ["A strip on a circular frame","An arc on a circle of radius 14 cm subtends 1.25 radians. It uses ~1.25/(2\\pi)~ of the circumference. The length is ~14(1.25)=17.5~ cm. Unwrapping the strip leaves its length unchanged."]);
ask("A curved trim","A trim follows an arc of radius 9 cm through 1.5 radians. Give the length of trim in cm.",
  tape,start(6,9,0),"27/2","The angle is already measured in radians.",
  "The length is the product of the radius and angle, so ~s=9(1.5)~.",
  "This gives ~13.5~ cm. The trim covers one and a half radius lengths.");
ask("A diameter on the drawing","A circular window has diameter 18 cm. A coloured arc subtends 0.75 radians. Find its length in cm.",
  tape,start(3,9,0),"27/4","Halve the diameter before multiplying by the angle.",
  "The radius is ~18/2=9~ cm. Using ~\\theta=3/4~ gives ~s=9(3/4)~.",
  "The arc is ~27/4=6.75~ cm long. Using 18 as the radius would double the answer.");
ask("Unwrap only half","An arc on a circle of radius 8 cm subtends ~5/4~ radians. Half of a tape covering this arc is pulled straight. How many cm of tape remain curved?",
  tape,start(5,8,2),5,"Work out the length of the whole tape first.",
  "The arc length is ~8(5/4)=10~ cm. Pulling the tape straight preserves its total length.",
  "Exactly half of 10 cm remains on the rim, so 5 cm is still curved.");
ask("What doubles?","Two arcs subtend 2 radians on circles of radii 6 cm and 12 cm. Select all true statements.",
  tape,start(8,12,0),"The longer arc is 24 cm.|The longer arc is twice the shorter one.|The arcs use the same fraction of a full turn.",
  "At a fixed angle, compare both the lengths and their fractions of the corresponding circumferences.",
  "The arc lengths are ~6(2)=12~ cm and ~12(2)=24~ cm. Doubling the radius doubles the length.",
  "The fraction is ~2/(2\\pi)=1/\\pi~ in both cases. It is the radius that changes, so the angle stays fixed.",
  ["The longer arc is 24 cm.","The larger circle needs a 4 radian angle.","The longer arc is twice the shorter one.","The arcs use the same fraction of a full turn."]);

section("Keep π exact",undefined,9,[5,7,9],
  "If an angle is given in degrees, either convert it to radians before using ~s=r\\theta~ or use the same fraction of the full circumference. For exact answers, leave π as a factor and simplify the numerical coefficient.",
  ["Two checks on a design","An arc of radius 15 cm has central angle ~84^\\circ~. The angle is ~7\\pi/15~ radians, so the length is ~15(7\\pi/15)=7\\pi~ cm. The circumference method agrees since ~(84/360)(30\\pi)=7\\pi~ cm."]);
ask("An exact cut","An arc of radius 12 cm has central angle ~105^\\circ~. Its length is ~a\\pi~ cm. Find a.",
  turn,start(7,12,0),7,"Convert the fraction ~105/180~ of a half turn.",
  "The angle is ~105\\pi/180=7\\pi/12~ radians.",
  "Multiply by the radius to get ~12(7\\pi/12)=7\\pi~ cm. The coefficient is 7.");
ask("A turn beyond a semicircle","A turn of ~225^\\circ~ sweeps out an arc on a circle of radius 8 cm. Find its exact length.",
  turn,start(15,8,0),"~10\\pi~ cm","Use the whole 225° turn, including the part beyond a half turn.",
  "The fraction of the circle is ~225/360=5/8~. The circumference is ~16\\pi~ cm.",
  "The arc is ~(5/8)(16\\pi)=10\\pi~ cm. It is longer than the semicircle of length ~8\\pi~ cm.",
  ["~5\\pi~ cm","~6\\pi~ cm","~10\\pi~ cm","~16\\pi~ cm"]);
ask("A fraction of π radians","An angle of ~7\\pi/12~ radians is marked on a circle of radius 9 cm. Give the coefficient of π in the arc length in cm.",
  turn,start(7,9,1),"21/4","Keep the fraction exact when multiplying by 9.",
  "Calculate ~s=9(7\\pi/12)=63\\pi/12~.",
  "Divide numerator and denominator by 3 to get ~21\\pi/4~ cm. The requested coefficient is ~21/4~.");
ask("Read the fraction of a turn","A circular dial has radius 10 cm. A pointer sweeps out an arc subtending ~135^\\circ~. What fraction of a full turn has the pointer made?",
  turn,start(9,10,0),"3/8","Use the ratio of the central angle to 360°.",
  "The fraction is ~135/360=3/8~.",
  "The arc length is ~15\\pi/2~ cm and the full circumference is ~20\\pi~ cm. Dividing gives the same fraction.");
ask("Use a known circumference","A circular dial has circumference ~28\\pi~ cm. A marked part subtends ~60^\\circ~. Its length is ~a\\pi~ cm. Find a.",
  turn,start(4,14,0),"14/3","A 60° angle takes one sixth of the circumference.",
  "Divide ~28\\pi~ by 6 to give ~14\\pi/3~ cm.",
  "Equivalently the radius is 14 cm and the angle is ~\\pi/3~ radians. Both methods give ~a=14/3~.");

section("Recover a radius or angle",undefined,10,[10,12,14],
  "Rearrange the arc equation only after identifying the length along the rim. The unknown angle is ~s/r~ radians and an unknown radius is ~s/\\theta~ when ~\\theta>0~. At a fixed arc length, radius and angle are inversely proportional.",
  ["One strip, two hoops","A strip 18 cm long subtends 1.5 radians on the first hoop, so ~r=18/1.5=12~ cm. On a second hoop of radius 8 cm the same strip subtends ~18/8=9/4~ radians. The radius decreased by a factor of ~2/3~ and the angle increased by a factor of ~3/2~."]);
ask("From length to angle","A 15 cm wire follows a circle of radius 12 cm. What angle does it subtend at the centre, in radians?",
  match,start(12,8,15),"5/4","Divide the length on the rim by the radius.",
  "The equation ~15=12\\theta~ gives ~\\theta=15/12~.",
  "Reduce to ~5/4~ radians. This is a little more than a single radius length.");
ask("Find the missing radius","A curved strip 21 cm long covers an angle of 1.75 radians. Find the radius in cm.",
  match,start(12,6,21),12,"Rearrange ~s=r\\theta~ and use ~1.75=7/4~.",
  "Solve ~21=r(7/4)~ by multiplying by ~4/7~.",
  "The radius is ~21(4/7)=12~ cm. Multiplying 12 by 1.75 gives 21 cm again.");
ask("Same strip, two angles","A 16 cm string is laid along circles of radii 4 cm and 10 cm in turn. Give the two angles in radians in that order.",
  match,start(4,10,16),[4,"8/5"],"Use the same numerator in the two arc-to-radius ratios.",
  "On the first circle the angle is ~16/4=4~ radians. On the second it is ~16/10=8/5~ radians.",
  "The smaller radius produces the larger angle. The first arc extends beyond a semicircle because ~4>\\pi~.","ordered");
ask("Double the angle","A 12 cm arc on a circle of radius 14 cm is reshaped to subtend twice its original angle, with no change in length. Find the new radius in cm.",
  match,start(7,14,12),7,"At a fixed arc length, doubling the angle has the opposite effect on the radius.",
  "The original angle is ~12/14=6/7~ radians. The new angle is ~12/7~ radians.",
  "Divide 12 by ~12/7~ to get a radius of 7 cm, exactly half of 14 cm.");
ask("Change both measurements","An arc 0.2 m long subtends 2.5 radians. Find its radius in cm.",
  match,start(8,10,20),8,"Convert the length to centimetres before dividing by the angle.",
  "The arc is ~0.2(100)=20~ cm. The radius is ~20/2.5~ cm.",
  "This is 8 cm. A check gives ~8(2.5)=20~ cm.");

section("Trace a sector perimeter",undefined,10,[15,17,19],
  "A sector with angle strictly between 0 and ~2\\pi~ has one curved edge and two radii. Its perimeter is ~P=r\\theta+2r=r(\\theta+2)~. Trace the boundary once. A chord between the endpoints would make a different region.",
  ["An open edge and a closed boundary","A sector has radius 16 cm and angle 0.75 radians. The arc is ~16(0.75)=12~ cm. Returning through the centre adds ~16+16=32~ cm. The perimeter is 44 cm, even though the curved part alone is shorter than one radius."]);
ask("Walk every edge","A sector has radius 10 cm and angle ~3/2~ radians. Find its perimeter in cm.",
  walk,start(6,10,2),35,"Add the radii after computing the arc length.",
  "The arc is ~10(3/2)=15~ cm. The straight sides add ~2(10)=20~ cm.",
  "Hence the perimeter is ~15+20=35~ cm.");
ask("Pause at the centre","Start at one endpoint of a sector, walk along the entire arc and then along a radius to the centre. On the diagram the radius is 8 cm and the central angle is 1.25 radians. How many cm of the boundary have you traced?",
  walk,start(5,8,1),18,"Only one straight side has been walked.",
  "The arc measures ~8(1.25)=10~ cm. The radius back to the centre adds 8 cm.",
  "The distance so far is ~10+8=18~ cm. Another 8 cm would complete the perimeter.");
ask("Deduce a radius from a perimeter","A sector has perimeter 54 cm and central angle 2.5 radians. Find its radius in cm.",
  walk,start(10,12,2),12,"Both straight edges have length r. Factor r out of the perimeter.",
  "Use ~54=2.5r+2r=4.5r~.",
  "The radius is ~54/4.5=12~ cm. The arc is 30 cm and the remaining 24 cm comes from two radii.");
ask("Separate the arc first","A sector has radius 12 cm and perimeter 45 cm. Find its central angle in radians.",
  walk,start(7,12,2),"7/4","Subtract the two radii from the perimeter before finding the angle.",
  "The length of the arc is ~45-24=21~ cm.",
  "Divide by 12 to get ~\\theta=21/12=7/4~ radians.");
ask("A ratio on the boundary","The curved edge forms exactly one third of a sector perimeter. Find the central angle in radians.",
  walk,start(4,9,2),1,"Write the fraction as ~r\\theta/(r\\theta+2r)~ and cancel the positive radius.",
  "Solve ~\\theta/(\\theta+2)=1/3~. Cross multiplication gives ~3\\theta=\\theta+2~.",
  "Thus ~2\\theta=2~ and ~\\theta=1~. Each straight edge and the arc now have the same length.");

section("Choose between two arcs",undefined,8,[20,21,23],
  "Two points that are not endpoints of a diameter determine a minor arc and a major arc. Their central angles add to ~2\\pi~ radians and their lengths add to ~2\\pi r~. For a major sector add the two radii to the longer arc.",
  ["Check the complement","A circle of radius 12 cm has a minor arc of angle ~\\pi/3~. The major angle is ~2\\pi-\\pi/3=5\\pi/3~. The lengths are ~4\\pi~ and ~20\\pi~ cm. Their sum ~24\\pi~ cm equals the circumference."]);
ask("Take the longer route","A minor arc subtends ~75^\\circ~ on a circle of radius 12 cm. The major arc has length ~a\\pi~ cm. Find a.",
  choose,start(5,12,1),19,"Find the reflex angle or subtract the minor arc from a complete circumference.",
  "The minor angle is ~5\\pi/12~, so the minor length is ~5\\pi~ cm. The circumference is ~24\\pi~ cm.",
  "The major arc is ~24\\pi-5\\pi=19\\pi~ cm. The coefficient is 19.");
ask("Include the two straight sides","A circle of radius 9 cm is divided into sectors by two radii making a smaller angle ~2\\pi/3~. Choose the perimeter of the major sector.",
  choose,start(8,9,1),"~18+12\\pi~ cm","The major sector uses the complementary arc and the same two radii.",
  "Its angle is ~2\\pi-2\\pi/3=4\\pi/3~. Multiplying by 9 gives an arc of length ~12\\pi~ cm.",
  "The two radii contribute 18 cm, giving ~18+12\\pi~ cm in total.",
  ["~12\\pi~ cm","~18+6\\pi~ cm","~18+12\\pi~ cm","~9+12\\pi~ cm"]);
ask("Compare complementary sectors","Two sectors of radius 8 cm have central angles ~\\pi/2~ and ~3\\pi/2~. Their perimeters differ by ~a\\pi~ cm. Find positive a.",
  choose,start(6,8,1),8,"The two straight sides contribute the same amount to each perimeter.",
  "The major and minor arcs have lengths ~8(3\\pi/2)=12\\pi~ cm and ~8(\\pi/2)=4\\pi~ cm.",
  "The two 16 cm contributions cancel when subtracting. The difference is ~8\\pi~ cm, so ~a=8~.");
ask("Recover the shorter angle","The longer of two arcs is five times the length of the shorter. Find the central angle of the shorter arc in degrees.",
  choose,start(4,10,0),60,"At a common radius, the angles have the same ratio as the arc lengths.",
  "If the short arc accounts for one part, the longer arc accounts for five parts. Together they fill six parts.",
  "The smaller angle is ~360^\\circ/6=60^\\circ~. The remaining 300° gives the required fivefold length.");

section("Roll without slipping",undefined,8,[24,25,27],
  "For a wheel rolling in a straight line without slipping, the distance moved by its centre equals the length of rim that has passed through contact. Use the total angle turned in radians, including complete revolutions. A painted point on the rim follows a different path from the centre.",
  ["Measure a partial revolution","A wheel of radius 15 cm rolls through three quarters of a turn. Its rotation has size ~3\\pi/2~ radians, so the centre travels ~45\\pi/2~ cm. This is also three quarters of the circumference ~30\\pi~ cm."]);
ask("Track the centre","A wheel of radius 8 cm rolls without slipping through 2.5 radians. How far does its centre move in cm?",
  wheel,start(5,8,1),20,"Use the total angle in radians and the radius.",
  "With no slipping, the length of rim that has rolled along the ground is ~8(2.5)=20~ cm.",
  "The centre moves parallel to the ground by that same distance, 20 cm.");
ask("A turn and a half","A wheel of diameter 12 cm rolls without slipping for one and a half revolutions. The distance is ~a\\pi~ cm. Find a.",
  wheel,start(18,6,0),18,"Use the diameter to get the circumference, or halve it to use the radius formula.",
  "The circumference is ~12\\pi~ cm. One and a half revolutions cover ~1.5(12\\pi)=18\\pi~ cm.",
  "Equivalently the radius is 6 cm and the angle is ~3\\pi~ radians. The multiplier a is 18.");
ask("Find the angle turned","A wheel of radius 12 cm rolls 0.9 m along a track without slipping. Find the size of its rotation in radians.",
  wheel,start(15,12,1),"15/2","Use the same unit for the ground distance and the radius.",
  "The distance is 90 cm. With no slip, the angle has size ~90/12=15/2~ radians.",
  "This exceeds ~2\\pi~, so the wheel has passed one full revolution. The total angle still includes that turn.");
ask("The mark returns","A painted mark starts at the contact point on a wheel of radius 7 cm. The wheel rolls without slipping. The mark next touches the ground after a distance of ~a\\pi~ cm. Find a.",
  wheel,start(12,7,0),14,"The same mark returns to the ground once per revolution.",
  "The first return takes a rotation of ~2\\pi~ radians.",
  "The centre therefore moves ~7(2\\pi)=14\\pi~ cm. The coefficient is 14.");

section("Exit check",undefined,7,[28,29,30],
  "Trace the requested path before choosing a formula. Check that the radius is half the diameter, that lengths use compatible units and that the rotation includes any complete turns.",
  ["A unit and boundary check","A sector of radius 0.1 m has angle 2 radians. In centimetres the radius is 10, the arc is ~10(2)=20~ and the perimeter is ~20+2(10)=40~. An answer of 20 cm accounts for only the curved edge."]);
ask("The angle is in degrees","A circular panel has diameter 24 cm. An edge subtends ~150^\\circ~ at the centre. Find the coefficient of π in this arc length in cm.",
  turn,start(10,12,0),10,"Use radius 12 cm and convert 150° to radians.",
  "The angle is ~150\\pi/180=5\\pi/6~. The arc length is ~12(5\\pi/6)~ cm.",
  "This simplifies to ~10\\pi~ cm. Thus the requested coefficient is 10.");
ask("Rebuild the sector","The perimeter of a sector is 60 cm and the arc alone measures 36 cm. Enter the radius in cm and then the angle in radians.",
  walk,start(12,12,2),[12,3],"Subtract the curved part and divide the remainder equally between the two radii.",
  "The two radii total ~60-36=24~ cm, so the radius is 12 cm.",
  "The angle is ~36/12=3~ radians. Checking the complete perimeter gives ~12(3+2)=60~ cm.","ordered");
ask("Use the whole distance","A wheel of radius 9 cm rolls without slipping for ~24\\pi~ cm. Find the number of revolutions, including the fractional part.",
  wheel,start(16,9,0),"4/3","Divide the distance by the distance covered in one revolution.",
  "One revolution covers ~2\\pi(9)=18\\pi~ cm. Thus the number of turns is ~24\\pi/(18\\pi)~.",
  "Cancel π to obtain ~4/3~ revolutions. This includes one complete turn and one third of the next.");

export const p1ArcsDeck=assemble(advancedLessons.find(l=>l.id==="p1Arcs")!,groups,cards,{model:tape,seed:start(6,9,0)},{
  hook:"Pull a tape from a circular rim and lay it straight. Can that same measurement predict how far a wheel travels?",
  objective:"Derive the arc formula, compare complementary arcs and use sector perimeters and rolling distances to find missing lengths and angles.",
  success:"I can identify the correct curved path, convert units and explain when to include two radii or several complete turns.",
  codes:"9709 P1 · 1.4 Circular measure · Arc length and perimeter",
  homework:"Find the major arc length when a 10 cm radius circle has a minor angle of 108°. Find the radius of a sector with angle 1.5 radians and perimeter 49 cm. A wheel of diameter 40 cm rolls 3 m without slipping. Find the total angle turned in radians.",
  examples,notes:[
    ["Arc","Multiply the radius by the central angle in radians. The product has the length unit of the radius."],
    ["Degrees","Use the fraction of a full circumference or convert to radians first."],
    ["Sector","Include the arc and two straight radii for a sector of angle between zero and a full turn."],
    ["Complement","The two arc lengths for the same pair of endpoints sum to the circumference."],
    ["Rolling","For pure rolling, divide distance by radius for radians and by circumference for revolutions."]
  ]
});
