import {advancedLessons} from "./public-advanced-lessons";
import type {FMAngularModel} from "./public-fm-angular-speed-and-radial-acceleration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMAngularModel>();
const a="fmAngularArc",b="fmAngularClock",c="fmAngularPair",d="fmAngularDirection",e="fmAngularForce";
const start=(...v:number[])=>[...v,0];

section("Follow a mark around a circle",undefined,10,[1,2,4],
  "One complete turn sweeps ~2\\pi~ radians. For a radius r and a positive angle swept ~\\theta~ in radians, the distance along the arc is ~s=r\\theta~. The straight chord measures displacement magnitude. At uniform angular speed ~\\omega~ the angle swept in time t is ~\\omega t~. Angular speed is non-negative even if a signed angular coordinate decreases.",
  ["A sensor returns home","A sensor on a ring of radius 1.2 m travels through one and a quarter turns in 5 s at uniform speed. The angle swept is ~5\\pi/2~ rad and the arc length is ~1.2(5\\pi/2)=3\\pi~ m. Its final position is a quarter turn from its start, so the displacement magnitude is ~1.2\\sqrt2~ m. The angular speed is ~\\pi/2~ rad per second."]);
ask("Choose the unit","In ~s=r\\theta~, s and r are both measured in metres. In what unit must the numerical angle be entered?",
  a,start(0,0,0),"Radians","Test one complete turn.",
  "A full circumference is ~2\\pi r~, so the numerical angle for a turn must be ~2\\pi~.",
  "Radians give exactly that measure.",["Degrees","Radians","Revolutions"]);
ask("Travel along a rim","A mark on a circle of radius 2 m sweeps 1.75 radians. Find the distance it travels in metres.",
  a,start(3,0,0),"7/2","Use the arc, not the chord.",
  "~s=2(1.75)~.",
  "The mark travels 3.5 m.");
ask("Sweep in radians","A point on a 4 m radius circle travels 9 m along the circumference without reversing. Find the angle swept in radians.",
  a,start(4,1,0),"9/4","Divide distance by radius.",
  "Rearranging gives ~\\theta=s/r~.",
  "Hence the angle swept is ~9/4~ radians.");
ask("Half a turn backwards","A mark moves clockwise through half a turn on a circle of radius 4 m. Find the magnitude of its displacement in metres.",
  a,start(8,1,1),8,"Join the endpoints by a straight line.",
  "The points are opposite ends of a diameter.",
  "Their separation is ~2(4)=8~ m. The arc length would be ~4\\pi~ m.");
ask("Count accumulated distance","A point of radius 2 m makes three complete clockwise turns. Give the coefficient of ~\\pi~ in its distance in metres, followed by its displacement magnitude in metres.",
  a,start(16,0,1),[12,0],"Each full revolution contributes a circumference.",
  "Distance is ~3(2\\pi)(2)=12\\pi~ m.",
  "The final position is the starting point, so displacement is zero.","ordered");

section("Read a rotation clock",undefined,10,[6,7,9,10],
  "Frequency f is the number of complete turns per second, measured in hertz. The period P is seconds per turn. Thus ~P=1/f~ and ~\\omega=2\\pi f=2\\pi/P~. A motor rated at n revolutions per minute has ~f=n/60~. Check that doubling the rotation rate halves the period.",
  ["A rotating drum","A drum runs at 150 revolutions per minute. In one second it makes ~150/60=5/2~ turns. Its period is ~2/5~ s and angular speed ~5\\pi~ rad per second. In 0.7 s the drum turns ~7/4~ times. Its final orientation alone would hide one whole turn."]);
ask("Read the motor label","A disc rotates steadily at 30 revolutions per minute. Give its frequency in hertz and period in seconds, in that order.",
  b,start(0,0,0),["1/2",2],"Divide by 60 before taking the reciprocal.",
  "~f=30/60=1/2~ Hz.",
  "~P=1/f=2~ s.","ordered");
ask("Express angular speed","A rotor turns at 60 revolutions per minute. If its angular speed is ~k\\pi~ rad per second, find k.",
  b,start(8,1,0),2,"Convert turns per minute into turns per second.",
  "The rotor turns once per second.",
  "One turn sweeps ~2\\pi~ radians, so ~k=2~.");
ask("Recover revolutions per minute","A circular scanner has period 0.24 s. How many turns does it complete in one minute at this rate?",
  b,start(4,0,1),250,"There are 60 seconds in a minute.",
  "~n=60/P=60/0.24~.",
  "The scanner makes 250 turns per minute.");
ask("A partial observation","A mark sweeps ~9\\pi~ radians in 3 s with constant angular speed. Give its frequency in hertz and period in seconds.",
  b,start(12,1,1),["3/2","2/3"],"Count turns in the observed interval.",
  "There are ~9\\pi/(2\\pi)=9/2~ turns in 3 s.",
  "~f=3/2~ Hz and ~P=2/3~ s.","ordered");
ask("Two visits to a detector","A narrow detector sees the same single mark pass 17 times, including the first and last detections. Exactly 8 s separate those two detections. Find the period in seconds.",
  b,start(16,1,1),"1/2","Count the gaps between the readings.",
  "Seventeen visits enclose 16 complete turns.",
  "The period is ~8/16=1/2~ s.");

section("Connect linear and angular speed",undefined,11,[11,12,14,15],
  "Dividing ~s=r\\omega t~ by t gives the linear speed ~v=r\\omega~ in metres per second. Every point fixed on a rigid wheel completes one turn in the same time. A point twice as far from its axis travels twice as fast. On separate wheels with a common belt and no slip it is the rim speed that agrees.",
  ["Couple two wheels","A belt runs without slipping on wheels of radii 0.3 m and 0.5 m. The smaller wheel has angular speed 20 rad per second. Its rim speed is ~0.3(20)=6~ m/s. The larger wheel therefore has angular speed ~6/0.5=12~ rad per second. The periods differ even though the rim speeds agree."]);
ask("Compare marks on one wheel","A rigid wheel turns about a fixed axis. Which quantity is shared by two marks at different non-zero radii?",
  c,start(0,0,0),"Angular speed","Use the fact that neither mark moves relative to the wheel.",
  "In the same time the two radii turn through the same angle.",
  "Hence the angular speeds agree. The linear speeds are proportional to the radii.",["Linear speed","Arc length in one turn","Angular speed"]);
ask("Measure two speeds","Two marks have radii 1 m and 2 m on a rigid wheel turning at 3 rad per second. Give their linear speeds in m/s, inner first.",
  c,start(4,0,0),[3,6],"Multiply each radius by the common angular speed.",
  "The inner speed is ~1(3)=3~ m/s.",
  "The outer speed is ~2(3)=6~ m/s.","ordered");
ask("An unknown radius","A mark fixed to a wheel travels at 15 m/s when the angular speed is 6 rad per second. Find the radius of its path in metres.",
  c,start(8,1,1),"5/2","Rearrange the speed relation for r.",
  "~r=v/\\omega=15/6~.",
  "The radius is ~5/2~ m.");
ask("A belt drive","A belt runs without slip on two pulleys of radii 12 cm and 30 cm. The first rotates at 25 rad per second. Find the angular speed of the second in rad per second.",
  c,start(12,0,1),10,"Equate the linear rim speeds, using consistent lengths.",
  "~0.12(25)=0.30\\omega~.",
  "The belt speed is 3 m/s and ~\\omega=10~ rad per second.");
ask("Use a speed difference","Marks 0.4 m apart on the same radius of a rotating disc differ in linear speed by 2.8 m/s. Find the angular speed in rad per second.",
  c,start(16,1,0),7,"Subtract two equations of the form ~v=r\\omega~.",
  "~2.8=(r_2-r_1)\\omega=0.4\\omega~.",
  "Thus ~\\omega=7~ rad per second.");

section("Velocity turns even at constant speed",undefined,10,[16,17,19],
  "In uniform circular motion the velocity is tangent and the acceleration is directed towards the centre. The radial acceleration has magnitude ~a_r=v^2/r=r\\omega^2~. In fixed axes, give each component its own sign. The acceleration can change direction while its magnitude stays constant. The velocity and acceleration are perpendicular at every point.",
  ["A particle travelling clockwise","At the top of a circle of radius 3 m a particle travels clockwise at 6 m/s. With x to the right and y upwards, velocity is ~(6,0)~ m/s. The acceleration magnitude is ~6^2/3=12~ m/s squared and the vector is ~(0,-12)~. Half a turn later both vectors point the opposite way."]);
ask("Start on the right","A particle at the rightmost point of a circle moves anticlockwise at constant speed. With x to the right and y upwards, which directions describe velocity and acceleration respectively?",
  d,start(0,0,0),"Up and left","Identify the tangent and the direction of the centre.",
  "Anticlockwise motion at the rightmost point is upwards.",
  "The centre is to the left, so acceleration points left.",["Up and left","Up and right","Left and up"]);
ask("Inward acceleration","A mark follows a circle of radius 3 m at angular speed 2 rad per second. Find the magnitude of its acceleration in metres per second squared.",
  d,start(4,0,0),12,"Square the angular speed.",
  "~a_r=r\\omega^2=3(2^2)~.",
  "The inward acceleration is 12 metres per second squared.");
ask("A clockwise quarter turn","A particle begins at the rightmost point of a 3 m radius circle. It turns clockwise with angular speed 4 rad per second. Give the x and y components of acceleration after a quarter turn, right and up positive, in metres per second squared.",
  d,start(4,1,1),[0,48],"Locate the particle after the turn before resolving.",
  "The particle is now at the bottom. The centre is vertically above it.",
  "~a_r=3(4^2)=48~, so the vector is ~(0,48)~.","ordered");
ask("Reconstruct the motion","A particle in uniform circular motion has speed 9 m/s and acceleration magnitude 27 metres per second squared. Give the radius in metres and angular speed in rad per second.",
  d,start(8,0,0),[3,3],"Use the linear speed first.",
  "~r=v^2/a_r=81/27=3~ m.",
  "~\\omega=v/r=9/3=3~ rad per second.","ordered");
ask("Velocity change over a half turn","At one point the velocity is ~(0,6)~ m/s. The particle continues at constant speed for half a revolution. Give the components of the change in velocity, final minus initial, in m/s.",
  d,start(12,1,0),[0,-12],"The tangent direction reverses after half a turn.",
  "The final velocity is ~(0,-6)~ m/s.",
  "Subtraction gives ~(0,-6)-(0,6)=(0,-12)~ m/s, although the speed has not changed.","ordered");

section("Which force supplies the acceleration?",undefined,12,[21,22,24,26],
  "Choose inward as positive at the instant being studied. Resolve the actual forces in that direction and use ~\\sum F_{\\rm in}=mv^2/r=mr\\omega^2~. The centripetal force is the name for this resultant. Adding it as an extra force would count the same effect twice. For a horizontal orbit at constant height the vertical forces balance separately.",
  ["Two radial pulls","A 1.5 kg puck moves at 4 m/s on a horizontal circle of radius 2 m. A cord pulls inwards and a device pulls 3 N outwards. Weight and normal balance. The required inward resultant is ~1.5(16)/2=12~ N. Thus ~T-3=12~ and the tension is 15 N."]);
ask("Draw the real forces","A small puck is tied to the fixed centre of a smooth horizontal table and moves in a circle. Which set belongs on its force diagram?",
  e,start(0,0,0),"Weight, normal and tension","Identify physical interactions with the puck.",
  "Earth, the table and the cord exert weight, normal and tension.",
  "Tension already supplies the inward resultant. A fourth force would double count it.",["Weight and tension only","Weight, normal and tension","Weight, normal, tension and a separate inward force"]);
ask("Supply an inward force","A 2 kg particle travels at 6 m/s around a circle of radius 2 m. Find the inward resultant in N.",
  e,start(4,0,0),36,"Multiply the radial acceleration by the mass.",
  "~a_r=6^2/2=18~ metres per second squared.",
  "~F=2(18)=36~ N towards the centre.");
ask("Double radius at fixed speed","A 2 kg particle moves at 6 m/s. Its path radius is changed from 2 m to 4 m without changing the speed. Give the new inward force in N.",
  e,start(8,0,1),18,"Hold v fixed in the radial equation.",
  "~F=2(36)/4=18~ N.",
  "The force halves because the radius doubles at the same speed.");
ask("Balance an outward pull","A 4 kg particle travels at 6 m/s around a horizontal circle of radius 2 m. A spring pulls horizontally outwards with 8 N. A string provides the only inward force. Find its tension in N.",
  e,start(12,1,0),80,"Subtract the outward force from the inward force.",
  "~T-8=4(36)/2=72~.",
  "The tension must be 80 N.");
ask("Match measured data","A particle describes a circle of radius 4 m at 6 m/s. The inward force is 36 N. Find its mass in kg.",
  e,start(8,1,1),4,"Determine the acceleration independently of the force.",
  "The acceleration is ~36/4=9~ metres per second squared.",
  "~m=36/9=4~ kg.");
ask("Compare constraints","A particle moves in a circle. Its radius doubles while angular speed and mass stay fixed. What factor multiplies the required inward force?",
  e,start(16,0,1),2,"Use the form with angular speed.",
  "~F=mr\\omega^2~. The mass and the squared angular speed both remain unchanged.",
  "Doubling r doubles F. Linear speed also doubles, unlike the fixed-speed experiment.");
ask("Reconstruct a radius without speed","A particle of mass 3 kg rotates with angular speed 5 rad per second. A 30 N tension is its only radial force and acts inwards. Find the radius in metres.",
  e,start(5,1,1),"2/5","Use the angular form of the acceleration.",
  "~30=3r(5^2)=75r~.",
  "Hence ~r=30/75=2/5~ m.");

section("Exit · state what stays fixed",undefined,7,[28,29,30],
  "Convert the rate, state the radius of the actual path, and choose the acceleration formula that uses the known speed. End with a direction and a check on the size of the result. In uniform circular motion no net tangential force is needed.",
  ["Check an instrument","A 0.5 kg probe rotates 120 times per minute at radius 0.25 m. Then ~f=2~ Hz, ~\\omega=4\\pi~ rad per second and ~v=\\pi~ m/s. The radial resultant is ~0.5(0.25)(4\\pi)^2=2\\pi^2~ N. Doubling the rotation rate at this radius would quadruple the force."]);
ask("Exit · rate and distance","A wheel with radius 0.6 m turns at 90 revolutions per minute. Its rim speed is ~k\\pi~ m/s. Find k.",
  b,start(8,0,1),"9/5","Convert to turns per second before multiplying by circumference.",
  "~f=90/60=3/2~ and ~\\omega=3\\pi~ rad per second.",
  "~v=0.6(3\\pi)=1.8\\pi~ m/s, so ~k=9/5~.");
ask("Exit · recover two quantities","A particle in uniform circular motion travels at 12 m/s with inward acceleration 18 metres per second squared. Give the radius in metres and angular speed in rad per second, in that order.",
  d,start(8,1,1),[8,"3/2"],"Combine the speed and acceleration equations.",
  "~r=144/18=8~ m.",
  "~\\omega=12/8=3/2~ rad per second.","ordered");
ask("Exit · inward resultant","A 0.8 kg puck travels at 5 m/s on a circle of radius 2 m. An outward radial pull is 4 N and the only inward force is a tension. Find the tension in N.",
  e,start(16,1,0),14,"Write Newton's second law with inward positive.",
  "~T-4=0.8(25)/2=10~.",
  "Therefore ~T=14~ N.");

export const fmAngularDeck=assemble(advancedLessons.find(l=>l.id==="fmAngular")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A mark returns to where it started and its speed never changes. Why must something still be accelerating it?",
  objective:"Relate arc length, period, frequency, angular speed and linear speed to the inward acceleration and its source.",
  success:"I can draw velocity and acceleration at any point and identify the real forces that provide the radial resultant.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 0.4 kg marker travels on a 0.75 m radius horizontal circle at 80 revolutions per minute. Find its period and angular speed. Find its linear speed and inward acceleration. Calculate the radial force and explain how it changes if the radius halves while the linear speed stays fixed.",
  examples,notes:[
    ["Angle","One turn sweeps two pi radians."],
    ["Clock","Frequency counts turns per second. Period measures seconds per turn."],
    ["Speed","At one angular speed, linear speed is proportional to radius."],
    ["Direction","Velocity is tangent. In uniform circular motion acceleration points to the centre."],
    ["Forces","Add the real inward components with signs to find the radial resultant."]
  ]
});
