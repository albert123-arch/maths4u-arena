import {advancedLessons} from "./public-advanced-lessons";
import type {FMSolidCentresModel} from "./public-fm-centres-of-mass-of-composite-solids-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSolidCentresModel>();
const a="fmSolidCentresShell",b="fmSolidCentresCap",c="fmSolidCentresJoin",d="fmSolidCentresVoid",e="fmSolidCentresFrustum";
const start=(...v:number[])=>[...v,0];

section("Choose a solid or a shell",undefined,10,[1,2,4],
  "For a uniform solid the mass is density times volume. For a thin shell use surface density times actual material area. In an axially symmetric assembly only the coordinate along the common axis remains to be found. Take y upwards. A solid hemisphere has centre distance ~3r/8~ from its flat face. For a thin uniform hemispherical shell with no closing disk use ~r/2~. Both distances are measured towards the curved part.",
  ["Same outline, different centre","A hemisphere of radius 4 m lies below its equatorial plane ~y=0~. A solid version at 1 kg/m³ has volume ~128\\pi/3~ m³ and centre ~y=-3/2~ m. A curved shell at 1 kg/m² has area ~32\\pi~ m² and centre ~y=-2~ m. The shell centre is 0.5 m farther from the plane. For a separate flat closing disk one must add its mass at ~y=0~."]);
ask("Identify the right mass model","A thin hemispherical bowl is open at its circular rim. Its surface density is constant. Which measure gives its mass after multiplication by the density?",
  a,start(0,0,0),"The curved surface area only","Decide which parts contain material.",
  "The bowl consists of a curved shell. There is no material across the open rim.",
  "Multiply the curved area ~2\\pi r^2~ by the surface density.",["The enclosed volume","The curved surface area only","The curved area plus a circular disk"]);
ask("Sign a solid centre","A uniform solid hemisphere of radius 6 m extends downwards from ~y=0~. Its centre lies ~3r/8~ from the plane face. Find its signed y coordinate in metres.",
  a,start(3,1,0),"-9/4","A supplied distance is positive. Choose the coordinate sign separately.",
  "The distance is ~3(6)/8=9/4~ m.",
  "The body is below the plane, so ~y=-9/4~ m.");
ask("Compare two centres","A uniform solid hemisphere and a uniform curved hemispherical shell have the same radius 8 m and lie on the same side of their common base plane. Their centre distances are ~3r/8~ and ~r/2~. Find their separation in metres.",
  a,start(5,0,1),1,"Subtract the two distances from the plane.",
  "The solid centre is 3 m from the plane and the shell centre is 4 m from it.",
  "They are on the same axis, so the separation is ~4-3=1~ m.");
ask("Include a closing disk","A hemispherical shell of radius 6 m lies above the plane ~y=0~. Its centre height is ~r/2~. A thin disk of equal surface density closes the rim. Find the combined centre height in metres.",
  a,start(8,1,1),2,"Compare the curved area with the disk area.",
  "The areas ~2\\pi r^2~ and ~\\pi r^2~ give masses in ratio ~2:1~. Their heights are 3 and 0 m.",
  "Thus ~\\bar y=(2(3)+1(0))/3=2~ m.");
ask("Measure from the vertex","The centre of a uniform solid right cone lies one quarter of its height from the base. The cone is 12 m high. Find the distance from the vertex to the centre in metres.",
  a,start(13,1,0),9,"Use the remaining part of the altitude.",
  "Its centre is 3 m from the base.",
  "The vertex is at the other end of the axis, so the distance from the vertex is ~12-3=9~ m.");

section("Place a dome above a cylinder",undefined,10,[6,7,9,10],
  "For a solid cylinder of height h and radius r with its base at ~y=0~, use volume ~\\pi r^2 h~ and centre height ~h/2~. A solid hemisphere attached above it has volume ~2\\pi r^3/3~ and centre height ~h+3r/8~. Include each material’s density. A common factor of ~\\pi~ cancels in the mean but belongs in the actual mass.",
  ["Shift the origin and check","A cylinder of radius 2 m and height 4 m has a solid hemispherical cap of the same radius and density. The two volumes divided by ~\\pi~ are 16 and ~16/3~. Their heights are 2 and ~19/4~ m. With weights ~3:1~, ~\\bar y=(3(2)+19/4)/4=43/16~ m. Measured from the join the answer is ~-21/16~ m, also given by ~[3(-2)+3/4]/4~."]);
ask("Compare volume weights","A solid cylinder has radius 3 m and height 6 m. Its solid hemispherical cap has the same radius and density. Find cylinder mass divided by cap mass.",
  b,start(0,0,0),3,"Form a ratio before rounding any factors.",
  "Cylinder volume is ~54\\pi~ m³. The cap volume is ~2\\pi(3^3)/3=18\\pi~ m³.",
  "Equal density gives mass ratio ~54/18=3~.");
ask("Translate the supplied distance","A solid hemisphere of radius 4 m is fixed on top of a cylinder 7 m high. Take ~y=0~ at the cylinder base. The hemisphere centre is ~3r/8~ above the join. Find its y coordinate in metres.",
  b,start(3,1,0),"17/2","The centre offset starts at the top of the cylinder.",
  "The offset is ~3(4)/8=3/2~ m.",
  "Adding the join height gives ~7+3/2=17/2~ m.");
ask("Join two axial masses","A cylinder and dome have masses in ratio ~3:1~ with centre heights 3 and ~57/8~ m. Find the centre height of the combined body in metres.",
  b,start(5,0,1),"129/32","Use relative masses throughout.",
  "The weighted sum is ~3(3)+57/8=129/8~.",
  "Dividing by 4 gives ~\\bar y=129/32~ m, between the individual heights.");
ask("Change the dome material","A solid cylinder and hemispherical cap have volume ratio ~3:1~. The cap is twice as dense as the cylinder. The centres lie 2 and ~19/4~ m above the base. Find the combined centre height in metres.",
  b,start(9,1,1),"31/10","Multiply each relative volume by its density.",
  "The mass ratio becomes ~3:2~. The weighted sum is ~3(2)+2(19/4)=31/2~.",
  "Divide by ~3+2~ to obtain ~\\bar y=31/10~ m. The centre rises as the dome becomes denser.");
ask("Restore the common factor","A uniform solid cylinder of radius 2 m and height 3 m has density 4 kg/m³. The mass is ~k\\pi~ kg. Find k.",
  b,start(13,0,0),48,"Unlike a weighted mean, the total mass retains its common factor.",
  "The volume is ~\\pi(2)^2(3)=12\\pi~ m³.",
  "Multiplying by 4 gives ~48\\pi~ kg, so ~k=48~.");

section("Balance solids on opposite sides",undefined,11,[11,12,14,15],
  "Take the common base of a cone and a hemisphere as the origin, with the cone above. The cone’s mass acts at ~h/4~ and the hemisphere’s at ~-3r/8~. The condition for a centre exactly in the join plane is zero total signed first moment. Changing density can move the centre across that plane.",
  ["Find the height for balance","Equal-density solids have common radius 2 m. After cancelling density and ~\\pi~, the cone contributes ~(4h/3)(h/4)=h^2/3~ to the first moment. The hemisphere contributes ~(16/3)(-3/4)=-4~. Thus ~h^2=12~, so ~h=2\\sqrt3~ m. A shorter cone moves G below the plane. The negative root cannot represent a height."]);
ask("Locate both component centres","A cone of height 10 m stands above its base plane. A solid hemisphere of radius 4 m lies below. Give their signed coordinates from the join in metres, cone first. Use ~h/4~ and ~3r/8~ for the distances.",
  c,start(0,0,0),["5/2","-3/2"],"Give the hemisphere the opposite sign.",
  "The cone contributes ~10/4=5/2~ m above the base.",
  "The other centre is ~3(4)/8=3/2~ m below it, so its coordinate is ~-3/2~ m.","ordered");
ask("Form a mass ratio","An equal-density solid cone of height 9 m and a solid hemisphere of radius 3 m share a circular base of radius 3 m. Give the cone mass divided by the hemisphere mass.",
  c,start(4,1,0),"3/2","Compare ~\\pi r^2h/3~ with ~2\\pi r^3/3~.",
  "The ratio simplifies to ~h/(2r)~.",
  "Substituting gives ~9/6=3/2~.");
ask("Use a signed join","A solid cone and hemisphere have masses in ratio ~3:2~. Their centres are ~9/4~ m above and ~9/8~ m below their join. Find the signed centre coordinate in metres with up positive.",
  c,start(6,0,1),"9/10","The lower moment must be subtracted.",
  "The signed sum is ~3(9/4)-2(9/8)=18/4~.",
  "Divide by 5 to obtain ~9/10~ m, on the cone side.");
ask("Infer a balancing mass ratio","Two solid components have centres at ~y=2~ and ~y=-3/2~ m. The combined centre is at ~y=0~. Find the upper mass divided by the lower mass.",
  c,start(9,1,1),"3/4","Equate the opposing mass moments.",
  "The condition is ~2m_U=(3/2)m_L~.",
  "Therefore ~m_U/m_L=3/4~. The mass with the longer arm is smaller.");
ask("Solve for the height squared","A solid cone and a solid hemisphere of equal density join at radius 5 m. Their centres lie ~h/4~ and ~3r/8~ on opposite sides. If the common centre is in the join, find ~h^2~ in m².",
  c,start(14,0,0),75,"Keep the cone height in both its mass and its centre coordinate.",
  "Cancelling density and ~\\pi~ gives ~r^2h^2/12=(2r^3/3)(3r/8)=r^4/4~.",
  "Hence ~h^2=3r^2=75~ m². The positive height is required.");

section("Remove a conical cavity",undefined,10,[16,17,19],
  "Replace a cavity by the negative mass of the material that occupied it. Use the centre coordinate of the missing cone, measured from the same origin as the whole solid. For a hole of depth d drilled from the top of a cylinder of height H, the missing centre is ~H-d/4~. The sign change belongs to the mass.",
  ["Check which way the centre moves","A cylinder of radius 3 m and height 6 m loses a coaxial cone of radius 3 m and depth 3 m from the top. Volumes divided by ~\\pi~ are 54 and 9. The missing centre is at ~6-3/4=21/4~ m. The remaining height is ~[54(3)-9(21/4)]/(54-9)=51/20~ m. The centre has moved down from 3 m as expected. The removed cone had the greater centre height."]);
ask("Measure from the opening","A conical cavity of depth 8 m opens at the top of a 10 m high cylinder. The missing cone centre is one quarter of its height from its base. Find this centre height above the cylinder base in metres.",
  d,start(0,0,0),8,"The base of the missing cone is at the opening.",
  "The missing centre is ~8/4=2~ m below the top.",
  "Its coordinate from the cylinder base is ~10-2=8~ m.");
ask("Subtract the volume","A cylinder of radius 3 m and height 8 m loses a coaxial cone of radius 2 m and depth 6 m. The remaining volume is ~k\\pi~ m³. Find k.",
  d,start(3,1,0),64,"Use the radius of the cavity in the cone formula.",
  "The full cylinder has volume ~72\\pi~ m³. The cavity has volume ~\\pi(2)^2(6)/3=8\\pi~ m³.",
  "The remaining volume is ~64\\pi~ m³. Thus ~k=64~.");
ask("Drill from below","A uniform cylinder has original mass 72 kg at height 4 m. A conical cut from below removes 8 kg whose centre is 1.5 m above the base. Find the remaining centre height in metres.",
  d,start(6,0,1),"69/16","Subtract both the mass and its first moment.",
  "The first moment becomes ~72(4)-8(1.5)=276~ kg m. The mass becomes 64 kg.",
  "Thus ~\\bar y=276/64=69/16~ m, above the original centre.");
ask("Test a direction claim","A uniform solid body loses material whose centre lies above the original centre on the same axis. Positive mass remains. In which direction must its centre move?",
  d,start(8,1,1),"Down the axis","Take first moments about the original centre.",
  "The removed material had a positive first moment about this point. Subtracting it leaves a negative first moment.",
  "The remaining centre must lie below the original centre.",["Down the axis","Up the axis","It cannot move"]);
ask("Recover a missing mass","A 50 kg body has centre at height 4 m. A removed piece has centre height 7 m. The new centre height is 3 m. Find the mass removed in kg.",
  d,start(13,1,0),"25/2","Write one equation for the signed first moments.",
  "If mass m is removed, ~3(50-m)=50(4)-7m~.",
  "Thus ~4m=50~ and ~m=25/2~ kg. The remaining mass is positive.");

section("Subtract similar cones for a frustum",undefined,12,[21,22,24,26],
  "A frustum is what remains after a plane parallel to a cone’s base removes the tip. Let the original height be H and remaining height h. The small cone has height ~a=H-h~ and radius ~r=Ra/H~ by similarity. Its volume fraction is ~(a/H)^3~. From the large base the missing centre coordinate is ~h+a/4~.",
  ["Cut a cone halfway up","A uniform cone of height 8 m and radius 4 m is cut at height 4 m. The tip has height 4 m and radius 2 m. Its volume is one eighth of the original. The original centre is at height 2 m. The missing centre is at ~4+4/4=5~ m. Using masses 8 and 1 gives ~\\bar y=(8(2)-5)/7=11/7~ m. The answer is below the halfway point of the 4 m frustum, as its wider end is at the bottom."]);
ask("Use similarity at a cut","A right cone of height 12 m has base radius 6 m. The tip removed has height 4 m. Find the radius of the smaller circular face in metres.",
  e,start(0,0,0),2,"Compare the small cone with the original.",
  "The linear factor is ~4/12=1/3~.",
  "The radius is ~6(1/3)=2~ m.");
ask("Cube the linear factor","A uniform cone loses a similar tip whose height is one third of the original height. What fraction of the original mass is removed?",
  e,start(2,1,0),"1/27","Three dimensions scale together.",
  "The radius and height scale by ~1/3~. The cone formula contains two radius factors and one height.",
  "The mass fraction is ~(1/3)^3=1/27~.");
ask("Place the missing cone","A frustum is 8 m high and was made by cutting a tip of height 4 m from a cone. Find the height of the missing centre above the original large base in metres, using the quarter-height result.",
  e,start(4,0,1),9,"Measure from the cutting plane first.",
  "The tip’s base is at height 8 m. Its centre is another ~4/4=1~ m higher.",
  "The required height is 9 m. It lies outside the remaining body.");
ask("Find a frustum centre","A uniform solid cone 12 m high is cut parallel to its base to leave a frustum 8 m high. Find the centre height of the frustum in metres above the larger base. Use the cone centre at a quarter of the height from the base.",
  e,start(8,1,1),"36/13","Use whole and tip masses in the ratio 27 to 1.",
  "The whole centre is at height 3 m and the missing centre at 9 m. The small cone’s linear scale is ~4/12=1/3~.",
  "Hence ~\\bar y=(27(3)-9)/(27-1)=72/26=36/13~ m.");
ask("Invert a frustum","A frustum 4 m high has its centre ~11/7~ m from the larger base. It is turned upside down to rest on the smaller end. Find its centre height above the new support in metres.",
  e,start(10,1,0),"17/7","Measure the same point from the opposite end.",
  "The axial distances from the two ends sum to 4 m.",
  "The new height is ~4-11/7=17/7~ m.");
ask("Recover the full cone","A frustum has height 6 m and circular radii 5 and 2 m. Find the height of the original cone in metres.",
  e,start(12,0,1),10,"The removed height is the original height less 6 m.",
  "For original height H, similarity gives ~(H-6)/H=2/5~.",
  "Hence ~5H-30=2H~, so ~H=10~ m. The removed height is 4 m.");
ask("Check a ratio by bounds","A solid frustum of constant density stands on its larger circular base. The top radius is positive and smaller than the base radius. Where is its centre relative to half its height?",
  e,start(16,0,0),"Below halfway","Pair equal-thickness slices equally far from the mid-height.",
  "Every lower slice in a pair has greater area, hence greater mass, than its upper partner.",
  "The net moment about mid-height favours the lower side. The centre lies below halfway.",["Above halfway","Below halfway","Exactly halfway"]);

section("Check the mass model before the arithmetic",undefined,7,[28,29,30],
  "Identify solid material, thin surfaces, cavities and interfaces separately. Use the appropriate measure and density for each one. Choose an axis with a stated positive direction. Reconstruct the total first moment by putting the removed material back.",
  ["A shell with a heavy base","A thin hemispherical shell of radius 2 m stands above a flat closing disk. The shell surface density is 1 kg/m² and the disk surface density is 3 kg/m². Masses are ~8\\pi~ and ~12\\pi~ kg. The shell centre is 1 m above the disk. Thus ~\\bar y=8\\pi/(20\\pi)=2/5~ m. About the combined centre the moments are ~8\\pi(3/5)~ and ~-12\\pi(2/5)~ kg m, which cancel."]);
ask("Exit · Select the shell distance","A curved hemispherical shell without a disk has radius 5 m. Its centre distance from the rim plane is half the radius. Find that distance in metres.",
  a,start(4,0,0),"5/2","Use the surface result.",
  "The material lies on the curved surface only.",
  "The distance is ~r/2=5/2~ m.");
ask("Exit · Combine signed heights","Masses 6 kg and 4 kg have centres 2 m above and 1 m below their common join. Find the signed centre coordinate in metres, upwards positive.",
  c,start(8,1,1),"4/5","Use a negative height for the lower piece.",
  "The total signed first moment is ~6(2)+4(-1)=8~ kg m.",
  "The total mass is 10 kg, giving ~\\bar y=4/5~ m.");
ask("Exit · Find the tip fraction","A uniform cone of height 10 m is cut to leave a frustum of height 6 m. What fraction of the original volume was removed?",
  e,start(12,0,0),"8/125","Find the removed height before applying similarity.",
  "The tip height is ~10-6=4~ m. Its linear factor is ~4/10=2/5~.",
  "The volume fraction is ~(2/5)^3=8/125~.");

export const fmSolidCentresDeck=assemble(advancedLessons.find(l=>l.id==="fmSolidCentres")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can two objects with exactly the same curved outline have different balance points?",
  objective:"Choose the right mass measure and locate the axial centre of a solid, shell, joined body or frustum.",
  success:"I can give every component a signed coordinate, account for density and verify the position after inversion.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A uniform cone of height 9 m and radius 3 m is cut parallel to the base to remove a tip of height 3 m. Find the small radius and the fraction of mass remaining. Find the frustum centre from the large base using the cone centre a quarter of its height from its base. A thin disk of mass equal to the removed tip is fixed across the smaller face. Find the new centre height and explain the direction of the shift.",
  examples,notes:[
    ["Mass","Use volume for a solid and actual material area for a shell."],
    ["Origin","Convert every local distance to a signed axial coordinate."],
    ["Join","Retain density ratios even if the volume factors simplify."],
    ["Cavity","Remove both mass and its first moment."],
    ["Frustum","Similar cones have volume ratio equal to the cube of the length ratio."]
  ]
});
