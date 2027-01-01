import {advancedLessons} from "./public-advanced-lessons";
import type {FMHookeModelsModel} from "./public-fm-elastic-strings-springs-and-hookes-law-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMHookeModelsModel>();
const a="fmHookeModelsMeasure",b="fmHookeModelsPull",c="fmHookeModelsPush",d="fmHookeModelsCut",e="fmHookeModelsGraph";
const start=(...v:number[])=>[...v,0];

section("Locate the unloaded length",undefined,10,[1,2,4],
  "Imagine bringing the ends of a string closer together. When it hangs loose, the distance between the ends is shorter than the material itself. Write ~l~ for natural length and ~L~ for end separation. For a straight element the signed change is ~x=L-l~. A spring can be compressed. A string has extension ~\\max(0,x)~. Model each element as light and within its linear range.",
  ["Reading a ruler","A spring has ends at marks 12 cm and 87 cm. Its natural length is 80 cm. The separation is ~87-12=75~ cm. Hence ~x=75-80=-5~ cm, a compression of 0.05 m. A string of the same natural length would instead have 5 cm of spare material."]);
ask("Folded cord","A cord with natural length 2 m has ends 1.5 m apart. Which statement describes an ideal elastic string here?",
  a,start(0,0,0),"It hangs slack with no tension","Compare the separation with the length of the unloaded cord.",
  "The difference ~1.5-2=-0.5~ m means there is spare material.",
  "An ideal string cannot push. Its tension is zero.",["It pushes its ends apart","It hangs slack with no tension","It has extension 0.5 m"]);
ask("Just straight","A light string is just straight and unstretched when its ends are 2 m apart. Give its natural length in cm.",
  a,start(4,0,0),200,"First identify the zero-extension position.",
  "At this limiting position the natural length equals the separation.",
  "Thus ~l=2\\times100=200~ cm.");
ask("Scale marks away from zero","An elastic thread of unloaded length 2 m runs between marks 35 cm and 285 cm on a bench. Find the extension in metres.",
  a,start(8,0,0),"1/2","Subtract the marks before comparing lengths.",
  "The separation is ~285-35=250~ cm or 2.5 m.",
  "The extension is ~2.5-2=0.5~ m.");
ask("A signed reading","An unloaded spring is 3 m long. A frame now holds the ends 2.4375 m apart. Find the signed change ~L-l~ in m.",
  a,start(1,1,1),"-9/16","A shorter length makes the change negative.",
  "Subtract the unloaded length to get ~2.4375-3=-0.5625~.",
  "The signed change is ~-9/16~ m, a compression.");
ask("How much longer?","A cord stretches from 3 m to 4.5 m. Give the percentage increase relative to its natural length.",
  a,start(12,1,0),50,"The denominator is the starting length.",
  "The extra length is ~4.5-3=1.5~ m.",
  "The increase is ~100(1.5/3)=50~ per cent.");

section("Measure the pull",undefined,10,[6,7,9,10],
  "The modulus of elasticity ~\\lambda~ is a force measured in newtons. For a stretched string the tension is ~T=\\lambda x/l=kx~, where stiffness ~k=\\lambda/l~ is measured in newtons per metre. Keep the lengths in the same units in the ratio ~x/l~. Tension acts towards the other end.",
  ["A test with a hanging gauge","A 1.6 m cord of modulus 56 N is held straight at 2 m. Its extension is 0.4 m and stiffness is ~56/1.6=35~ N/m. The reading is ~35(0.4)=14~ N. Taking the ratio in centimetres instead gives the same result, ~56(40/160)=14~ N."]);
ask("Test the units","A student divides a modulus in N by a natural length in metres. What is the result?",
  b,start(0,0,0),"Stiffness in N/m","Compare the factors in ~T=kx~.",
  "The ratio ~\\lambda/l~ converts extension in metres to force in newtons.",
  "Its units are N/m and it is the stiffness.",["Stiffness in N/m","Tension in N","Extension in m"]);
ask("Pull the gauge","A 2 m string of modulus 32 N is held at 2.25 m. Find the tension in N.",
  b,start(6,0,0),4,"Find the extension before multiplying.",
  "The extension is 0.25 m and the stiffness is ~32/2=16~ N/m.",
  "The force is ~16(0.25)=4~ N.");
ask("Infer the material constant","A string of natural length 2 m produces a tension of 16 N when held at 2.5 m. Find its modulus in N.",
  b,start(8,1,0),64,"Rearrange the tension formula.",
  "Here ~x=0.5~ m, so ~16=\\lambda(0.5/2)~.",
  "Hence ~\\lambda=16\\times4=64~ N.");
ask("Predict the gauge position","A 1 m cord has modulus 32 N. Give its extension and total length in metres under a 12 N pull, in that order.",
  b,start(10,0,1),["3/8","11/8"],"Separate the change from the final separation.",
  "Solve ~12=32x~ to get ~x=3/8~ m.",
  "This gives ~L=1+3/8=11/8~ m.","ordered");
ask("Work backwards from a stretch","A taut string has modulus 64 N and tension 48 N. Its ends are 1.75 m apart. Find its natural length in m.",
  b,start(16,1,1),1,"Express the total length as a multiple of ~l~.",
  "From ~x/l=48/64=3/4~, the total separation is ~7l/4~.",
  "Equating ~7l/4=1.75~ gives ~l=1~ m.");

section("Reverse the force",undefined,11,[11,12,14,15],
  "Take positive horizontal direction away from the fixed end. A spring exerts a restoring force ~F_{\\rm end}=-kx~ on its free end. The positive magnitude of the thrust under compression is ~k(l-L)~. The gauge shows signed pull ~kx~, so a negative gauge reading corresponds to a push outwards.",
  ["Spring in a narrow housing","A spring of natural length 0.8 m has modulus 60 N. It is held at 0.68 m with the support on the left. Stiffness is 75 N/m and the compression is 0.12 m. The spring pushes the slider to the right with force ~75(0.12)=9~ N. The signed pull on the gauge is ~-9~ N."]);
ask("Which way does it act?","A horizontal spring fixed at its left end is held shorter than its natural length by a slider at its right end. In which direction does the spring act on the slider?",
  c,start(0,0,0),"To the right","Sketch how the spring would regain its natural length.",
  "A compressed spring must lengthen to return to its unloaded state.",
  "It therefore pushes the right end to the right.",["To the left","It exerts no force","To the right"]);
ask("Find a thrust","A 2 m spring with modulus 32 N is compressed to 1.75 m. Give the magnitude of its thrust in N.",
  c,start(2,0,0),4,"Use the positive amount of compression.",
  "The compression is 0.25 m and ~k=16~ N/m.",
  "The thrust is ~16(0.25)=4~ N.");
ask("A negative gauge reading","A 1 m spring of modulus 64 N is held at 0.75 m. Find the signed pull ~kx~ in N, with tension positive.",
  c,start(0,1,1),-16,"Use signed deformation.",
  "The signed deformation is ~0.75-1=-0.25~ m.",
  "Hence ~kx=64(-0.25)=-16~ N.");
ask("Force on the carriage","A spring fixed on the left has modulus 64 N and natural length 2 m. A carriage at the right end holds it at 3 m. Taking right as positive, find the spring force on the carriage in N.",
  c,start(12,1,0),-32,"Distinguish a positive pull from its direction on the carriage.",
  "The spring is stretched 1 m and ~k=64/2=32~ N/m.",
  "It pulls left, so ~F_{\\rm end}=-32~ N.");
ask("Two settings of a clamp","A 1 m spring of modulus 32 N can exert a 2 N thrust or a 2 N tension. Give the two end separations in m, smaller first.",
  c,start(3,0,1),["15/16","17/16"],"The two settings lie equally far from the natural length.",
  "The deformation magnitude is ~2/32=1/16~ m.",
  "Compression gives ~15/16~ m and tension gives ~17/16~ m.","ordered");

section("Cut a uniform string",undefined,10,[16,17,19],
  "A shorter piece from a uniform string of unchanged cross-section keeps the modulus. Its stiffness changes because its own natural length changes. Compare pieces first at the same extension, then at the same fractional extension. In the experiment, vary the slider until the two tests have the same change in metres.",
  ["Same extra length, different pulls","A 2 m string of modulus 40 N is divided into 0.8 m and 1.2 m pieces. Their stiffnesses are 50 and ~100/3~ N/m. Extending each by 0.12 m requires 6 and 4 N. Under a common 4 N pull their extensions are 0.08 m and 0.12 m, adding to the 0.2 m extension of the uncut string."]);
ask("Preserve the material","A uniform elastic string is cut in half. The cross-section is unchanged. Which quantity stays the same for either half compared with the original?",
  d,start(0,0,0),"Modulus of elasticity","Think about equal fractional extension.",
  "Each piece needs the same pull to stretch by a given fraction of its length.",
  "This preserves ~\\lambda~. The natural length halves and stiffness doubles.",["Natural length","Modulus of elasticity","Stiffness"]);
ask("Before the cut","An uncut 2 m cord has modulus 40 N. Find its stiffness in N/m and the pull in N needed for a 0.5 m extension.",
  d,start(8,0,0),[20,10],"Find force per metre first.",
  "The stiffness is ~40/2=20~ N/m.",
  "The pull is ~20(0.5)=10~ N.","ordered");
ask("Repeat the extension","A 2 m uniform cord of modulus 40 N is halved. Find the tension in N in one half stretched by 0.5 m.",
  d,start(12,1,0),20,"Use the natural length of the piece under test.",
  "The half is naturally 1 m long and retains modulus 40 N.",
  "Its tension is ~40(0.5/1)=20~ N.");
ask("Same fractional increase","A 2 m cord and the 1 m piece cut from it are tested separately at 25 per cent extension. Both have modulus 80 N. Give the two tensions in N, original first.",
  d,start(8,1,1),[20,20],"The extension ratio is given directly.",
  "The original stretches 0.5 m and gives ~80(0.5/2)=20~ N.",
  "The piece stretches 0.25 m and gives ~80(0.25/1)=20~ N.","ordered");
ask("Unequal pieces","A uniform 4 m string is cut into 1.5 m and 2.5 m pieces. Find the stiffness of the shorter piece divided by that of the longer one.",
  d,start(10,1,1),"5/3","Use a single unknown modulus for both.",
  "The ratio is ~(\\lambda/1.5)/(\\lambda/2.5)~.",
  "Cancelling the common modulus gives ~2.5/1.5=5/3~.");

section("Interpret a load test",undefined,12,[21,22,24,26],
  "Plot signed pull vertically and end separation horizontally. The slope of a straight active segment gives ~k=\\Delta T/\\Delta L~. Its zero intercept on the length axis gives ~l~. For a string use the point where the rising segment starts, since the entire slack part has zero tension. A straight line may only be extrapolated within the model’s range.",
  ["Recover the label from two readings","A specimen pulls with 9 N at 1.4 m and 21 N at 1.8 m. The slope is ~(21-9)/(1.8-1.4)=30~ N/m. Its 9 N extension is ~9/30=0.3~ m, so ~l=1.4-0.3=1.1~ m. The modulus is ~30(1.1)=33~ N. Check the second point using ~30(1.8-1.1)=21~ N."]);
ask("Recognise a slack branch","A graph of signed pull against separation is flat at zero for a range of short lengths and then rises in a straight line. What does the corner represent?",
  e,start(0,0,0),"Natural length of a string","Look for where positive tension begins.",
  "Before the corner, spare length prevents a pull.",
  "At the corner the string first straightens, so the separation equals its natural length.",["Natural length of a string","Maximum permitted tension","A permanently compressed spring"]);
ask("Read a gradient","A cord gives 6 N at 1.125 m and 18 N at 1.375 m. Find the stiffness in N/m.",
  e,start(8,0,0),48,"Divide the change in pull by the change in length.",
  "The force increases by 12 N across 0.25 m.",
  "Thus ~k=12/0.25=48~ N/m.");
ask("Extend a straight segment back","A taut string gives 12 N at 2.5 m and 24 N at 3 m. Find its natural length in m.",
  e,start(10,1,0),2,"Use both readings to find the rise per metre.",
  "The gradient is ~12/0.5=24~ N/m. At 12 N the extension is 0.5 m.",
  "Subtracting gives ~l=2.5-0.5=2~ m.");
ask("A pair on opposite sides","A spring has signed pulls of −6 N at 1.75 m and 12 N at 2.5 m. Give its stiffness in N/m and modulus in N.",
  e,start(2,1,1),[24,48],"Subtract the negative reading with its sign.",
  "The gradient is ~(12+6)/(2.5-1.75)=24~ N/m. Thus ~l=2.5-12/24=2~ m.",
  "This gives ~\\lambda=24(2)=48~ N.","ordered");
ask("A centimetre axis","The slope of a spring’s signed pull against extension is 0.48 N per cm. Its unloaded length is 100 cm. Find its stiffness in N/m.",
  e,start(6,0,1),48,"Count how many centimetres make one metre.",
  "A change of 100 cm is a change of 1 m.",
  "The corresponding slope is ~100(0.48)=48~ N/m.");
ask("Test a third reading","A string gives 6 N at 1.125 m and 18 N at 1.375 m. A third reading at 1.625 m is 32 N. Find the measured force minus the linear prediction in N.",
  e,start(14,0,0),2,"Compare the two equal increases in separation.",
  "Each increase of 0.25 m should add 12 N. The prediction is ~18+12=30~ N.",
  "The excess is ~32-30=2~ N, so the three exact readings do not fit a single straight line.");
ask("A calibration equation","A linear spring gives signed pull ~F=24L-48~ when F is in N and L in metres. Find the natural length in m and the pull in N at 3.5 m.",
  e,start(16,1,1),[2,36],"Set the signed pull equal to zero first.",
  "Solving ~24L-48=0~ gives ~L=2~ m.",
  "At 3.5 m the pull is ~24(3.5)-48=36~ N.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether the element is active. Set a direction for the force, then verify the units and the zero-force limit. In an inverse problem, substitute the recovered data into every measurement.",
  ["A diagnostic experiment","A 1.5 m sample pulls with 10 N at 1.8 m. Both a string and a spring fit this reading with ~k=100/3~ N/m. At 1.35 m a string is slack, while a spring pushes with ~(100/3)(0.15)=5~ N. A single compression test distinguishes these models."]);
ask("Exit · compare two devices","A 2 m spring and a 2 m string each have modulus 32 N and end separation 1.75 m. Give the spring thrust and the string tension in N.",
  a,start(2,0,1),[4,0],"Decide separately whether each device can push.",
  "The spring is compressed by 0.25 m and pushes with ~16(0.25)=4~ N.",
  "The string has spare length and its tension is zero.","ordered");
ask("Exit · cut to a specification","A uniform cord of modulus 40 N must be cut to give stiffness 50 N/m. Find the required natural length of the piece in m.",
  d,start(12,1,0),"4/5","Solve ~k=\\lambda/l~ for the length.",
  "The modulus stays 40 N after cutting.",
  "The required length is ~l=40/50=4/5~ m.");
ask("Exit · recover both constants","A test string pulls with 7 N at 1.75 m and 21 N at 2.25 m. Give the natural length in m and modulus in N.",
  e,start(8,1,0),["3/2",42],"Find the gradient using both points.",
  "The stiffness is ~14/0.5=28~ N/m. The first extension is ~7/28=0.25~ m.",
  "Thus ~l=1.75-0.25=1.5~ m and ~\\lambda=28(1.5)=42~ N.","ordered");

export const fmHookeModelsDeck=assemble(advancedLessons.find(l=>l.id==="fmHookeModels")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a ruler and two force readings tell you whether the hidden element is a spring or a string?",
  objective:"Use separation, natural length and modulus to predict the magnitude and direction of an elastic force.",
  success:"I can read stiffness from a graph, recover an unloaded length and explain what happens on the slack side.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A uniform cord pulls with 9 N at 1.5 m and 21 N at 1.9 m. Recover its natural length and modulus. Cut it into pieces with natural lengths in the ratio 1 to 3 and find the tension in each when extended by 6 cm. A spring has the same natural length and modulus as the original cord. Compare their forces when the ends are 1.1 m apart.",
  examples,notes:[
    ["Separation","Subtract the unloaded length before calculating a force."],
    ["Modulus","The force scale is measured in newtons."],
    ["Stiffness","Divide the modulus by the natural length in metres."],
    ["Direction","A compressed spring pushes. A loose cord exerts no force."],
    ["Graph","Use two points on the active segment for the slope."]
  ]
});
