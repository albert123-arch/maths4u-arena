import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {UnitsModel} from "./public-units-tools";

const {groups,cards,examples,section,ask}=lessonCards<UnitsModel|"sfPlace">();
const metric="mensuration-metric",units="mensuration-units",prism="mensuration-prisms";
const small="standard-form-small-numbers",large="standard-form-large-numbers";
const scale="umChain",stack="umStack",close="umZoom",pour="umPour",cost="umCost";

section("Choose a useful scale",metric,5,[1,4],
  "Identify what is measured before choosing the unit. Length follows an edge, area covers a face and volume fills a space. Use measurements of familiar objects to check scale.",
  ["One school desk","A desk might be 1.2 m long with a top area of 0.72 m². A water bottle on it might contain 600 ml, while a bag beneath it could have mass 4 kg."]);
ask("A replacement glass pane","A pane is 4 units thick and 1.2 metres wide. Which of these is a sensible unit for its thickness?",scale,[1,4,0,1],"Millimetres",
  "Compare each proposed thickness with the width.","Four millimetres is 0.4 cm. Four metres would exceed the width.","Millimetres describe a thin pane. Square centimetres would measure a surface.",["Metres","Millimetres","Square centimetres"]);
ask("What belongs on the label?","Which units could measure the amount of liquid in a refill bottle? Select all that apply.",pour,[750,125,0],"ml|cm³|L",
  "A liquid occupies a volume.","Both millilitres and litres measure capacity. Each millilitre occupies one cubic centimetre.","All three volume units work. A square centimetre measures area.",["ml","cm²","cm³","L"]);
ask("A stadium route","A lap is about 400 m. Estimate the distance in kilometres for five laps.",scale,[3,2,3,1],2,
  "First keep the total in metres.","Five laps cover about 5 × 400 = 2000 m.","There are 1000 m in a kilometre, so the estimate is 2 km.");
ask("An instrument reading","A scale reads 1.84 kg to the nearest 0.01 kg. Give the display step and then the lower bound of the mass, both in grams.",scale,[11,1,-2,0],[10,1835],
  "Convert the reading and its precision. Subtract half a step.","The reading is 1840 g. One display step is 0.01 × 1000 = 10 g.","The lower bound is 1840 − 5 = 1835 g.","ordered");
ask("Estimate a load","A crate contains 30 notebooks of mass about 250 g each. Which estimate is closest to their total mass?",scale,[11,75,2,1],"8 kg",
  "Find the total mass in grams.","The estimate is 30 × 250 = 7500 g, about 7.5 kg.","Of the choices, 8 kg is the nearest.",["0.8 kg","8 kg","80 kg","800 kg"]);

section("One factor for each direction",units,5,[8,11],
  "If one large unit contains k smaller units, the same square contains k rows of k squares. A cube needs k layers as well. Reverse a conversion by dividing by the same total factor.",
  ["Cut a square","A square of side 3 cm becomes a 30 mm by 30 mm square. Its area changes from 9 cm² to 900 mm². The number of square units increases by a factor of 100."]);
ask("A strip of tape","How many millimetres are in a strip 6.8 cm long?",scale,[1,68,-1,0],68,
  "The tape length is measured along one direction.","One centimetre contains ten millimetres.","Multiply 6.8 by 10 to obtain 68 mm.");
ask("Cover a square","A square metre is covered exactly with 1 cm squares. How many squares fit?",scale,[6,1,0,0],10000,
  "Count the squares across and down.","One metre is 100 centimetres. There are 100 squares across each of 100 rows.","The area contains 100 × 100 = 10 000 cm², so 10 000 squares fit.");
ask("A surface correction","A pupil multiplies 3.2 m² by 100 to convert to cm². Give the correct area in cm².",scale,[6,32,-1,0],32000,
  "Convert both directions of a rectangle.","Each square metre contains ~100^2=10\\,000~ square centimetres.","The correct result is 3.2 × 10 000 = 32 000 cm².");
ask("A volume factor","Which expression gives the number of cubic millimetres in 1 cm³?",scale,[8,1,0,0],"~10^3~",
  "How many independent lengths form a volume?","The cube is 10 mm across, 10 mm deep and 10 mm high.","The three factors of ten give ~10^3~.",["~10~","~10^2~","~10^3~","~3\\times10~"]);
ask("Back to square centimetres","A stamp has area 950 mm². Find its area in cm².",scale,[5,95,1,1],9.5,
  "Moving to the larger unit reduces the numerical value.","There are 10 × 10 = 100 square millimetres per square centimetre.","Divide 950 by 100 to obtain 9.5 cm².");
ask("A cube in centimetres","How many cubic centimetres are in 1 m³?",scale,[9,1,0,0],1000000,
  "One layer contains 100 rows of 100 small squares.","There are 100 such layers, each 1 cm thick.","The cube contains ~100^3=1\\,000\\,000~ cubic centimetres.");

section("Build a stack of small cubes",prism,5,[12,14],
  "Rotate the stack and count cubes in a complete layer. Multiply by the number of layers. To find a volume, multiply the count by the volume of a single cube.",
  ["From a layer to a volume","A layer of 6 by 4 cubes contains 24 cubes. Three layers give 72. If each cube has edge 5 mm, each occupies 125 mm³. The stack occupies 9000 mm³ or 9 cm³."]);
ask("The first layer","A stack is 8 cubes across, 5 cubes deep and 4 layers high. Give the number of cubes in one layer, then the total number.",stack,[8,5,4,1,31],[40,160],
  "Look down on the upper face.","The top has 8 × 5 = 40 positions.","Four complete layers contain 4 × 40 = 160 cubes.","ordered");
ask("Add one layer","Small cubes of side 2 mm fill a layer 8 across and 5 deep. How many cubic millimetres does one extra layer add?",stack,[8,5,4,2,59],320,
  "A cube of edge 2 mm occupies more than 2 mm³.","One layer has 40 cubes. The volume of each is ~2^3=8~ mm³.","The increase is 40 × 8 = 320 mm³.");
ask("Change the small cube","A block contains 8 × 5 × 4 cubes. Change each cube's edge from 1 mm to 10 mm, keeping the count fixed. By what factor does the whole volume increase?",stack,[8,5,4,1,15],1000,
  "Compare a single cube before and after the change.","The number of cubes stays at 160. Each volume changes from 1 mm³ to 1000 mm³.","The whole block also grows in volume by a factor of 1000.");
ask("Exactly one litre","A cube is 10 cm along each edge and filled with 1 cm cubes. How many millilitres of space do they occupy?",stack,[10,10,10,10,35],1000,
  "Use 1 cm³ = 1 ml.","There are 100 small cubes per layer and 10 layers.","All 1000 cubes occupy 1000 cm³, equal to 1000 ml or 1 litre.");
ask("Find the missing layers","A block of 1 cm cubes is 6 across and 5 deep. The total volume is 240 cm³. How many layers are there?",stack,[6,5,3,10,75],8,
  "The model starts with a trial number of layers.","A layer has volume 6 × 5 × 1 = 30 cm³.","Divide the total volume by 30. There are 240 ÷ 30 = 8 layers.");

section("Read scales in context",metric,4,[18,20],
  "Read the units on both axes. A cost per kilogram applies to 1000 grams. A rate per minute applies to 60 seconds. Convert the input before multiplying.",
  ["A fruit stall","A melon of mass 750 g costs $4 per kg. Since 750 g = 0.75 kg, its price is $3. The graph from the origin passes through (750, 3) when the axes are grams and dollars."]);
ask("A price per kilogram","A price graph is a straight line from the origin to a cost of $12 at 2000 g. What is the price per kilogram in dollars?",cost,[6,500,0],6,
  "Read the point at 1000 g.","Two kilograms cost $12, so the rate is $12 ÷ 2.","The price per kilogram is $6.");
ask("Read the sloping line","Cherries cost $8 per kg with no fixed charge. Find the price in dollars for 625 g.",cost,[8,625,0],5,
  "Use the horizontal axis in grams and the vertical axis in dollars.","The mass is 625 ÷ 1000 = 0.625 kg.","The cost is 8 × 0.625 = $5.");
ask("A fixed budget","Rice costs $5 per kg. What mass in grams can be bought for $7.50?",cost,[5,1000,1],1500,
  "Work back from the cost.","The mass is 7.50 ÷ 5 = 1.5 kg.","This equals 1.5 × 1000 = 1500 g.");
ask("A timed refill","A dispenser delivers 250 ml per minute at a steady rate. How many seconds does it take to deliver 1.5 litres?",pour,[1500,250,0],360,
  "Treat a 250 ml serving as one minute of running time.","There are 1500 ÷ 250 = 6 servings in 1.5 litres.","Six minutes is 6 × 60 = 360 seconds.");

section("Lengths and masses",metric,5,[24,27],
  "Choose a common unit before adding, subtracting or ordering measurements. Use the size of the object to check whether the converted number is plausible.",
  ["A parcel","A parcel of 2.03 kg contains a box of 180 g. The total is 2030 g. The contents alone weigh 2030 − 180 = 1850 g, which is 1.85 kg."]);
ask("A short cable","A cable measures 0.085 m. What is its length in millimetres?",scale,[4,85,-3,0],85,
  "A metre contains one thousand millimetres.","The cable is 85 thousandths of a metre.","Multiplying by 1000 gives 85 mm.");
ask("The rest of a race","A course is 3.6 km long. A runner has completed 2850 m. How many metres remain?",scale,[3,36,-1,0],750,
  "Express both lengths in metres.","The course is 3.6 × 1000 = 3600 m.","The remaining distance is 3600 − 2850 = 750 m.");
ask("A narrow strip","A roll contains 2 m 35 cm of ribbon. A 480 mm piece is cut off. Find the remaining length in centimetres.",scale,[1,48,1,1],187,
  "Convert both lengths to centimetres.","The original length is 235 cm and the piece is 48 cm.","The remainder is 235 − 48 = 187 cm.");
ask("A balance reading","A small component weighs 0.072 g. Give its mass in milligrams.",scale,[12,72,-3,0],72,
  "Use 1000 mg per gram.","Multiplying 0.072 by 1000 converts grams to milligrams.","The result is 72 mg.");
ask("The empty drum","A full drum weighs 0.24 tonnes. Its contents weigh 218 kg. Find the empty mass in kilograms.",scale,[13,24,-2,0],22,
  "One metric tonne is 1000 kg.","The full mass is 240 kg.","The empty drum weighs 240 − 218 = 22 kg.");
ask("Complete packets","A workshop has 3.5 kg of powder and fills packets of 80 g. How many full packets can it make and how many grams remain?",scale,[11,35,-1,0],[43,60],
  "Convert the supply, then divide with a remainder.","The supply is 3500 g. Forty-three packets use 3440 g, while 44 would need 3520 g.","There are 43 full packets and 60 g left.","ordered");
ask("Small to large","Place 0.54 kg, 504 g and 0.0054 tonnes in ascending order. Give the three masses in grams.",scale,[13,54,-4,0],[504,540,5400],
  "Convert tonnes to kilograms and then grams.","The masses in the stated order are 540 g, 504 g and 5400 g.","The ascending order is 504, 540, 5400.","ordered");

section("From a stamp to a field",units,5,[28,31],
  "For a rectangle either convert both lengths first or convert the finished area with a squared factor. One hectare is the area of a 100 m by 100 m square.",
  ["A garden plan","A plot 0.3 km long and 50 m wide has area 300 × 50 = 15 000 m². Divide by 10 000 to get 1.5 hectares. One square kilometre contains 100 hectares."]);
ask("A wall panel","A panel measures 1.8 m by 75 cm. Find its area in square metres.",scale,[2,75,0,1],1.35,
  "Convert the shorter length before multiplying.","The width is 75 ÷ 100 = 0.75 m.","The area is 1.8 × 0.75 = 1.35 m².");
ask("A printed patch","A patch is 45 mm by 32 mm. Find its area in square centimetres.",scale,[5,144,1,1],14.4,
  "Calculate the area first in square millimetres.","The patch covers 45 × 32 = 1440 mm².","Divide by 100 to get 14.4 cm².");
ask("A floor mat","Each mat covers 7200 cm². What area in square metres is covered by 15 mats without overlap?",scale,[6,72,2,1],10.8,
  "Find the square metres per mat.","One mat covers 7200 ÷ 10 000 = 0.72 m².","Fifteen mats cover 15 × 0.72 = 10.8 m².");
ask("A park in hectares","A park has area 0.68 km². Find its area in hectares.",scale,[17,68,-2,0],68,
  "A 1 km square is ten 100 m lengths on each side.","One square kilometre is 10 × 10 = 100 hectares.","The park covers 0.68 × 100 = 68 hectares.");
ask("Land set aside","A farm of 7.2 hectares sets aside 12 500 m². Find the remaining area in hectares.",scale,[16,125,2,1],5.95,
  "Convert 12 500 m² using 10 000 m² per hectare.","The reserved land covers 1.25 hectares.","The remainder is 7.2 − 1.25 = 5.95 hectares.");
ask("A scaled-up surface","A record shows an area of 560 000 m². Give the area in square kilometres.",scale,[7,56,4,1],0.56,
  "Square the number of metres in a kilometre.","A square kilometre contains 1 000 000 m².","The required area is 560 000 ÷ 1 000 000 = 0.56 km².");
ask("Check the unit label","Two plots have areas 0.48 hectares and 5200 m². Find the positive difference in square metres.",scale,[16,48,-2,0],400,
  "Express the hectares in square metres.","The first plot covers 0.48 × 10 000 = 4800 m².","The second is larger by 5200 − 4800 = 400 m².");

section("Compare without rounding",metric,5,[35,39],
  "Read both marks in the same unit before comparing. If the marks appear to coincide, enlarge the scale and check the numerical difference.",
  ["A close finish","A jump of 4.05 m is 405 cm. It exceeds 4 m 4 cm by exactly 1 cm. Rounding to whole metres would hide the difference."]);
ask("Two shelf lengths","A shelf is 2.06 m long and a second is 205 cm long. By how many millimetres is the first longer?",close,[1,0,0],10,
  "Change both measurements to millimetres.","The lengths are 2060 mm and 2050 mm.","They differ by 10 mm.");
ask("A luggage check","A weighs 4.02 kg and B weighs 4025 g. Choose the correct comparison.",close,[2,0,0],"B is heavier by 5 g",
  "Write 4.02 kg in grams without rounding.","A weighs 4020 g. B weighs 4025 g.","B is heavier by 4025 − 4020 = 5 g.",["A is heavier by 5 g","B is heavier by 5 g","They are equal","B is heavier by 50 g"]);
ask("Match the amounts","Select all quantities equal to 0.76 litres.",close,[3,1,0],"760 ml|760 cm³|0.00076 m³",
  "Start with millilitres and use the link to cubic centimetres.","The volume is 760 ml or 760 cm³.","A cubic metre contains 1000 litres, so 0.76 L is 0.00076 m³.",["76 ml","760 ml","760 cm³","0.00076 m³"]);
ask("Compare panels","Panels cover 3.08 m² and 30 900 cm². How many square centimetres larger is the second?",close,[4,0,0],100,
  "Use the square conversion factor.","The first area is 3.08 × 10 000 = 30 800 cm².","The difference is 30 900 − 30 800 = 100 cm².");
ask("Two storage bins","A bin holds 0.025 m³ and a second holds 24 950 cm³. How many more millilitres fit in the first?",close,[5,0,0],50,
  "Move to cubic centimetres for both capacities.","The first capacity is 25 000 cm³. The difference is 25 000 − 24 950 = 50 cm³.","Each cubic centimetre holds one millilitre, giving 50 ml.");
ask("Find the middle distance","The distances are 1.07 km, 1090 m and 1 km 80 m. What is the middle distance in metres after ordering?",close,[6,0,1],1080,
  "Write the three numbers of metres.","They are 1070, 1090 and 1080 m.","The sorted list is 1070, 1080, 1090. The middle entry is 1080 m.");
ask("Load limit","A ramp has a limit of 1.9 tonnes. A van weighs 1880 kg. Find the greatest extra whole number of kilograms allowed.",close,[7,1,0],20,
  "The total must not exceed the limit.","The limit is 1900 kg.","The allowance is 1900 − 1880 = 20 kg.");

section("Capacity and complete servings",metric,4,[42,44],
  "One litre contains 1000 ml. A whole serving uses its full stated volume. Use a remainder for what is left over and subtract from one serving for what is missing.",
  ["Water for a relay","With 1.8 L of water and 250 ml cups, seven full cups use 1750 ml. The remaining 50 ml needs another 200 ml to make an eighth cup."]);
ask("A measuring jug","A jug contains 2.35 L. How many millilitres remain after pouring three 400 ml servings?",pour,[2350,400,0],1150,
  "Only three servings are poured.","The supply is 2350 ml. The three pours use 3 × 400 = 1200 ml.","There are 2350 − 1200 = 1150 ml left.");
ask("Small cartons","Juice comes in cartons of 275 ml. What is the total in litres for 12 cartons?",scale,[14,33,2,1],3.3,
  "Total the millilitres first.","Twelve cartons contain 12 × 275 = 3300 ml.","Divide by 1000 to obtain 3.3 litres.");
ask("One last cup","From 3.65 L fill as many 300 ml cups as possible. Give the number of full cups and the extra millilitres needed to fill another.",pour,[3650,300,0],[12,250],
  "Distinguish the amount left from the amount missing.","Twelve cups use 3600 of the 3650 ml. There are 50 ml left.","Another cup needs 300 − 50 = 250 ml more.","ordered");
ask("Choose the bottle","Which listed bottle is the smallest that can hold seven portions of 180 ml?",pour,[1250,180,0],"1.3 L",
  "Calculate the total liquid before comparing labels.","The seven portions total 1260 ml = 1.26 L.","A 1.25 L bottle is too small. Of the larger options, 1.3 L is smallest.",["1.2 L","1.25 L","1.3 L","1.5 L"]);

section("Cubic measures and capacity",units,5,[48,50],
  "A cubic metre contains a million cubic centimetres. A litre is a thousand cubic centimetres. Use the equality 1 m³ = 1000 L as an independent check.",
  ["A fish tank","A tank measuring 50 cm by 20 cm by 30 cm holds 30 000 cm³. That is 30 L or 0.03 m³. The area of the base alone cannot determine its capacity."]);
ask("A pump test","A pump moves 0.46 m³ of water. How many litres is this?",scale,[15,46,-2,0],460,
  "Use the litre conversion directly.","One cubic metre contains 1000 litres.","The pump moves 0.46 × 1000 = 460 litres.");
ask("Solid resin","A mould uses 7.25 cm³ of resin. Give this volume in cubic millimetres.",scale,[8,725,-2,0],7250,
  "Each edge conversion contributes a factor of ten.","The cubic conversion factor is ~10^3=1000~.","The result is 7.25 × 1000 = 7250 mm³.");
ask("A compact package","A package occupies 125 000 cm³. Find its volume in cubic metres.",scale,[9,125,3,1],0.125,
  "Use one million cubic centimetres per cubic metre.","The ratio is 125 000 ÷ 1 000 000.","The package occupies 0.125 m³.");
ask("Choose a valid conversion","A block occupies 0.004 m³. Select every equal volume.",scale,[9,4,-3,0],"4 L|4000 cm³|4 000 000 mm³",
  "Convert first to litres and then to cubic centimetres.","The block occupies 4 L = 4000 ml = 4000 cm³.","Each cubic centimetre is 1000 mm³, giving 4 000 000 mm³.",["4 L","40 L","4000 cm³","4000 mm³","4 000 000 mm³"]);
ask("An edge from a capacity","A cube holds 0.512 litres. Find its internal edge length in cm.",stack,[8,8,8,10,41],8,
  "The same length occurs in all three directions.","The capacity is 512 cm³. The edge length is the cube root of 512.","Since 8 × 8 × 8 = 512, the edge measures 8 cm.");

section("Use powers of ten",small,5,[51,53],
  "Write a positive measurement in the form ~a\\times10^n~ with ~1\\leq a<10~. Convert the units and then check the coefficient and the sign of n.",
  ["From mm² to m²","One millimetre is ~10^{-3}~ m, so one square millimetre is ~10^{-6}~ m². A spot of 24 mm² covers ~24\\times10^{-6}=2.4\\times10^{-5}~ m²."]);
ask("A tiny volume","Write 36 mm³ in cubic metres in standard form. Give the coefficient then exponent.",scale,[10,36,0,1],[3.6,-8],
  "Cube the factor for one millimetre in metres.","One mm³ is ~10^{-9}~ m³. Multiply by 36.","Normalising gives ~3.6\\times10^{-8}~ m³.","ordered");
ask("A film thickness","A film is 0.000042 m thick. Express the thickness in metres in standard form. Give the coefficient then exponent.","sfPlace",[4.2,-5],[4.2,-5],
  "Move the decimal point until the coefficient lies between 1 and 10.","Moving it five places right gives 4.2.","To preserve the small value use ~4.2\\times10^{-5}~ m.","ordered");
ask("Multiply by a cubic factor","A reservoir stores ~2.8\\times10^4~ m³. Write the volume in cm³ in standard form. Give the coefficient then exponent.",scale,[9,28,3,0],[2.8,10],
  "The multiplier is one million.","Multiply by ~10^6~ to convert cubic metres to cubic centimetres.","The new power is 4 + 6 = 10. The answer is ~2.8\\times10^{10}~ cm³.","ordered");
ask("A grain on a balance","A sample weighs 0.0065 g. Select its mass in kilograms written in standard form.",scale,[11,65,-4,1],"~6.5\\times10^{-6}~",
  "Divide grams by a thousand.","The mass is 0.0000065 kg. The coefficient in standard form must be at least 1 and less than 10.","The normalised answer is ~6.5\\times10^{-6}~ kg.",["~6.5\\times10^{-3}~","~65\\times10^{-7}~","~6.5\\times10^{-6}~","~6.5\\times10^6~"]);
ask("A small component","Each component has mass ~3.2\\times10^{-4}~ kg. How many grams do 25 components weigh?",scale,[11,32,-5,0],8,
  "Convert a single component to grams first.","The mass of one component is 0.00032 × 1000 = 0.32 g.","Twenty-five weigh 25 × 0.32 = 8 g.");

section("What can actually be used?",large,6,[58,60],
  "For a large count check whether a fraction of an item can be used. Choose a lower whole number for complete packs or a higher one for containers needed.",
  ["Containers for delivery","A 28 L supply fills nine complete 3 L containers with 1 L left. Moving all 28 L requires ten containers. The physical question determines the direction of rounding."]);
ask("A pallet of boxes","Each of 400 cartons occupies 0.045 m³. Give the total in litres and then the exponent when that number of litres is written in standard form.",scale,[15,45,-3,0],[18000,4],
  "Calculate the volume of one carton in litres.","A carton occupies 45 L. For 400 cartons the total is 18 000 L.","This is ~1.8\\times10^4~ L, with exponent 4.","ordered");
ask("Small bottles from a drum","A drum holds 0.0038 m³ of oil. Find the number of complete 225 ml bottles it fills and the remainder in ml.",pour,[3800,225,0],[16,200],
  "Use 1 m³ = 1 000 000 ml.","The supply is 3800 ml. Sixteen bottles take 3600 ml.","There are 200 ml left, less than the next 225 ml serving.","ordered");
ask("Carry the whole batch","A café must transport 4.35 litres in sealed bottles holding up to 280 ml each. Find the least number of bottles required.",pour,[4350,280,0],16,
  "Even the final incomplete bottle counts.","Fifteen bottles hold 4200 ml, leaving 150 ml.","A sixteenth bottle is needed to carry the remainder.");
ask("A delivery charge","A supplier charges $6 per kg. Two samples of 450 g and 825 g are combined. What is their total price in dollars?",cost,[6,1275,0],7.65,
  "Use the combined mass once.","The mass is 1275 g, or 1.275 kg.","Multiplying 1.275 by 6 gives $7.65.");
ask("Cutting the strip","A strip 4.2 m long is cut into pieces 125 mm long. Ignore cutting losses. Give the number of complete pieces and the length left in mm.",scale,[4,42,-1,0],[33,75],
  "Convert the supply into millimetres.","The strip is 4200 mm long. Thirty-three pieces use 4125 mm.","The remaining 75 mm cannot make a further 125 mm piece.","ordered");

section("Exit · check the dimension",units,6,[61,62,63],
  "Choose the scale and the number of dimensions. Give an unrounded comparison, count layers and justify how a remainder is used.");
ask("Exit · compare fine areas","Two contact surfaces measure 5.6 cm² and 562 mm². How many square millimetres larger is the second?",close,[8,0,0],2,
  "Convert the first area to mm².","A square centimetre is 100 square millimetres. The first area is 560 mm².","The second exceeds it by 562 − 560 = 2 mm².");
ask("Exit · small cubes","A block has 5 cubes across, 4 deep and 6 layers. Each small cube has edge 5 mm. Give the volume of the whole block in cubic centimetres.",stack,[5,4,6,5,53],15,
  "Multiply the number of cubes by the volume of one.","The 120 cubes each occupy 125 mm³. Their volume is 15 000 mm³.","Divide by 1000 to obtain 15 cm³.");
ask("Exit · avoid a spill","A tank holds 0.00265 m³ of water. How many 400 ml containers are needed to carry all of it?",pour,[2650,400,0],7,
  "Convert the tank volume to millilitres.","The tank holds 2650 ml. Six containers carry only 2400 ml.","The extra 250 ml needs a seventh container.");

export const unitsDeck=assemble(course[68],groups,cards,{model:stack,seed:[6,4,1,5,25]},{
  hook:"Ten millimetres make a centimetre. Why does it take a thousand tiny millimetre cubes to make a single cubic centimetre?",
  objective:"Choose a metric unit, convert lengths, masses, areas, volumes and capacities, and justify decisions about accuracy and complete items.",
  success:"I can explain the conversion factor with a layer model, compare measurements without premature rounding and interpret a remainder.",
  codes:"C5.1 / E5.1 · C5.4 / E5.4 · C1.8 / E1.8 · C1.10 / E1.10 · C1.15–1.16 / E1.15–1.16 · C2.9 / E2.9",
  homework:"Measure a rectangular container. Record all three internal dimensions in millimetres. Calculate its capacity in cubic centimetres and litres. Find how many complete 150 ml cups it fills and how much remains.",
  examples,
  notes:[
    ["Lengths and masses","1 km = 1000 m. 1 m = 100 cm = 1000 mm. 1 tonne = 1000 kg. 1 kg = 1000 g and 1 g = 1000 mg."],
    ["Area","Square the length conversion. 1 m² = 10 000 cm². A hectare covers 10 000 m². 1 km² = 100 hectares."],
    ["Volume","Cube the length conversion. A cubic metre contains a million cubic centimetres. One cm³ is one ml. One litre is 1000 ml."],
    ["Comparisons","Use the same unit on both sides. Compare exact readings before you round. Read the axis labels and the value of a small division."],
    ["Standard form","Every factor of 10 changes the exponent by one. Keep the leading coefficient from 1 up to but excluding 10."],
    ["Remainders","For complete portions count only full ones. To carry the entire supply allow an extra container for any positive remainder."]
  ]
});
