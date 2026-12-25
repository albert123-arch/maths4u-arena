import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-units-volume";

const standard="lower-0862-s9-standard-form",light="s9LightTravel",scale="s9LengthSteps",micro="s9Microscope",metric="sfMetric",product="sfProduct",wheel="s9TripFactor";
const speed="Use a model light speed of 300 000 km/s. ";
const form=" Enter the coefficient and exponent in standard form, in order.";
section("Distance travelled by light",reader,11,[1,2,3,5,6],
  "Large distances can be described by how far light travels in a certain time. In this model use ~3\\times10^5~ km per second and a 365-day year. A light-year is a distance. Match the time units to the speed before multiplying.",
  ["A light-minute","In one minute there are 60 seconds. Light travels approximately ~300000\\times60=18000000~ km, so one light-minute is about ~1.8\\times10^7~ km."]);
ask("What does the unit measure?","Which quantity can be expressed in light-years?",light,[1,5,0,0,0],"The separation of two stars",
  "Read the name as the distance light travels in a year.","Time is used to define this unit of length.","A separation is a length. An age and a speed are different kinds of quantity.",["The age of a star","The separation of two stars","The speed of a comet"]);
ask("A short signal",speed+"How many kilometres does a signal travel in 7 s?",light,[7,1,0,0,0],2100000,
  "Multiply the distance travelled per second by seven.","~7\\times300000=2100000~.","The distance is 2 100 000 km.");
ask("From minutes to seconds",speed+"How far does light travel in 4 minutes, in km?"+form,light,[4,2,0,0,0],[7.2,7],
  "Four minutes is 240 seconds.","The distance is ~240\\times300000=72000000~ km.","In standard form this is ~7.2\\times10^7~ km.","ordered");
ask("From hours to seconds","How many seconds are there in three hours?",light,[3,3,0,0,0],10800,
  "An hour contains 60 minutes.","Each minute contains 60 seconds.","Three hours contain ~3\\times60\\times60=10800~ seconds.");
ask("Across an hour",speed+"Write the distance of one light-hour in kilometres."+form,light,[1,3,0,0,0],[1.08,9],
  "Use 3600 seconds.","The product is ~3\\times10^5\\times3.6\\times10^3=10.8\\times10^8~.","Normalise to ~1.08\\times10^9~ km.","ordered");
ask("A returning signal",speed+"A pulse travels to a stationary reflector and back in 18 s. How far away is the reflector in kilometres?",light,[18,1,1,50,0],2700000,
  "The same distance is travelled twice.","The outward trip takes 9 s. Multiply 9 by 300 000.","The reflector is 2 700 000 km away.");
section("A layer too thin to see",reader,8,[7,8,9],
  "One millimetre (mm) is ~10^{-3}~ m, one micrometre (μm) is ~10^{-6}~ m and one nanometre (nm) is ~10^{-9}~ m. Go to a smaller unit and the numerical value grows.",
  ["A thin sheet","A film 0.004 mm thick is 4 μm thick or 4000 nm thick. Its actual thickness is the same in all three descriptions."]);
ask("Examine a fibre","A fibre is 12 μm thick. Express its thickness in metres."+form,scale,[1.2,1,2,4,0],[1.2,-5],
  "One metre contains one million micrometres.","The thickness is ~12\\times10^{-6}~ m.","In standard form this is ~1.2\\times10^{-5}~ m.","ordered");
ask("An enlarged image","A speck is 8 μm wide. A microscope magnifies lengths 1000 times. Give the width of the image in millimetres.",micro,[8,-6,3,-6,3,0],8,
  "Multiply by 1000 before converting.","The enlarged width is 8000 μm.","There are 1000 μm in 1 mm, so the image is 8 mm wide.");
ask("Stack a foil","A metal film is 0.25 μm thick. How many layers without gaps make a stack 1.5 mm thick?",scale,[1.5,0,3,2,0],6000,
  "First put both lengths in micrometres.","The stack thickness is 1500 μm.","Compute ~1500/0.25=6000~ layers.");
section("Choose a common scale",standard,13,[10,11,12,13,14,15,17],
  "Use a common unit for comparisons. For astronomical distances keep the significant digits supplied. For every conversion check that the sign of a power agrees with the size of the new unit.",
  ["A model star map","If one centimetre on a map represents 2 light-years, two stars 7.5 cm apart on that map are separated by 15 light-years in the model."]);
ask("Small ruler divisions","A scale divides 2 mm into 40 equal intervals. What is one interval in micrometres?",scale,[2,0,3,2,0],50,
  "Express the full length in μm.","Two millimetres are 2000 μm.","Each interval is ~2000/40=50~ μm.");
ask("Match a prefix","Which symbol names a unit one billionth of a metre?",scale,[1,0,1,4,0],"nm",
  "One billionth corresponds to exponent −9.","Nano means a factor of ~10^{-9}~.","The symbol for a nanometre is nm.",["mm","μm","nm","Mm"]);
ask("Time to a station",speed+"A one-way signal covers ~5.4\\times10^7~ km. How many minutes does it take?",light,[3,2,0,0,0],3,
  "Find the time in seconds, then convert.","~54000000/300000=180~ seconds.","This is 3 minutes.");
ask("Build a year","How many seconds are in a 365-day year?",light,[1,5,0,0,0],31536000,
  "Use 24 hours per day and 3600 seconds per hour.","One day contains 86 400 seconds.","Multiplying by 365 gives 31 536 000 seconds.");
ask("A model light-year",speed+"Calculate one light-year in km using 365 days. Give the coefficient and exponent to four significant figures.",light,[1,5,0,50,0],[9.461,12],
  "Multiply the seconds in the year by the model speed.","The product is ~9.4608\\times10^{12}~ km.","To four significant figures this is ~9.461\\times10^{12}~ km.","ordered");
ask("A longer journey","Use ~9.46\\times10^{12}~ km per light-year. Find the distance in kilometres corresponding to 3 light-years."+form,light,[3,5,0,0,0],[2.838,13],
  "Use the rounded conversion supplied here. The model uses a more precise factor.","Multiply 9.46 by 3 to obtain 28.38.","Rewrite ~28.38\\times10^{12}~ as ~2.838\\times10^{13}~ km.","ordered");
ask("Recover light-years","A star is modelled at ~3.784\\times10^{13}~ km. Use ~9.46\\times10^{12}~ km per light-year. Give its distance in light-years.",light,[4,5,0,0,0],4,
  "Divide by the supplied number of kilometres in one light-year.","Rewrite the distance as ~37.84\\times10^{12}~ km.","The ratio ~37.84/9.46~ is 4.");
ask("Light from a star",speed+"For a star-to-probe distance of ~1.44\\times10^8~ km, find the one-way light time in minutes.",light,[8,2,0,0,0],8,
  "Divide the distance by the speed.","The travel time is ~144000000/300000=480~ seconds.","Dividing by 60 gives 8 minutes.");

section("Read the symbols",reader,9,[18,19,20,21,22],
  "The prefix kilo means a thousand, mega a million, giga a billion and tera a trillion. Read capitals carefully. A megametre (Mm) and a millimetre (mm) are very different lengths.",
  ["One large step","~6.2~ Gm is ~6.2\\times10^9~ m. Dividing by 1000 gives ~6.2\\times10^6~ km."]);
ask("Nanometres to micrometres","Convert 6400 nm to micrometres.",metric,[6.4,3,6,5],6.4,
  "A micrometre is larger than a nanometre.","One μm contains 1000 nm.","Divide 6400 by 1000 to get 6.4 μm.");
ask("Millimetres to nanometres","Convert 0.035 mm to nanometres.",scale,[3.5,-2,3,1,0],35000,
  "There are two factors of 1000.","First obtain 35 μm.","A second multiplication gives 35 000 nm.");
ask("A megametre","Convert 2.7 Mm to kilometres.",scale,[2.7,0,6,5,0],2700,
  "One megametre is one million metres.","Divide a million metres by 1000 to find kilometres per megametre.","Multiply 2.7 by 1000 to obtain 2700 km.");
ask("Gigametres to metres","Write 0.84 Gm in metres."+form,scale,[8.4,-1,7,4,0],[8.4,8],
  "Giga contributes a factor of one billion.","~0.84\\times10^9=8.4\\times10^8~.","The length is ~8.4\\times10^8~ m.","ordered");
ask("A terametre","How many gigametres make 4.6 Tm?",scale,[4.6,0,8,7,0],4600,
  "The exponents are 12 and 9.","One terametre is ~10^{12-9}=1000~ gigametres.","The length is 4600 Gm.");
section("Test a comparison or rate",reader,13,[23,24,25,26,27,28],
  "For a ratio, make the units identical so that they cancel. A rate includes a unit of time or a count per distance. Convert each part separately and estimate the size before calculating.",
  ["A sensor reading","A strip moves 2 mm in 4 seconds. That is 2000 μm in 4 seconds or 500 μm per second."]);
ask("Two particles","Particle A is 0.004 mm wide and B is 500 nm wide. How many times as wide as B is A?",micro,[4,-6,5,-7,4,0],8,
  "Use nanometres for both widths.","A has width 4000 nm.","The ratio is ~4000/500=8~.");
ask("Difference in width","Two particles measure 0.004 mm and 500 nm across. Find the difference in micrometres.",metric,[5,2,6,5],3.5,
  "Put both measurements in μm.","Their widths are 4 μm and 0.5 μm.","The difference is 3.5 μm.");
ask("A moving specimen","A sample moves 0.18 mm in 12 seconds at a constant speed. How many micrometres does it move each second?",scale,[1.8,-1,3,2,0],15,
  "Work in micrometres before dividing.","The total movement is 180 μm.","The rate is ~180/12=15~ μm per second.");
ask("Scale a distance","On a display, 1 cm represents 2.5 light-years. Two points are 18 light-years apart in the model. How many millimetres apart should they be on the display?",product,[1.8,1,2.5,0,1],72,
  "Find the number of centimetres first.","~18/2.5=7.2~ cm.","Multiply by 10 to obtain 72 mm.");
ask("A circular route","A wheel travels 1.6 m per complete turn. How many turns are needed to travel 48 km with no slipping?",wheel,[4.8,4,1.6,1,1,0],30000,
  "The rate per turn is in metres.","There are 48 000 m in 48 km.","Divide by 1.6 to get 30 000 turns.");
ask("One letter makes a difference","Find the exponent n for which 1 Mm equals ~10^n~ mm.",scale,[1,0,6,3,0],9,
  "Read the capital M and lower-case m separately.","One megametre is ~10^6~ m and each metre is ~10^3~ mm.","Adding the indices gives ~10^9~ mm, so n is 9.");
section("Exit check",reader,6,[29,30,31],"Check the physical quantity, the size of each unit and whether a journey includes a return.");
ask("Exit · A narrow gap","Express 0.072 mm in micrometres.",scale,[7.2,-2,3,2,0],72,
  "You are converting to smaller units.","Multiply the value in mm by 1000.","The gap is 72 μm.");
ask("Exit · A distant target",speed+"A signal takes 40 s to go to a target and back. Find the target’s distance in km."+form,light,[40,1,1,0,0],[6,6],
  "Use 20 s for one journey.","The separation is ~20\\times300000=6000000~ km.","This is ~6\\times10^6~ km.","ordered");
ask("Exit · A large prefix","A route has length 0.016 Tm. Give its length in km."+form,scale,[1.6,-2,8,5,0],[1.6,7],
  "One Tm equals a billion km.","Multiply 0.016 by ~10^9~.","This is ~1.6\\times10^7~ km.","ordered");
export const distances9Deck=assemble(lowerLessons[185],groups,cards,{model:light,seed:[6,2,0,0,0]},{
  hook:"A light pulse and a film a fraction of a micrometre thick both pose the same question. What unit makes the comparison easiest?",
  objective:"Use very large and very small distance units, convert metric prefixes and interpret light travel times.",
  success:"I can distinguish Mm from mm, explain why a light-year measures length and compare measurements in a common unit.",
  codes:"9Gg.02",
  homework:"Design two scales. Represent a 6 μm object by a line 12 cm long, then a 12 light-year separation by a line of the same length. State both scales and calculate the actual distance represented by 5 cm on each.",
  examples,notes:[
    ["Small units","1 mm = 1000 μm and 1 μm = 1000 nm."],
    ["Large units","k, M, G and T correspond to exponents 3, 6, 9 and 12."],
    ["Light-year","The distance light travels in a year. Use the stated model speed and year length."],
    ["Round trip","For the same outward and return speeds, halve the total travel time to find the one-way time."],
    ["Comparison","Convert to a common unit first. Check whether a ratio or a difference was requested."]
  ]
});
