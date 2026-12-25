import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-units-volume";

const standard="lower-0862-s9-standard-form",scale="s9Measures",parts="s9Portions",tank="s9VolumeFill",flow="s9Dispense";
const form=" Enter the coefficient and exponent in standard form, in that order.";
section("A balance or a measuring cylinder?",reader,10,[1,2,3,5,6,8],
  "Mass and capacity measure different things. Weigh an object in grams. Describe how much a container holds in litres. Milli means one thousandth, micro one millionth and nano one billionth. Moving to the next smaller unit multiplies the number by 1000.",
  ["A packet and a scoop","A 0.04 g packet contains 40 mg of powder. A 0.04 L scoop holds 40 mL. Equal numbers do not tell us how many packets fit in the scoop. We would need information about the volume occupied by the powder."]);
ask("An empty vial","A technician wants to label the amount of liquid an empty vial can hold. Which label describes its capacity?",scale,[2,0,3,4,0,0],"2 mL",
  "Imagine filling the vial to the mark.","A balance could measure the mass of the vial in mg or g.","The space available for liquid can be measured in millilitres.",["2 mg","2 mL","2 g"]);
ask("A claim about a powder","A scoop holds 4 mL. Leo says a level scoop of any powder must weigh 4 g. What information is missing?",scale,[4,0,3,4,1,0],"Mass per millilitre of the powder",
  "Think about filling the same scoop with different materials.","A volume alone cannot determine mass. The amount of material packed into a millilitre matters.","Knowing the mass of one millilitre under the same conditions would let us multiply by 4.",["Mass per millilitre of the powder","Colour of the powder","Length of the handle"]);
ask("Weigh a batch","A balance reads 90 mg for 30 identical beads, with the tray removed. Find the mass of one bead in mg.",parts,[3,30,2,0],3,
  "The displayed total is already in mg.","Share 90 mg equally among the 30 beads.","Each weighs ~90/30=3~ mg.");
ask("One bead in grams","A bead has mass 3 mg. Express its mass in grams.",scale,[3,0,3,4,0,0],.003,
  "A gram is larger than a milligram.","There are 1000 mg in 1 g.","Divide by 1000 to obtain 0.003 g.");
ask("The first gram","Each grain in a model has mass 3 mg. Find the smallest whole number of grains with total mass at least 1 g.",parts,[3,333,2,0],334,
  "Test the two whole counts on either side of the quotient.","One gram is 1000 mg. With 333 grains there are only 999 mg.","One more gives 1002 mg. The first possible count is 334.");
ask("A smaller drop","A pipette is marked in μL. How many microlitres make 1 mL?",scale,[1,0,3,2,1,0],1000,
  "Compare milli and micro on the same scale.","One millilitre is a thousandth of a litre. One microlitre is a millionth.","There are ~10^{-3}/10^{-6}=10^3=1000~ microlitres in a millilitre.");
ask("Three drops","A nozzle releases 75 μL per drop. Find the total volume of three drops in μL.",parts,[75,3,3,0],225,
  "The amount per drop stays fixed.","Three equal portions give ~3\\times75~ μL.","The total volume is 225 μL.");
ask("Fill the chamber","A chamber holds 1.8 mL. How many drops of 75 μL fit exactly?",parts,[75,24,3,0],24,
  "Convert the chamber capacity to microlitres.","The chamber holds 1800 μL.","Dividing by the size of one drop gives ~1800/75=24~.");

section("Use the small prefixes",reader,8,[9,11,13,15],
  "Choose a common unit before comparing. First predict the direction of the change. If the new unit is smaller, the same amount will need a larger number.",
  ["A printer nozzle","A 0.006 mL ink drop measures 6 μL. A second drop of 5500 nL measures 5.5 μL, so the first drop is larger by 0.5 μL."]);
ask("Trace pigment","Convert 0.48 g to mg.",scale,[4.8,-1,4,3,0,0],480,
  "The new unit is smaller.","Multiply the number of grams by 1000.","The mass is 480 mg.");
ask("A sensor reading","A sensor reports 17 500 μg. Give the reading in mg.",scale,[1.75,4,2,3,0,0],17.5,
  "Count groups of 1000 μg.","Each group is 1 mg.","The reading is ~17500/1000=17.5~ mg.");
ask("Dust on a filter","Express 0.0026 mg in nanograms.",scale,[2.6,-3,3,1,0,0],2600,
  "Travel two steps from milli to nano.","The dust has mass 2.6 μg.","Multiplying by 1000 once more gives 2600 ng.");
ask("A measuring jug","Write 85 mL in litres.",scale,[8.5,1,3,4,1,0],.085,
  "A litre holds 1000 mL.","Divide the reading by 1000.","This gives 0.085 L.");
ask("A tiny reservoir","Write 0.0035 L in microlitres.",scale,[3.5,-3,4,2,1,0],3500,
  "Use millilitres as a middle step.","The reservoir holds 3.5 mL.","Multiply again by 1000 to get 3500 μL.");
ask("A coating machine","Convert 620 000 nL to mL.",scale,[6.2,5,1,3,1,0],.62,
  "Compare nano with milli.","Divide by 1000 for microlitres, giving 620 μL.","Divide again to get 0.62 mL.");
ask("Which tube has more?","Tube A holds 0.73 mL. Tube B holds 680 μL. By how many microlitres does the larger volume exceed the smaller?",scale,[7.3,-1,3,2,1,0],50,
  "Only subtract after changing to one unit.","Tube A holds 730 μL. Tube B holds 680 μL.","Tube A holds ~730-680=50~ μL more.");

section("Read the capital letters",standard,10,[16,18,20,22,23],
  "For larger units, kilo, mega, giga and tera stand for powers of ten with exponents 3, 6, 9 and 12. The symbols are k, M, G and T. In standard form the first factor is at least 1 but less than 10.",
  ["Nine places apart","1 ML means one megalitre, or a million litres. Each litre contains a thousand millilitres. So 1 ML is a billion mL. A single change of case can matter enormously."]);
ask("Two ways to label a crate","Express 28 400 g in kg.",scale,[2.84,4,4,5,0,0],28.4,
  "Group grams in thousands.","There are 28 full kilograms and 400 g.","The last 400 g make 0.4 kg, giving 28.4 kg.");
ask("A heavy block","A concrete block has mass 1.75 Mg. What is its mass in kg?",scale,[1.75,0,6,5,0,0],1750,
  "Here M means mega.","One megagram is a million grams or 1000 kg.","Multiply 1.75 by 1000 to get 1750 kg.");
ask("Bulk shipment","A bulk shipment has mass 3.6 Gg. Give its mass in grams."+form,scale,[3.6,0,7,4,0,0],[3.6,9],
  "Check which power G represents.","Each gigagram is ~10^9~ grams.","The shipment has mass ~3.6\\times10^9~ g.","ordered");
ask("Harvest totals","One tonne is 1000 kg. How many tonnes are in 0.048 Gg?",scale,[4.8,-2,7,6,0,0],48,
  "Find the number of grams in a tonne.","A tonne is a million grams, so 1 Gg is 1000 tonnes.","The total is ~0.048\\times1000=48~ tonnes.");
ask("A cargo estimate","A port handles 0.012 Tg of material. Convert this mass to kilograms."+form,scale,[1.2,-2,8,5,0,0],[1.2,7],
  "The symbol T gives grams in trillions. A kilogram is a thousand grams.","One teragram is ~10^9~ kg.","The mass is ~0.012\\times10^9=1.2\\times10^7~ kg.","ordered");
ask("The town supply","A storage tower holds 2.35 ML. Write its capacity in litres.",scale,[2.35,0,6,4,1,0],2350000,
  "ML means megalitres.","A megalitre holds 1 000 000 litres.","The tower holds 2 350 000 L.");
ask("Reservoir readings","Convert 76 000 kL to ML.",scale,[7.6,4,5,6,1,0],76,
  "A megalitre is bigger than a kilolitre.","There are 1000 kL in 1 ML.","The capacity is ~76000/1000=76~ ML.");
ask("A regional total","A report gives a total of 0.0048 TL. Express this volume in GL.",scale,[4.8,-3,8,7,1,0],4.8,
  "Tera is one step above giga.","A teralitre equals 1000 GL.","The total is 4.8 GL.");

section("How many portions?",reader,8,[24,26,27],
  "Divide a total by the amount per portion. Make the units match first. Decide whether a partly filled portion counts. Test a proposed rule at a boundary such as exactly one complete container.",
  ["A box of sachets","A packer divides 7 g into sachets of 300 mg. Dividing 7000 by 300 gives 23 complete sachets with 100 mg left. A 24th sachet cannot be filled."]);
ask("An exact spoonful","A measuring spoon holds 5 mL when level. How many level spoonfuls make 1.25 L?",parts,[5,250,4,0],250,
  "Change the total to millilitres.","The total is 1250 mL.","Divide by 5 mL per spoonful to get 250.");
ask("Small units in a large unit","How many milligrams make one megagram? Give the answer as an ordinary number.",scale,[1,0,6,3,0,0],1000000000,
  "Go from Mg to g, then from g to mg.","One Mg is a million grams and each gram contains 1000 mg.","The product is 1 000 000 000 mg.");
ask("A trillion drops","Each drop is 1 μL. A model uses exactly one trillion drops, where a trillion means ~10^{12}~. Find their total volume in litres.",scale,[1,6,4,6,1,0],1000000,
  "Think about how many drops make one litre.","Each litre needs a million drops.","The number of litres is ~10^{12}/10^6=10^6=1000000~.");
ask("Test a shortcut","A report converts 2.4 ML to mL by multiplying by a million. By what factor must that result be multiplied to correct it?",scale,[2.4,0,6,3,1,0],1000,
  "Identify the unit reached after the first multiplication.","Multiplying by a million has produced the number of litres.","Every litre contains 1000 mL. Multiply the result by 1000.");

section("An inside view",reader,9,[28,29,31,32],
  "Capacity is the volume available inside a container. Multiply the inside base area by the perpendicular depth. A cubic centimetre holds 1 mL. A cubic metre holds 1000 L. For a rectangular tank with vertical sides, half the height means half the capacity.",
  ["A fish tank","A rectangular tank has an inside base 40 cm by 20 cm. Water 15 cm deep occupies ~40\\times20\\times15=12000~ cm³, which is 12 L. A plant or stone would displace some water."]);
ask("A shallow tray","A rectangular tray measures 30 cm by 16 cm by 5 cm inside. Find the internal volume in cm³.",tank,[30,16,5,100,0,35,0],2400,
  "Multiply the area of the base by the height.","The base has area 480 cm².","The volume is ~480\\times5=2400~ cm³.");
ask("Right to the brim","A storage box holds 2400 cm³. Give its capacity in litres.",tank,[30,16,5,100,0,50,0],2.4,
  "Begin by writing the volume in mL.","The box holds 2400 mL.","Since 1000 mL make a litre, it holds 2.4 L.");
ask("Stop at the mark","A rectangular box holds 2.4 L when full. Its vertical sides have a mark at three quarters of their height. Find the volume in mL at this mark.",tank,[30,16,5,75,0,15,0],1800,
  "Use the constant base area.","Three quarters of the height gives three quarters of the volume.","This is ~2400\\times3/4=1800~ mL.");
ask("Scale up the design","A different tank measures 30 m by 16 m by 5 m inside. How many times the capacity of a 30 cm by 16 cm by 5 cm tank does it have?",tank,[30,16,5,100,1,35,0],1000000,
  "Compare corresponding lengths in the same unit.","Every length has increased by a factor of 100.","Volume changes by ~100^3=1000000~.");
ask("Turn the tank","Which action on a rigid open tank changes its capacity?",tank,[18,16,12,50,0,5,0],"Fit a thicker base inside",
  "Separate the space available from the amount already inside.","Rotating the view or changing the fill level leaves the inside dimensions unchanged.","A thicker internal base reduces the usable height.",["Turn the view","Fit a thicker base inside","Pour out half the liquid"]);

section("Delivery, mass and time",reader,9,[33,35,36,38,39],
  "Flow is a volume per unit of time. Multiply by time to find delivered volume. To convert volume to mass you need a mass per unit volume. For comparison with reservoirs, estimate an order of magnitude before calculating.",
  ["A filling line","A tap delivers 120 mL each second. In 10 seconds it supplies 1200 mL. That fills two 500 mL bottles and leaves 200 mL for a third. Switching bottles takes no time in this model."]);
ask("A steady nozzle","A nozzle supplies 45 mL each second for 20 seconds. Find the volume released in mL.",flow,[45,20,300,0],900,
  "There are 20 equal time intervals.","Multiply the rate by the time.","The volume is ~45\\times20=900~ mL.");
ask("Finish a delivery","A nozzle runs at 45 mL per second. How many seconds will it take to deliver 2.7 L?",flow,[45,60,300,0],60,
  "Convert litres to millilitres first.","The required volume is 2700 mL.","Dividing by 45 mL per second gives 60 seconds.");
ask("Bottle the juice","A tap delivers 45 mL each second for 62 seconds. Bottles hold 300 mL each and switching takes no time. Enter the number of full bottles, then the volume left in mL.",flow,[45,62,300,0],[9,90],
  "Use the quotient and remainder.","The tap delivers 2790 mL. Nine bottles take 2700 mL.","Another 90 mL goes into the next bottle.","ordered");
ask("A test pool","A rectangular pool is 20 m long and 8 m wide inside. The water is uniformly 1.5 m deep. Find the volume of water in litres.",tank,[20,8,2,75,1,45,0],240000,
  "Use the depth of water, even if the pool is taller.","The water occupies ~20\\times8\\times1.5=240~ m³.","Multiply by 1000 to get 240 000 L.");
ask("Mass of the contents","An empty container has mass 6 kg. It holds 50 L of liquid with mass 0.84 kg per litre. Find the total mass in kilograms.",tank,[50,40,25,100,0,25,0],48,
  "The container and the liquid both count.","The liquid alone weighs ~50\\times0.84=42~ kg.","Together they weigh ~42+6=48~ kg.");
ask("Estimate a large count","A reservoir holds 0.96 TL. Which is closest to the number of 240 000 L pools it could fill?",scale,[9.6,-1,8,4,1,0],"4 million",
  "Estimate using a trillion litres and a quarter of a million litres per pool.","A trillion divided by a million is a million. Dividing by a quarter makes it four times as large.","In fact ~9.6\\times10^{11}/(2.4\\times10^5)=4\\times10^6~.",["4 thousand","4 million","4 billion"]);
ask("A builder’s guarantee","A builder wants to double the capacity of a rectangular tank. She doubles all three internal dimensions. How many times the requested new capacity has she made?",tank,[12,8,6,100,1,15,0],4,
  "Compare the new volume with the target, not just the original.","Doubling three lengths multiplies the volume by 8. The target was twice the original.","Her design holds ~8/2=4~ times the requested amount.");

section("Exit check",reader,6,[40,41,42],"Defend a choice of prefix, check a count of portions and use the filled depth of a tank.");
ask("Exit · A fine wire","A piece of wire has mass 0.0072 g. Convert this mass to μg.",scale,[7.2,-3,4,2,0,0],7200,
  "Count the steps from grams to micrograms.","This is 7.2 mg.","Multiply by 1000 again to get 7200 μg.");
ask("Exit · A fresh sample","A sample of 6 mL is divided into portions of 125 μL. How many complete portions are there?",parts,[125,48,3,0],48,
  "Both quantities must use the same unit.","There are 6000 μL in the sample.","Dividing 6000 by 125 gives 48 portions.");
ask("Exit · A half-filled tank","A rectangular tank has internal dimensions 24 cm by 25 cm by 30 cm. It is half full. How many litres does it contain?",tank,[24,25,30,50,0,25,0],9,
  "Halve the inside height or halve the capacity.","The capacity is ~24\\times25\\times30=18000~ cm³, or 18 L.","Half of 18 L is 9 L.");

export const massCapacity9Deck=assemble(lowerLessons[186],groups,cards,{model:scale,seed:[1,0,3,4,1,0]},{
  hook:"Could a trillion tiny drops fit in a swimming pool? Decide what you would need to measure before making a prediction.",
  objective:"Recognise and use very small and large units of mass and capacity, then connect volume, mass and time.",
  success:"I can use prefixes accurately, spot a missing conversion factor and test a claim about a tank by changing its dimensions.",
  codes:"9Gg.02",
  homework:"Design two rectangular containers of capacity 3 L with different integer dimensions in centimetres. Mark the quarter-full depth in each. Find the time to fill each container at 40 mL per second and explain your result.",
  examples,notes:[
    ["Quantity","A mass in grams and a capacity in litres need a mass per litre to be related."],
    ["Small units","1 g = 1000 mg = 1 000 000 μg. The same prefix factors work with litres."],
    ["Large units","k, M, G and T multiply the base amount by a thousand, a million, a billion and a trillion."],
    ["Volume","1 cm³ = 1 mL and 1 m³ = 1000 L. Use internal dimensions."],
    ["Flow","At a steady rate, delivered volume is rate multiplied by elapsed time in matching units."]
  ]
});
