import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-equations-limits";

const counts="bdIntegers",band="bdBand",bench="s9BatchGauge",field="s9FieldLimits";
section("Which counts give the record?",reader,9,[1,2,3,5,6],
  "Use non-negative values and round an exact halfway case upwards throughout this lesson. To reverse rounding, find the neighbours of the recorded value. The two midpoints are its limits. The lower midpoint is included and the upper one goes to the next record.",
  ["Seats in an arena","A report of 630 seats to the nearest ten means ~625\\le n<635~. The actual count could be any integer from 625 through 634. It could never be 634.7 seats."]);
ask("Start at the midpoint","The number of runners is reported as 80 to the nearest ten. Which whole count is halfway between 70 and 80?",counts,[8,3,0],75,
  "Find half the gap between neighbouring records.","The gap is 10, so half a step is 5.","The midpoint is ~70+5=75~. It rounds up to 80.");
ask("Include or exclude?","Which of these counts round to 80 to the nearest ten? Select all that fit.",counts,[8,3,0],"75|80|84",
  "Check both halfway cases.","The rounding interval is ~75\\le n<85~.","75, 80 and 84 fit. The count 74 rounds to 70 and 85 rounds to 90.",["74","75","80","84","85"]);
ask("An upper limit and a maximum","For a count reported as 80 to the nearest ten, give the upper limit first and then the greatest possible whole count.",band,[8,10,5,0],[85,84],
  "The upper midpoint is excluded.","The midpoint between 80 and 90 is 85.","The last allowed integer is one below 85, namely 84.","ordered");
ask("A hundred at a time","An audience size is reported as 2300 to the nearest hundred. Find the smallest possible audience.",counts,[23,6,0],2250,
  "How far apart are two adjacent records?","The rounding step is 100 and half is 50.","The lower midpoint is ~2300-50=2250~. This count is included.");
ask("A ticket audit","The same audience figure of 2300 was rounded to the nearest hundred. Could 2350 tickets all have been used by different people in the audience? Give the largest possible audience count as evidence.",counts,[23,6,0],2349,
  "Test 2350 against the two neighbouring hundreds.","A count of 2350 rounds to 2400. The audience must be below 2350.","At most 2349 attended, so 2350 different ticket holders could not all have attended.");
ask("An odd step","A crate contains 65 pieces to the nearest five. Find the least and greatest possible counts, in that order.",counts,[13,2,0],[63,67],
  "A half-step is 2.5. Counts are whole.","The interval is ~62.5\\le n<67.5~.","The first possible integer is 63 and the last is 67. Rounding down both limits would include 62 incorrectly.","ordered");

section("Audit a reported total",reader,11,[7,10,11,14,16,18],
  "Write the interval before interpreting the context. The last allowed integer is the one just below the excluded upper limit. To count integers from first to last including both, subtract and add one.",
  ["Count a short list","A record of 46 to the nearest two allows ~45\\le n<47~. This means either 45 or 46. There are ~46-45+1=2~ possibilities."]);
ask("Concert · Lower limit","A concert report says 870 visitors to the nearest ten. What is the least possible number of visitors?",counts,[87,3,0],865,
  "Subtract a half-step.","Half of 10 is 5.","The lower bound is ~870-5=865~, an allowed integer.");
ask("Concert · Spare spaces","The report is 870 visitors to the nearest ten. The hall holds 900. What is the least possible number of empty places?",counts,[87,3,0],26,
  "Use the largest audience that rounds to 870.","The largest count strictly below 875 is 874.","At least ~900-874=26~ places were empty.");
ask("Print run · The first copy","A printer reports 6400 copies to the nearest hundred. Find the least number that could have been printed.",counts,[64,6,0],6350,
  "Find the halfway point from 6300 to 6400.","The lower limit is 50 below the record.","The printer could have made exactly 6350 copies.");
ask("Print run · Count the options","How many different whole counts of printed copies round to 6400 to the nearest hundred?",counts,[64,6,0],100,
  "Identify the first and last possible counts.","Every integer from 6350 to 6449 works.","That gives ~6449-6350+1=100~ possibilities.");
ask("Festival · Unusual precision","An estimate of 1450 visitors is rounded to the nearest 50. Give both rounding limits, lower then upper.",counts,[29,5,0],[1425,1475],
  "Check which multiple of 50 comes next.","The neighbours are 1400 and 1500.","The halfway points are 1425 and 1475, so ~1425\\le n<1475~.","ordered");
ask("Festival · Check a threshold","The attendance of 1450 to the nearest 50 earns a grant if at least 1470 people attend. How many possible attendance counts meet the grant condition?",counts,[29,5,0],5,
  "Intersect the rounding interval with the grant rule.","Eligible counts must be at least 1470 but strictly below 1475.","The counts 1470 through 1474 give five possibilities.");
ask("Museum · Small groups","The morning visitor count is 120 to the nearest 20. Which possible counts are also multiples of 9? Enter every one.",counts,[6,4,0],[117,126],
  "Write out multiples of 9 close to 120.","The rounding interval is ~110\\le n<130~.","The neighbouring multiples 108 and 135 fall outside. Both 117 and 126 lie inside.");
ask("Museum · Group booking","The report is 120 visitors to the nearest 20. Everyone arrived in groups of 8. What is the greatest possible number of complete groups?",counts,[6,4,0],16,
  "Find the largest multiple of 8 below the upper midpoint.","The largest multiple below 130 is 128. It is also above the lower limit of 110.","There could have been ~128/8=16~ groups.");
ask("Trolley · Half units","A trolley holds 225 items to the nearest five. How many possible item counts are even?",counts,[45,2,0],2,
  "Mark 222.5 and 227.5 first.","Possible integers run from 223 to 227.","The even counts are 224 and 226, giving two choices.");
ask("Trolley · Damaged items","The trolley total is 225 items to the nearest five. Exactly 13 are damaged. Find the smallest and largest possible numbers of undamaged items.",counts,[45,2,0],[210,214],
  "Deduct the same fixed amount from both extreme counts.","There are 223 to 227 items.","The undamaged count runs from ~223-13=210~ to ~227-13=214~.","ordered");
ask("Two reports · Compare","A count is recorded as 600 to the nearest hundred by one observer and 620 to the nearest ten by another. Find the smallest count consistent with both.",band,[62,10,-5,0],615,
  "A common count must satisfy both intervals.","The two intervals are ~550\\le n<650~ and ~615\\le n<625~.","The narrower interval lies inside the wider. The first common integer is 615.");
ask("Two reports · Total","Two separate school fairs report 420 and 360 visitors, each rounded to the nearest ten. Find the greatest possible combined number of visits.",counts,[42,3,0],788,
  "Maximise each whole count separately.","The two maximum counts are 424 and 364.","The total can be ~424+364=788~. Using the two upper limits would overcount by two.");

section("Move from counts to measurements",reader,12,[19,20,23,25,27,28],
  "For a positive measurement x recorded as r to the nearest unit u, write ~r-u/2\\le x<r+u/2~. A measurement can lie arbitrarily close to the upper limit. There need not be a greatest possible measurement.",
  ["A strip cut to length","A roll marked 4.8 m to the nearest 0.1 m could measure 4.75 m, 4.839 m or 4.84999 m. The interval is ~4.75\\le L<4.85~ metres. The value 4.85 m would be recorded as 4.9 m."]);
ask("Desk · The starting point","A desk length is 126 cm to the nearest centimetre. Enter its lowest possible length in cm.",band,[126,7,-5,0],125.5,
  "Find the length halfway to the previous centimetre.","Half a centimetre is 0.5 cm.","The lower limit is 125.5 cm and is included.");
ask("Desk · The missing maximum","A length is 126 cm to the nearest centimetre. Which statement about the high end is correct?",band,[126,7,5,0],"Below 126.5 cm with no greatest length",
  "Is the measurement restricted to tenths of a centimetre?","The upper limit is 126.5 cm and is excluded. A reading of 126.49 cm is still possible.","There is always another length closer to the boundary. No greatest allowed length exists.",["At most 126.4 cm","Exactly 126.5 cm is allowed","Below 126.5 cm with no greatest length","At most 126 cm"]);
ask("Run · A tenth of a second","A time is 13.7 s to the nearest 0.1 s. Give the lower limit in seconds.",band,[137,5,-5,0],13.65,
  "Halve a tenth.","The half-step is 0.05 s.","Subtracting gives ~13.7-0.05=13.65~ s.");
ask("Run · A boundary tie","A race time is recorded as 13.7 s to the nearest tenth. What is the first time at the upper boundary that would instead be recorded as 13.8 s?",band,[137,5,5,0],13.75,
  "Take the midpoint of the two displayed times.","The midpoint is ~13.7+0.05=13.75~ s.","Under the stated convention this value rounds up to 13.8 s.");
ask("Parcel · Half a kilogram","A parcel is recorded as 8.5 kg to the nearest 0.5 kg. Give the lower and upper limits in kg.",band,[17,6,0,0],[8.25,8.75],
  "Here 8.5 is a multiple of one half, with neighbours 8 and 9.","Half the rounding unit is 0.25 kg.","The limits give ~8.25\\le m<8.75~ kg.","ordered");
ask("Parcel · Check a scale","Which exact masses would produce 8.5 kg to the nearest half kilogram? Select all that fit.",bench,[17,8,2,0],"8.25|8.74",
  "Use ~8.25\\le m<8.75~.","The value 8.25 rounds up to 8.5 and 8.74 lies below the upper limit.","The value 8.24 is too small. At 8.75 the reading switches to 9.",["8.24","8.25","8.74","8.75"]);
ask("Cable · A five-metre step","A survey marks a cable as 85 m to the nearest 5 m. Enter the smallest possible length in metres.",band,[17,9,-5,0],82.5,
  "The two adjacent records are 80 and 85 m.","Their midpoint is ~80+2.5=82.5~ m.","The cable may be exactly 82.5 m long.");
ask("Cable · Check a claim","A supplier guarantees at least 86 m because the cable label reads 85 m to the nearest 5 m. Which length disproves the guarantee and still fits the label?",band,[17,9,-4,0],"83 m",
  "Find a permitted length less than 86 m.","The cable length satisfies ~82.5\\le L<87.5~.","83 m fits and violates the guarantee. A length of 87 m fits but gives no counterexample.",["82 m","83 m","87 m","87.5 m"]);
ask("Lab · Hundredths","A balance reads 0.36 g to two decimal places. Give both limits in grams.",band,[36,4,0,0],[0.355,0.365],
  "The last displayed place represents 0.01 g.","Half of that place is 0.005 g.","The original mass satisfies ~0.355\\le m<0.365~ g.","ordered");
ask("Lab · A unit change","The same mass is 0.36 g to the nearest hundredth of a gram. What is its upper limit in milligrams?",band,[36,4,5,0],365,
  "Convert the limit itself to milligrams.","The upper boundary is ~0.36+0.005=0.365~ g.","Multiplying by 1000 gives 365 mg. The boundary remains excluded.");

section("Quality control",reader,6,[29,30,31],
  "A workshop accepts parts only if the rounded reading matches the label. Test the limits before checking intermediate parts. Ask a partner to try to break your rule using an exact halfway case.",
  ["A thickness gauge","If a thickness must read 2.30 mm to the nearest 0.01 mm, 2.295 mm passes. The other midpoint, 2.305 mm, rounds to 2.31 mm and fails."]);
ask("Choose the correct interval","Pins must measure 42.6 mm to the nearest tenth. Which rule correctly accepts a measured length x in mm?",bench,[426,9,4,0],"42.55 ≤ x < 42.65",
  "Find both half-tenths, then choose which one is included.","The midpoints are 42.55 mm and 42.65 mm.","The smaller midpoint rounds to 42.6 and the larger to 42.7. Use the inclusive sign at the lower end only.",["42.55 < x ≤ 42.65","42.55 ≤ x < 42.65","42.5 ≤ x < 42.7","42.55 ≤ x ≤ 42.65"]);
ask("Test seven pins","Pins A–G have lengths 42.549, 42.550, 42.551, 42.600, 42.649, 42.650 and 42.651 mm, respectively. Select the pins that read 42.6 mm to the nearest tenth.",bench,[426,9,1,0],"B|C|D|E",
  "Start with the exact midpoint cases B and F.","Pin B is at the included boundary and F is at the excluded one.","B, C, D and E fall in the required interval. A is short and F and G are long.",["A","B","C","D","E","F","G"]);
ask("Improve the record","A designer needs each pin to be at least 42.58 mm and below 42.62 mm. A pin reads 42.60 mm to the nearest 0.01 mm. What are its lower and upper limits in mm? Explain whether that reading guarantees acceptance.",bench,[4260,10,6,0],[42.595,42.605],
  "The final zero changes the specified precision.","The possible interval is ~42.595\\le x<42.605~ mm.","Every length in that interval meets the design rule. The coarser display 42.6 mm would leave some uncertainty.","ordered");

section("Read precision in context",reader,15,[32,35,36,39,42,44,45],
  "Find the rounding step from the wording or final recorded place. Keep limits exact through a unit change. When two positive lengths can vary independently, their product is least at the two lower limits.",
  ["A minimum panel area","A rectangular panel is recorded as 20 cm by 12 cm to the nearest centimetre. The smallest sides are 19.5 and 11.5 cm. Both are allowed, giving the attainable minimum ~19.5\\times11.5=224.25~ cm²."]);
ask("Bridge · Significant figures","A bridge is 370 m long to two significant figures. Give the lower limit in metres.",band,[37,10,-5,0],365,
  "The second significant digit is in the tens place.","The measurement is to the nearest 10 m.","The lower limit is ~370-5=365~ m.");
ask("Bridge · Same digits","Now a second bridge measures 370 m to the nearest metre. Find its upper limit in metres. Explain why the two records give different intervals.",band,[370,7,5,0],370.5,
  "Read the precision words after the number.","The new half-step is 0.5 m so the upper limit is 370.5 m.","The first record used a ten-metre step, giving 375 m as its upper limit.");
ask("Juice · Litres","A bottle is measured as 1.20 litres to two decimal places. Find the least possible volume in litres.",band,[120,4,-5,0],1.195,
  "The final zero marks hundredths.","The step is 0.01 litres, with half-step 0.005.","The least volume is ~1.20-0.005=1.195~ litres.");
ask("Juice · Millilitres","A bottle is measured as 1.20 litres to two decimal places. Give the upper limit in millilitres.",band,[120,4,5,0],1205,
  "Find the upper limit before converting.","The volume is less than 1.205 litres.","The upper limit is ~1.205\\times1000=1205~ mL.");
ask("Wire · Three decimal places","A fine wire has thickness 0.084 mm to three decimal places. Find both limits in mm.",bench,[84,11,3,0],[0.0835,0.0845],
  "The last recorded digit is worth 0.001 mm.","Add and subtract half of 0.001 mm.","The range is ~0.0835\\le t<0.0845~ mm.","ordered");
ask("Wire · A tighter specification","A wire reads 0.084 mm to three decimal places. Which proposed exact thickness is the largest of these that would still pass?",bench,[84,11,5,0],"0.08449 mm",
  "Test against 0.0845 mm.","At that midpoint the display changes to 0.085 mm.","Of the listed values, 0.08449 mm is the largest below the boundary.",["0.08401 mm","0.08449 mm","0.08450 mm","0.08451 mm"]);
ask("Freight · Nearest thousand","A load of grain is 36 000 kg to the nearest thousand kg. Give the lower limit in tonnes. One tonne is 1000 kg.",band,[36,14,-5,0],35.5,
  "Half the step is 500 kg.","The least possible load is 35 500 kg.","Dividing by 1000 gives 35.5 tonnes.");
ask("Freight · Capacity check","A load is 36 000 kg to the nearest thousand kg. A truck may carry up to 36 400 kg. Select every possible mass in kg that fits the record but overloads the truck.",bench,[36,1,5,0],"36401|36499",
  "A mass equal to the capacity is allowed.","We need a mass above 36 400 kg and strictly below 36 500 kg.","Both 36 401 and 36 499 work. A load of 36 500 would round to 37 000.",["36400","36401","36499","36500"]);
ask("Sprint · Different clocks","One clock records a time of 9.8 s to the nearest 0.1 s. Another records 9.83 s to the nearest 0.01 s. Assuming both are accurate, find the common lower limit in seconds.",band,[983,4,-5,0],9.825,
  "Intersect the two intervals.","The first clock allows ~9.75\\le t<9.85~. The second allows ~9.825\\le t<9.835~.","The second interval lies inside the first. The common lower limit is 9.825 s.");
ask("Sprint · An impossible pair","A runner’s time is 9.8 s to the nearest tenth. Which reading to the nearest hundredth is impossible for that same time?",band,[98,5,5,0],"9.86 s",
  "A finer display has a rounding interval of its own.","The actual time is below 9.85 s. A display of 9.85 s is possible, for example from 9.848 s.","A reading of 9.86 s needs at least 9.855 s. The intervals do not overlap.",["9.75 s","9.80 s","9.85 s","9.86 s"]);
ask("Ribbon · A shared record","Two separate lengths are each 3.4 m to the nearest tenth. Find the smallest possible combined length in metres.",band,[34,5,-5,0],6.7,
  "Minimise both pieces independently.","The smallest length of one piece is 3.35 m.","Both pieces could be this long. The minimum total is 6.70 m.");
ask("Ribbon · A cut","A ribbon measures 3.4 m to the nearest tenth. Exactly 0.72 m is cut off. Find the upper limit of the remaining length in metres.",band,[34,5,5,0],2.73,
  "An exact subtraction moves the whole interval.","The original length is less than 3.45 m.","The remaining length is less than ~3.45-0.72=2.73~ m. The upper limit is still excluded.");
ask("Guarantee an area","A rectangular field is measured as 48 m by 23 m, each dimension to the nearest metre. Find the least possible area in m². Is an area of at least 1070 m² guaranteed?",field,[48,23,0,0,0],1068.75,
  "Move both edges to their smallest allowed positions.","The smallest dimensions are 47.5 m and 22.5 m. Both lower limits can be reached.","The least area is ~47.5\\times22.5=1068.75~ m². This one example disproves the guarantee.");
ask("The difference a zero makes","Two rulers report 6.0 cm to one decimal place and 6.00 cm to two decimal places. Divide the width of the first interval by the width of the second.",bench,[600,10,4,0],10,
  "The width of a rounding interval equals the rounding step.","The first interval has width 0.1 cm. The second has width 0.01 cm.","The ratio is ~0.1/0.01=10~. Their centres are identical but the second reading is more precise.");

section("Exit check",reader,7,[46,47,48],
  "Identify whether the original is a count or a measurement. Mark any included and excluded endpoints, then decide which value the question asks for.");
ask("Exit · A crowd count","An audience is 380 people to the nearest 20. What is the largest possible whole count?",counts,[19,4,0],389,
  "The first excluded count is the midpoint to 400.","The attendance satisfies ~370\\le n<390~.","The largest allowed count is 389.");
ask("Exit · A batch of rods","Rods must measure 18.4 cm to the nearest tenth. Give the lower and upper limits in cm. Explain which end is allowed.",bench,[184,9,2,0],[18.35,18.45],
  "The step is one tenth.","Half a step either side gives 18.35 cm and 18.45 cm.","A length of 18.35 cm passes. A length of 18.45 cm rounds up and fails.","ordered");
ask("Exit · A garden","A garden measures 15 m by 9 m to the nearest metre. Find the minimum area in m².",field,[15,9,0,0,0],123.25,
  "Use the smallest possible value for each positive side.","The lower lengths are 14.5 m and 8.5 m.","Their product is 123.25 m², an attainable minimum.");

export const limits9Deck=assemble(lowerLessons[197],groups,cards,{model:bench,seed:[426,9,4,0]},{
  hook:"Two pins differ in length by one thousandth of a millimetre. Why might a workshop accept one and reject the other?",
  objective:"Recover the upper and lower limits of a rounded number and use them for counts, measurements and a minimum area.",
  success:"I can write a half-open interval, explain the boundary symbols and distinguish an upper limit from the largest possible integer.",
  codes:"9Np.02",
  homework:"Design a quality-control rule for a cut strip. Give its record and precision, write an inequality and supply four test lengths including both boundaries. Swap rules with a partner. Ask how a new gauge ten times as precise would change the decision.",
  examples,notes:[
    ["Rounding unit","Use the stated precision to find the distance between neighbouring records."],
    ["Limits","Move half a unit down and half a unit up."],
    ["Halfway up","Here the smaller midpoint belongs and the larger one is excluded."],
    ["Counts","Select only the integers in the interval. A continuous upper limit need not be a maximum."],
    ["Area","The smallest independent positive dimensions give the smallest area."]
  ]
});
