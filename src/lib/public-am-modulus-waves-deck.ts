import {additionalLessons} from "./public-additional-lessons";
import type {AmModulusWavesModel} from "./public-am-modulus-waves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmModulusWavesModel>();
const cubic="amFoldCubicSigns",recover="amReadCubic",wave="amFoldCycles",shift="amShiftFold",fit="amReadCycles";
const start=(...v:number[])=>[...v,0];

section("Trace a cubic across its zeros",undefined,10,[1,2,4,5],
  "Sketch the signed cubic first. Mark all zeros, then test one input between each pair and on each outer interval. Reflect only the negative parts. A simple crossing gives a corner. A crossing with a horizontal tangent needs more care.",
  ["A crossing and a touch","For ~f(x)=(x+1)^2(x-3)~, the square is positive except at −1. Below 3 the non-zero outputs are negative. Reflect them. The smooth touch at −1 remains smooth and the crossing at 3 becomes a corner. Both ends of ~y=|f(x)|~ rise."]);
ask("Keep three zeros","Sketch ~y=|x^3-4x|~. Enter every input where the graph meets the horizontal axis.",cubic,start(0,0,-1,1),[-2,0,2],
  "Factor out x before taking the modulus.","Write ~x^3-4x=x(x-2)(x+2)~. Each factor vanishes once.",
  "The three zeros are −2, 0 and 2. Each is a simple crossing of the original cubic.");
ask("Which intervals fold?","For ~f(x)=x(x-2)(x+2)~, select all intervals where the graph of f is reflected to produce ~y=|f(x)|~.",cubic,start(0,0,1,1),"~x<-2~|~0<x<2~",
  "Test −3, −1, 1 and 3 in the signed rule.","The four signed heights are −15, 3, −3 and 15 respectively.",
  "Only the first and third intervals have negative heights. At the three zeros nothing moves.",
  ["~x<-2~","~-2<x<0~","~0<x<2~","~x>2~"]);
ask("Turn the inner curve upside down","At ~x=-1~ find the signed height of ~f(x)=4x-x^3~ and the height on the modulus graph, in that order.",cubic,start(0,1,-1,1),[-3,3],
  "Evaluate the cube before subtracting.","The signed height is ~4(-1)-(-1)^3=-4+1=-3~.",
  "The image has height 3. Negating the entire original rule would give the same modulus.","ordered");
ask("Separate the two contacts","Sketch ~y=|(x+2)(x-1)^2|~. Give the input of the sharp corner and then the input of the smooth touch.",cubic,start(1,0,1,2),[-2,1],
  "Which factor changes sign across its zero?","The factor ~x+2~ changes sign at −2 while the square stays positive near −2.",
  "This gives a corner at −2. The double root at 1 is a smooth minimum.","ordered");
ask("A crossing without a sharp corner","What happens at the origin as ~y=x^3~ becomes ~y=|x^3|~?",cubic,start(3,0,0,1),"It becomes a flat minimum.",
  "Compare the original curve just to the left and right of zero.","The left side reflects and the right side stays fixed. Both sides now approach zero from above.",
  "The rise from 0 to a distance h is ~|h|^3~. The rise per unit distance is ~h^2~, approaching 0. Both sides are flat at the origin.",
  ["It becomes a sharp V.","It becomes a flat minimum.","It stays a crossing."]);

section("Recover the cubic inside the bars",undefined,10,[6,8,10],
  "Identify the distinct zeros and account for three factors in total. A simple crossing produces a sharp corner, a double root a smooth touch. At a point away from the zeros, divide the height by the magnitude of the factor product.",
  ["Find the missing multiplier","A folded cubic has three distinct zeros −1, 1 and 3 and passes through ~(0,6)~. At 0 the product ~(x+1)(x-1)(x-3)~ is 3. The multiplier has magnitude 2. One equation is ~y=|2(x+1)(x-1)(x-3)|~."]);
ask("A marked point between corners","A folded cubic has corners at inputs −2, 0 and 2 and passes through ~(1,9)~. Find a in ~y=a|x(x^2-4)|~.",recover,start(0,3,1,0),3,
  "Use the absolute value of the product at 1.","At 1 the product is ~1(1-4)=-3~.",
  "The height gives ~9=3a~, so ~a=3~.");
ask("Which factor repeats?","A folded cubic touches smoothly at −1, has a corner at 2 and has y-intercept 4. Choose the inner cubic with positive leading coefficient.",recover,start(2,2,1,0),"~2(x+1)^2(x-2)~",
  "Spend two factors on the smooth touch.","A possible inner rule is ~k(x+1)^2(x-2)~. At zero this gives ~-2k~.",
  "Since the height is 4 and k is positive, ~k=2~.",
  ["~2(x+1)(x-2)^2~","~2(x+1)^2(x-2)~","~4(x+1)^2(x-2)~"]);
ask("Two possible cubics","A folded cubic has a sharp zero at −2, a smooth zero at 1 and height 6 at 0. Find all possible values of k in ~y=|k(x+2)(x-1)^2|~.",recover,start(1,3,2,0),[-3,3],
  "A height alone cannot determine the sign of k.","At 0 the factor product is ~2(-1)^2=2~. Thus ~|2k|=6~.",
  "Both −3 and 3 give the required height. The two signed cubics have identical modulus graphs.");
ask("Expand after reading a sketch","A folded cubic has zeros −2, 0 and 2 and passes through ~(1,6)~. Write it as ~y=|ax^3+bx|~ with ~a>0~. Give a and b.",recover,start(0,2,1,1),[2,-8],
  "Use ~x(x^2-4)~ and find the scale at 1.","The factor product has magnitude 3 at 1. The required scale is ~6/3=2~.",
  "Expanding gives ~2x^3-8x~. The coefficients are 2 and −8.","ordered");
ask("Predict a second point","A folded cubic has a corner at −2 and touches the axis smoothly at 1. It passes through ~(0,4)~. Find the height at −1.",recover,start(1,2,1,0),8,
  "Determine which zero gives a squared factor.","Use ~y=a|(x+2)(x-1)^2|~. At 0 this gives ~2a=4~, so ~a=2~.",
  "At −1 the height is ~2|1(-2)^2|=8~.");

section("Fold a sine or cosine cycle",undefined,11,[11,12,14,16],
  "Mark zeros, peaks and troughs for one complete turn. The negative arches reflect in the horizontal axis. The period is the smallest positive shift that repeats the whole graph. Use degrees unless radians are specified.",
  ["Half a cycle is enough","For ~y=|4\\sin 3x|~, the signed period is ~120^\\circ~. A shift of ~60^\\circ~ changes the sign and leaves the magnitude unchanged. The first five key points have inputs 0°, 30°, 60°, 90° and 120° and heights 0, 4, 0, 4 and 0."]);
ask("From trough to peak","Sketch ~y=|2\\sin x|~ over one turn. Give the height at ~270^\\circ~ and then the smallest positive period in degrees.",wave,start(0,2,1,270,0,1),[2,180],
  "A half-turn changes the sign of sine.","At 270° the signed height is −2. It reflects to 2.",
  "The graph repeats after 180°. Its consecutive zeros at 0° and 180° confirm the period.","ordered");
ask("Do the ends count?","How many distinct zeros does ~y=|3\\cos 2x|~ have for ~0^\\circ\\leq x\\leq360^\\circ~?",wave,start(1,3,2,45,0,2),4,
  "List the angles where cosine is zero before dividing by 2.","The inner angle runs from 0° to 720°. Its zeros are at 90°, 270°, 450° and 630°.",
  "The inputs are 45°, 135°, 225° and 315°. Neither endpoint is a zero.");
ask("Mark every arch","For ~y=|\\sin 2x|~, enter all inputs in degrees where the height is 1 on ~0^\\circ\\leq x\\leq360^\\circ~.",wave,start(0,1,2,135,0,1),[45,135,225,315],
  "Both signs of the original extreme value work.","The signed sine reaches 1 or −1 when ~2x~ is an odd multiple of 90°.",
  "Divide 90°, 270°, 450° and 630° by 2. This gives four peaks.");
ask("Read a radian scale","Find the smallest positive period of ~y=|2\\cos 3x|~ in radians.",wave,start(1,2,3,60,1,2),"~\\pi/3~",
  "Cosine changes sign when its input increases by π.","The signed period is ~2\\pi/3~. Folding identifies opposite heights.",
  "Successive zeros are at ~\\pi/6~ and ~\\pi/2~. Their separation is ~\\pi/3~.",
  ["~2\\pi/3~","~\\pi/6~","~\\pi/3~"]);
ask("An inclusive interval","How many points on ~y=|3\\sin 3x|~ have height zero on the closed interval ~[0,2\\pi]~?",wave,start(0,3,3,180,1,1),7,
  "Write the zeros as integer multiples of a fixed step.","The zeros satisfy ~3x=n\\pi~. The allowed integers n run from 0 to 6.",
  "Include the first and last points. There are seven zeros.");
ask("A first peak and a first zero","For ~y=|2\\cos 2x|~, enter the first strictly positive input giving a peak and then the first positive zero, in degrees.",wave,start(1,2,2,90,0,1),[90,45],
  "The peak at zero input is excluded.","Cosine first reaches −1 at 180° and zero at 90°. Each inner angle is twice x.",
  "The first positive peak occurs at 90° and the first zero at 45°.","ordered");

section("Shift before folding",undefined,11,[17,18,20,21],
  "Compare heights half a turn apart. If they differ after folding, a half-turn cannot be a period. Find the zeros of the shifted curve first. A curve that stays strictly above the axis is unchanged.",
  ["Two arches of different heights","For ~y=|4\\cos x-2|~, the original heights at 0° and 180° are 2 and −6. The folded heights are 2 and 6. The highest peak occurs once per turn, so the period is 360°. The two zeros are at 60° and 300°."]);
ask("A shift changes the pattern","Sketch ~y=|2\\sin x+1|~. Give its heights at 90° and 270°, in order.",shift,start(0,1,270,0,1),[3,1],
  "Add 1 before taking the modulus.","The two signed heights are ~2(1)+1=3~ and ~2(-1)+1=-1~.",
  "Folding gives heights 3 and 1. The arches have different heights.","ordered");
ask("Test a suggested period","A learner claims that ~y=|2\\cos x-1|~ has period 180°. Which observation disproves this?",shift,start(1,-1,180,0,1),"The heights at 0° and 180° are 1 and 3.",
  "Compare two inputs exactly 180° apart.","The output at zero is ~|2-1|=1~. At 180° it is ~|-2-1|=3~.",
  "The unequal heights disprove a half-turn period. The maximum occurs once per turn.",
  ["Both 60° and 300° are zeros.","The heights at 0° and 180° are 1 and 3.","The graph has no negative heights."]);
ask("Find two points on the axis","Find all zeros of ~y=|2\\sin x-1|~ in degrees from 0° to 360° inclusive.",shift,start(0,-1,30,0,1),[30,150],
  "Set the entire inner expression to zero.","The equation ~2\\sin x-1=0~ gives ~\\sin x=1/2~.",
  "The angles are 30° and 150°. Negative sine values cannot give zero here.");
ask("A wave entirely below the axis","Give the minimum and maximum of ~y=|2\\cos x-3|~ in this order.",shift,start(1,-3,180,0,1),[1,5],
  "Find the signed range first.","Since ~-1\\leq\\cos x\\leq1~, the signed height ranges from −5 to −1.",
  "Every point reflects. The smallest new height is 1 and the largest is 5.","ordered");
ask("A single gentle touch","For ~y=|2\\sin x+2|~, enter the input of the only zero in the first turn in degrees and then the number of sharp corners there.",shift,start(0,2,270,0,1),[270,0],
  "Can this signed wave ever have a negative height?","A zero requires ~\\sin x=-1~, giving 270°. The whole signed curve lies on or above the axis.",
  "The curve already touches smoothly. There are zero sharp corners.","ordered");

section("Find the equation of a folded wave",undefined,11,[22,23,27],
  "For a folded sine or cosine with no shifts, read the peak height A and the gap T between neighbouring zeros. In degrees the positive input multiplier is ~180/T~. Test zero input to distinguish sine from cosine.",
  ["Start with a peak","The highest point of an unshifted folded wave is 5, reached at 0°. Consecutive zeros occur at 22.5° and 67.5°. The gap is 45°, giving multiplier ~180/45=4~. The graph is ~y=|5\\cos 4x|~."]);
ask("From zero spacing to a rule","A graph ~y=|a\\sin bx|~ has consecutive zeros at 0° and 90° and highest point 3. Find positive a and b in order.",fit,start(0,0,1,1,0),[3,2],
  "The graph has one arch between the two zeros.","The tallest point gives ~a=3~. The gap of 90° is the folded period.",
  "Thus ~b=180/90=2~. Check that 45° gives height 3.","ordered");
ask("Choose the wave from its sketch","An unshifted folded wave starts at its greatest height 2. Its first two positive zeros are at 30° and 90°. Which expression belongs inside the modulus?",fit,start(1,0,2,1,0),"~2\\cos 3x~",
  "A sine curve without shifts would start at zero.","A peak at zero input indicates cosine. The zero gap is ~90^\\circ-30^\\circ=60^\\circ~.",
  "The multiplier is ~180/60=3~. The two zeros correspond to inner angles of 90° and 270°.",
  ["~2\\sin 3x~","~2\\cos 6x~","~2\\cos 3x~"]);
ask("One sketch, two signs","An unshifted folded sine curve starts at zero, peaks at 2 and has its next zero at 180°. Select all possible inner functions.",fit,start(2,1,2,2,0),"~2\\sin x~|~-2\\sin x~",
  "Use the first gap, then consider opposite signs.","The positive input multiplier is 1. The maximum fixes the magnitude of the outer coefficient at 2.",
  "Both signs give the same graph. Doubling the input multiplier would create an earlier zero.",
  ["~2\\sin x~","~2\\cos x~","~-2\\sin x~","~2\\sin 2x~"]);
ask("Use a first zero in radians","A graph ~y=|a\\cos bx|~ with positive parameters has y-intercept 3 and first positive zero ~\\pi/2~. Give a and b in order.",fit,start(3,1,1,3,1),[3,1],
  "The first zero of cosine occurs when its input is π divided by 2.","At zero input the height is a, so ~a=3~. At the first zero ~b(\\pi/2)=\\pi/2~.",
  "Therefore ~b=1~. One full folded period is π.","ordered");
ask("Count the arches","The graph of ~y=|\\sin bx|~ with ~b>0~ completes six whole arches between 0° and 360°, with zeros at both ends. Find b.",fit,start(4,0,1,2,0),3,
  "One whole arch spans two consecutive zeros.","Each arch spans ~360^\\circ/6=60^\\circ~.",
  "The inner angle must increase by 180° in this interval. Thus ~b=180/60=3~.");
ask("Predict an unseen peak","The graph ~y=|a\\cos bx|~ with positive parameters starts at 1 and has its first zero at 45°. Find its first peak input strictly greater than 100°, in degrees.",fit,start(5,1,2,1,0),180,
  "The first zero is halfway from one peak to the next.","The first positive zero gives ~45b=90~, so ~b=2~. The peak spacing is 90°.",
  "The first three peaks occur at 0°, 90° and 180°. Only the last is beyond 100°.");

section("Exit check",undefined,7,[28,29,30],
  "Use zeros and a further point to recover a cubic. Check for a vertical shift before using a half-period. Verify your final wave at both a zero and a peak.",
  ["Check more than the height","Both ~|3\\sin x|~ and ~|3\\sin 2x|~ reach 3. At 90° they give 3 and 0. A single maximum height cannot determine the frequency."]);
ask("Exit · recover and test","A folded cubic has a smooth zero at −1 and a sharp zero at 2. Its y-intercept is 6. Find the height at 1.",recover,start(2,3,1,0),12,
  "Use the squared factor at −1.","The graph is ~y=a|(x+1)^2(x-2)|~. The intercept gives ~2a=6~, so ~a=3~.",
  "At 1 the height is ~3|2^2(-1)|=12~.");
ask("Exit · compare before and after","For ~y=|2\\sin x-1|~, select all true statements.",shift,start(0,-1,270,0,1),"Its maximum is 3.|Its period is 360°.|It has two zeros per turn.",
  "Compare 90° with 270°. Then solve the zero equation.","The heights there are 1 and 3. The highest point occurs just once each turn, so the period is 360°.",
  "The zeros satisfy ~\\sin x=1/2~, giving 30° and 150° in one turn.",
  ["Its maximum is 3.","Its period is 180°.","Its period is 360°.","It has two zeros per turn."]);
ask("Exit · both wave parameters","A graph ~y=|a\\sin bx|~ with positive parameters has its first peak to the right of the origin at ~\\pi/4~ and the height there is 3. Enter a and b.",fit,start(0,1,1,3,1),[3,2],
  "The first peak occurs when the inner angle reaches π divided by 2.","The height fixes ~a=3~. At the first positive peak ~b\\pi/4=\\pi/2~.",
  "This gives ~b=2~. As a check, the next zero after the origin is at ~\\pi/2~.","ordered");

export const amModulusWavesDeck=assemble(additionalLessons[74],groups,cards,{model:cubic,seed:start(1,0,-2.5,1)},{
  hook:"A cubic crosses the horizontal axis. Must its modulus have a sharp corner there? What if the crossing is flat?",
  objective:"Sketch the modulus of cubic, sine and cosine functions and use graph features to recover their equations.",
  success:"I can use root behaviour, zeros, heights and periods to draw the graph, test a proposed rule and explain when folding halves the period.",
  codes:"0606 · 1.4b · Cubic and trigonometric modulus graphs",
  homework:"A folded cubic touches smoothly at 2, has a corner at −1 and contains ~(0,8)~. Find an equation. Sketch ~y=|2\\cos x+1|~ for one turn and mark all zeros. Recover ~y=|a\\sin bx|~ with positive parameters given that the first peak to the right of the origin has coordinates ~(15^\\circ,4)~.",
  examples,notes:[
    ["Cubic","Use the multiplicity of each factor. Both ends of the folded graph rise."],
    ["Flat crossing","A triple root gives a flat minimum after folding."],
    ["Unshifted wave","A half-cycle sign change becomes a repeated arch."],
    ["Shifted wave","Check the sign after adding the shift. Compare opposite extremes."],
    ["Recovery","Read the maximum and zero spacing, then check the height at zero input."]
  ]
});
