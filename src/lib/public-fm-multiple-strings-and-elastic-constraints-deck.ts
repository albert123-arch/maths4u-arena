import {advancedLessons} from "./public-advanced-lessons";
import type {FMConstraintsModel} from "./public-fm-multiple-strings-and-elastic-constraints-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMConstraintsModel>();
const a="fmConstraintsResolve",b="fmConstraintsSlack",c="fmConstraintsRead",d="fmConstraintsDisc",e="fmConstraintsOrbit";
const start=(...v:number[])=>[...v,0];

section("Two strings, one orbit",undefined,10,[1,2,4],
  "A particle travels in a horizontal circle of radius r between the levels of two fixed pins on the vertical axis. Let the top pin be h above the orbit and the bottom pin k below. With string lengths L and D, ~L^2=r^2+h^2~ and ~D^2=r^2+k^2~. Both tensions pull inwards. Only the upper pull acts upwards. Take ~g=10~ metres per second squared and use ~u=\\omega^2~.",
  ["Draw separate triangles","For radius 4 m and pin offsets 3 m above and 7.5 m below, the lengths are ~L=5~ m and ~D=8.5~ m. The top pull has inward and upward fractions ~4/5~ and ~3/5~. The bottom pull has inward and downward fractions ~8/17~ and ~15/17~. The differing angles rule out a common component fraction."]);
ask("Check a direction","A rotating particle lies between the levels of two pins on the vertical axis. In which directions does a taut string from the particle to the lower pin pull it?",
  a,start(0,0,0),"Inwards and down","Follow the string from the particle to the pin.",
  "The lower pin lies closer to the axis and below the particle.",
  "The pull therefore acts inwards and downwards.",["Inwards and up","Inwards and down","Outwards and down"]);
ask("Resolve a known pull","A particle is 3 m from the axis and 4 m below the top pin. Its top string has tension 25 N. Give the inward and upward components in N.",
  a,start(4,0,0),[15,20],"The string is the hypotenuse.",
  "Its length is 5 m. The inward component is ~25(3/5)=15~ N.",
  "The upward component is ~25(4/5)=20~ N.","ordered");
ask("Subtract the vertical pulls","Two strings each have length 5 m and radius 3 m. Their pins are 4 m above and below the particle. A 2 kg particle has lower tension 12.5 N. Use ~g=10~. Find the upper tension in N.",
  a,start(5,0,1),"75/2","The lower string adds to the downward force.",
  "Vertical balance gives ~4T/5=20+12.5(4/5)=30~.",
  "Thus ~T=37.5~ N.");
ask("Combine horizontal pulls","Two strings from one orbiting particle have tensions 30 N and 10 N. Each makes an angle with the vertical whose sine is 3/5. Find the radial resultant in N.",
  a,start(8,0,0),24,"Both horizontal components point towards the axis.",
  "The two inward forces are ~30(3/5)=18~ N and ~10(3/5)=6~ N.",
  "Their sum is 24 N. The vertical components have opposite signs.");
ask("Unequal lower string","A particle at radius 3 m lies 8 m above the lower pin. Its lower tension is ~2\\sqrt{73}~ N. Find the downward component in N.",
  a,start(10,1,0),16,"Determine the length of that particular string.",
  "By Pythagoras ~D=\\sqrt{3^2+8^2}=\\sqrt{73}~ m.",
  "The downward component is ~2\\sqrt{73}(8/\\sqrt{73})=16~ N.");

section("Test when a string loses tension",undefined,10,[6,7,9,10],
  "Write ~A=T_1/L~ and ~B=T_2/D~ for the tension per unit length of each straight string. Vertical balance gives ~hA-kB=mg~. Radial resolution gives ~rA+rB=mru~, hence ~A+B=mu~ for ~r>0~. Solving gives ~B=m(hu-g)/(h+k)~. Positive lower tension needs ~u>g/h~. Zero marks the boundary. A negative trial value invalidates the assumed two-taut-string geometry.",
  ["A fast and a slow trial","Take ~h=2~ m, ~k=3~ m and ~m=1.5~ kg. With ~u=7~, ~B=1.5(14-10)/5=1.2~ N/m and ~A=10.5-1.2=9.3~ N/m. At ~u=4~, ~B=-0.6~ N/m. A string cannot push. A new geometry with one slack string needs a new calculation."]);
ask("Reject a trial","An equilibrium calculation for two taut strings gives a lower tension of −3 N. What is justified?",
  b,start(0,0,0),"The assumed configuration is impossible","A flexible string can pull only.",
  "The computed sign would require the string to push the particle away from the pin.",
  "Reject the two-taut-string model and reconsider the geometry before solving for any other motion.",["The string pushes with 3 N","Use 3 N as a pull","The assumed configuration is impossible"]);
ask("Locate zero lower tension","A particle follows a horizontal circle 2.5 m below the upper pin and above the lower pin. With ~g=10~, find the value of ~\\omega^2~ at which the lower string is just about to go slack.",
  b,start(4,0,0),4,"Set ~B=0~.",
  "Then ~hA=mg~ and ~A=m\\omega^2~.",
  "Therefore ~\\omega^2=10/2.5=4~.");
ask("Raise the upper pin","A particle is 5 m below the upper pin and 4 m above the lower pin. With ~g=10~, find the squared angular speed at the lower-string boundary.",
  b,start(2,1,1),2,"The lower offset drops out when its tension vanishes.",
  "~5m\\omega^2=10m~ at the boundary.",
  "Dividing by ~5m~ gives ~\\omega^2=2~.");
ask("Recover the lower pull","A 1 kg particle has radius 3 m, upper offset 5 m and lower offset 4 m. With ~g=10~ and ~u=5~, find the lower tension in N.",
  b,start(5,1,1),"25/3","Multiply B by the lower length.",
  "~B=(5(5)-10)/(5+4)=5/3~ N/m. The lower length is ~\\sqrt{9+16}=5~ m.",
  "~T_2=5(5/3)=25/3~ N, a possible pull.");
ask("Solve the two equations","With upper offset 2.5 m and lower offset 4 m, a 1 kg particle rotates at ~u=8~. Use ~g=10~. Give ~A=T_1/L~ and ~B=T_2/D~ in N/m.",
  b,start(8,0,1),["84/13","20/13"],"Use ~A+B=8~ with the vertical equation.",
  "~2.5A-4B=10~ gives ~B=(20-10)/6.5=20/13~.",
  "~A=8-20/13=84/13~. Both are positive.","ordered");

section("Read one tension and infer the speed",undefined,11,[11,12,14,15],
  "A measured pull determines its component fractions once the geometry is known. For a lower tension reading, calculate ~B=T_2/D~ first and then ~A=(mg+kB)/h~. This gives ~u=(A+B)/m~. Check by reconstructing the forces in newtons. The sum of the radial components equals ~mru~.",
  ["A lower force sensor","With ~m=2~ kg, ~h=4~ m, ~k=3~ m and ~r=4~ m, the lower length is 5 m. A reading of 15 N gives ~B=3~ N/m, ~A=(20+9)/4=29/4~ N/m and ~u=(29/4+3)/2=41/8~. The radial resultant is ~4(29/4+3)=41~ N."]);
ask("A zero reading","A 1 kg particle orbits 4 m below the upper pin at radius 3 m. At the boundary the lower gauge reads zero. With ~g=10~, find the upper tension in N.",
  c,start(0,0,0),"25/2","Only the upper tension supports the weight.",
  "The upper length is 5 m and ~4T_1/5=10~.",
  "Hence ~T_1=25/2~ N. The upper pull still has an inward component.");
ask("Convert a reading","A lower pin is 3 m below an orbit of radius 4 m. The lower tension is 10 N. Find the inward and downward components in N.",
  c,start(5,1,0),[8,6],"The lower length is 5 m.",
  "The inward component is ~10(4/5)=8~ N.",
  "The downward component is ~10(3/5)=6~ N.","ordered");
ask("Reconstruct the angular speed","A 2 kg particle has radius 4 m, upper offset 4 m and lower offset 3 m. The lower tension is 10 N. Use ~g=10~. Find the squared angular speed.",
  c,start(5,1,1),"17/4","Divide each tension by its length.",
  "~B=10/5=2~ and ~A=(20+3(2))/4=13/2~ in N/m.",
  "~u=(13/2+2)/2=17/4~.");
ask("Upper force from a lower sensor","A 1 kg particle is 4 m below the upper pin and 3 m above the lower pin at radius 4 m. With ~g=10~, a lower sensor reads 20 N. Find A, the upper tension divided by the upper length, in N/m.",
  c,start(10,1,0),"11/2","Use vertical balance after computing the lower vertical force.",
  "~B=20/5=4~ N/m, so the lower pull adds 12 N downwards.",
  "~4A=10+12=22~ gives ~A=11/2~ N/m.");
ask("Reconstruct a mass","The measured tension per unit length is 8 N/m above and 4 N/m below an orbit. The upper pin is 4 m above and lower pin 3 m below. With ~g=10~, find the mass in kg and squared angular speed.",
  c,start(8,0,0),[2,6],"Use vertical force first.",
  "~mg=4(8)-3(4)=20~ N gives ~m=2~ kg.",
  "Then ~2u=8+4=12~ gives ~u=6~.","ordered");

section("An elastic string on a smooth table",undefined,10,[16,17,19],
  "A particle on a smooth horizontal table is attached to the centre by a light elastic string of natural length a and modulus ~\\lambda~. For stretched length L, Hooke's law gives ~T=\\lambda(L-a)/a~. The actual radius is L. Hence ~mL\\omega^2=\\lambda(L-a)/a~. Solving for length gives ~L=\\lambda a/(\\lambda-ma\\omega^2)~. A finite stretched orbit needs a positive denominator and ~L>a~.",
  ["From rate to extension","A 1 kg particle is attached to an elastic string with ~a=1.5~ m and modulus 30 N. At ~\\omega=2~ rad per second, ~L=45/(30-6)=15/8~ m. Extension is ~3/8~ m. The tension is ~30(3/8)/1.5=7.5~ N, agreeing with ~mL\\omega^2=(15/8)(4)~."]);
ask("Natural length","A light elastic string of natural length 2 m lies straight on a smooth horizontal table with actual length 2 m. It supplies the only possible inward force. What is its tension in N?",
  d,start(0,0,0),0,"Check the extension.",
  "Extension is ~2-2=0~.",
  "Hooke's law gives zero tension. It cannot supply a non-zero circular acceleration in this state.");
ask("Stretch by a metre","A string of natural length 2 m and modulus 20 N is stretched to 3 m. Find its tension in N.",
  d,start(8,0,0),10,"Use extension divided by natural length.",
  "The extension is 1 m, so ~T=20(1/2)~.",
  "The tension is 10 N.");
ask("Use the actual radius","A 2 kg particle turns on a smooth table with a radial elastic string of natural length 2 m and modulus 40 N stretched to 3 m. Find the squared angular speed.",
  d,start(8,1,1),"10/3","The radius is 3 m and the extension is 1 m.",
  "~T=40(1)/2=20~ N. The radial force equation is ~2(3)u=20~.",
  "Hence ~u=10/3~. Using a radius of 1 m would triple the answer.");
ask("Recover a modulus","A 1 kg particle follows a circle of radius 4 m on a smooth table with angular speed 2 rad per second. A radial elastic string of natural length 2 m provides the force. Find its modulus in N.",
  d,start(16,0,0),16,"Find the force required at radius 4 m.",
  "~T=1(4)(4)=16~ N. The extension is 2 m.",
  "~16=\\lambda(2/2)~, so ~\\lambda=16~ N.");
ask("A forbidden denominator","A 2 kg particle turns on a smooth table using only a radial elastic string of natural length 2 m and modulus 40 N. At what positive value of ~\\omega^2~ does the equation for finite L first have zero denominator?",
  d,start(12,1,1),10,"Set ~\\lambda-ma\\omega^2=0~.",
  "~40-2(2)u=0~ gives ~u=10~.",
  "At this boundary the rearranged equation would require ~0L=80~, impossible for finite L.");

section("Suspend an elastic pendulum",undefined,12,[21,22,24,26],
  "A stretched string of actual length L supports a conical pendulum. For a non-zero circle, ~T=mL\\omega^2~ and ~d=mgL/T~. Use the elastic law for T and check ~T>mg~. Equality gives a vertical string with no orbit radius. When ~T<mg~ the proposed length cannot even support the weight. The horizontal radius is ~\\sqrt{L^2-d^2}~.",
  ["An elastic cone","A 1 kg bob hangs on a string of natural length 2 m and modulus 25 N stretched to 4 m. Its tension is 25 N. Then ~\\omega^2=25/4~, ~d=10(4)/25=8/5~ m and ~r=\\sqrt{16-64/25}=4\\sqrt{21}/5~ m. The vertical check ~25(8/5)/4=10~ N confirms the geometry."]);
ask("Check the borderline","A 1 kg bob is suspended by a string of natural length 2 m, actual length 3 m and modulus 20 N. With ~g=10~, what motion is consistent with this stretched length and steady height?",
  e,start(0,0,0),"Vertical equilibrium only","Compare tension with weight.",
  "~T=20(1)/2=10~ N, equal to the weight.",
  "The whole pull must act vertically, leaving no inward component for a circle.",["Vertical equilibrium only","Any horizontal orbit","A circle of radius 3 m"]);
ask("Compute a drop","A 1 kg elastic pendulum has actual length 4 m, natural length 2 m and modulus 20 N. Use ~g=10~. Find the drop from pivot to orbit in metres.",
  e,start(8,0,0),2,"Calculate T before solving vertical balance.",
  "~T=20(4-2)/2=20~ N.",
  "~20d/4=10~ gives ~d=2~ m, less than the actual length.");
ask("Find radius squared","A 2 kg bob moves steadily on a string of natural length 2 m, modulus 40 N and stretched length 4 m. With ~g=10~, find the squared orbit radius in square metres.",
  e,start(8,1,1),12,"Use the drop given by the vertical component of tension.",
  "~T=40~ N, so ~d=20(4)/40=2~ m.",
  "~r^2=4^2-2^2=12~ square metres.");
ask("Rate from the elastic law","A 1 kg bob forms a conical pendulum of actual length 3.5 m. The string has natural length 2 m and modulus 40 N. Use ~g=10~. Find ~\\omega^2~.",
  e,start(4,1,0),"60/7","Use ~T=mL\\omega^2~ after checking the tension.",
  "~T=40(1.5)/2=30~ N, greater than 10 N.",
  "~u=30/3.5=60/7~.");
ask("A maximum mass boundary","A pendulum string of natural length 2 m and modulus 20 N has actual length 5 m. With ~g=10~, a non-zero circle requires ~m<M~. Find M in kg.",
  e,start(16,0,1),3,"Strictly more than the weight is needed.",
  "~T=20(5-2)/2=30~ N.",
  "~30>10m~ gives ~m<3~ kg. At equality the string would have to be vertical.");
ask("Choose the first possible length","A 2 kg bob uses a string of natural length 2 m and modulus 40 N. The actual length can be set in steps of 0.25 m. Use ~g=10~. Find the smallest setting in metres permitting a non-zero horizontal circle.",
  e,start(12,1,1),"13/4","Solve the strict tension inequality before choosing a step.",
  "~40(L-2)/2>20~ gives ~L>3~ m.",
  "The first quarter-metre setting above 3 m is 3.25 m.");
ask("Recover the natural length","A 1 kg bob has stretched length 4 m, squared angular speed 5 and a string of modulus 20 N. Find the natural length in metres for this conical pendulum.",
  e,start(8,0,0),2,"Use the radial equation to find tension.",
  "~T=1(4)(5)=20~ N and ~20=20(4-a)/a~.",
  "~a=4-a~ gives ~a=2~ m. With ~g=10~ the pull exceeds the weight.");

section("Exit · reject misleading lengths",undefined,7,[28,29,30],
  "Check that the assumed forces are pulls, the vertical and radial equations use the correct signs, and each radius is measured from the axis. A zero tension is a boundary condition. If a constraint stops acting the geometric relationships may change.",
  ["A rejected stretched length","A 2 kg bob is attached to a string with natural length 3 m and modulus 24 N. A proposed length of 5 m gives ~T=24(2)/3=16~ N. Since the weight is 20 N, the putative drop ~20(5)/16=6.25~ m exceeds the string length. A steady horizontal orbit is impossible at this length."]);
ask("Exit · change a lower pin","A particle moves 5 m below an upper pin and 4 m above a lower pin. The lower pin is moved so the new lower offset is 2 m. The lengths are adjusted to preserve the orbit radius and upper offset. With ~g=10~, find the new squared speed parameter ~u=\\omega^2~ at zero lower tension.",
  b,start(6,1,1),2,"The boundary depends on the upper offset.",
  "At zero lower tension ~hA=mg~ and ~A=mu~.",
  "Hence ~u=10/5=2~ regardless of the new lower offset.");
ask("Exit · invert the stretch","A 1 kg particle moves on a smooth table with a radial elastic string of natural length 2 m and modulus 20 N. Its squared angular speed is 4. Find the actual length in metres.",
  d,start(8,0,0),"10/3","Solve the elastic and radial equations together.",
  "~4L=20(L-2)/2~ gives ~6L=20~.",
  "Thus ~L=10/3~ m, exceeding the natural length.");
ask("Exit · inverse elastic data","A 1 kg bob moves steadily with an actual string length 5 m and drop 3 m. The string has natural length 2 m. Take ~g=10~. Find the modulus in N.",
  e,start(8,1,0),"100/9","Recover T from its vertical component.",
  "~3T/5=10~ gives ~T=50/3~ N. The extension is 3 m.",
  "~\\lambda=Ta/(L-a)=(50/3)(2/3)=100/9~ N.");

export const fmConstraintsDeck=assemble(advancedLessons.find(l=>l.id==="fmConstraints")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A calculation gives a perfectly real speed and a negative tension. Which assumption has failed?",
  objective:"Resolve two unequal string tensions and use the actual stretched length in circular motion with an elastic constraint.",
  success:"I can test a slackening threshold, recover speed from a gauge and reject an elastic orbit with impossible geometry.",
  codes:"9231 Further Mechanics · Circular motion · 3.3 · Hooke’s law link §3.4",
  homework:"A 2 kg particle moves in a horizontal circle of radius 4 m. Pins on the axis are 3 m above and 3 m below. With g = 10 metres per second squared and squared angular speed 5, find both tensions. Find the squared angular speed when the lower tension is zero. Replace the two strings by a single upper elastic string of natural length 4 m and determine the modulus for the same geometry at that boundary.",
  examples,notes:[
    ["Directions","Both taut strings pull inward but their vertical components oppose each other."],
    ["Components","Divide each tension by its own length before combining the equations."],
    ["Slackening","A negative tension rules out the assumed configuration."],
    ["Elasticity","Extension determines tension through the modulus and natural length."],
    ["Geometry","The stretched length is the slant of a conical pendulum and its horizontal projection is the radius."]
  ]
});
