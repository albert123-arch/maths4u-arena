import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HarmonicPowersModel} from "./public-fp2-powers-of-sine-and-cosine-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HarmonicPowersModel>();
const a="fp2HarmonicPowersCosCube",b="fp2HarmonicPowersSinCube",c="fp2HarmonicPowersCosFour",d="fp2HarmonicPowersSinSix",e="fp2HarmonicPowersCosFive";
const start=(...v:number[])=>[...v,0];

section("Work from powers to waves",undefined,10,[1,2,4],
  "Write ~z=e^{i\\theta}~ for real ~\\theta~. Since ~z^{-1}=\\overline z~, we have ~z^k+z^{-k}=2\\cos k\\theta~. To turn a power of cosine into a sum, expand ~(z+z^{-1})^n~. Choosing the reciprocal in r factors gives exponent ~n-2r~.",
  ["Why a cube needs two waves","Expand ~8\\cos^3\\theta=z^3+3z+3z^{-1}+z^{-3}~. The outer terms give ~2\\cos3\\theta~ and the inner pair gives ~6\\cos\\theta~. Divide by 8 to obtain ~\\cos^3\\theta=(3\\cos\\theta+\\cos3\\theta)/4~. The model starts with the lower frequency alone. At zero the shortfall is ~1/4~."]);
ask("Name the base","Given ~z=e^{i\\theta}~, which expression must be cubed to produce ~8\\cos^3\\theta~?",
  a,start(6,0),"~z+z^{-1}~","Express twice the cosine first.",
  "The conjugate has the opposite imaginary part.",
  "Adding gives ~2\\cos\\theta=z+z^{-1}~. Cubing this sum supplies the mixed terms too.",["~z^3+z^{-3}~","~z+z^{-1}~","~z-z^{-1}~"]);
ask("Follow one choice","In ~(z+z^{-1})^9~, take the reciprocal from exactly three factors. Give the resulting exponent and its coefficient in the expansion, in that order.",
  a,start(7,0),[3,84],"Count powers and selections separately.",
  "Six positive exponents and three negative ones give ~6-3=3~.",
  "There are ~\\binom93=84~ choices of the three positions.","ordered");
ask("Count both ends","When ~32\\cos^5\\theta~ is written as a sum of cosines, what multiplies ~\\cos3\\theta~?",
  a,start(8,1),10,"Find both terms of exponent magnitude three.",
  "One or four reciprocal factors produce ~5z^3+5z^{-3}~.",
  "Their sum is ~10\\cos3\\theta~.");
ask("Cancel the slow wave","Find A and B in ~12\\cos^3 t-A\\cos t=B\\cos3t~ for all t.",
  a,start(5,0),[9,3],"Compare the two frequencies produced by a cube.",
  "Multiplying the cube identity by 12 gives ~9\\cos t+3\\cos3t~.",
  "Cancellation requires ~A=9~, leaving ~B=3~.","ordered");
ask("A misleading match","The approximation ~S=3\\cos\\theta/4~ gives the right cube at ~\\theta=\\pi/2~. Find the signed difference ~\\cos^3\\theta-S~ at ~\\theta=\\pi/3~.",
  a,start(9,0),"-1/4","The missing term has three times the angle.",
  "The difference equals ~\\cos3\\theta/4~.",
  "At the second angle this becomes ~\\tfrac14\\cos(\\pi)=-1/4~.");

section("Keep the imaginary factor",undefined,10,[6,7,9,10],
  "For sine use ~z-z^{-1}=2i\\sin\\theta~. Each choice of a reciprocal introduces a minus sign. Odd powers give pairs with opposite signs, so use ~z^k-z^{-k}=2i\\sin k\\theta~. Keep the power of i on the left until the pairs are ready.",
  ["The error a sign can make","Cubing gives ~-8i\\sin^3\\theta=(z^3-z^{-3})-3(z-z^{-1})~. Replace the pairs by ~2i\\sin3\\theta-6i\\sin\\theta~. Dividing by ~-8i~ yields ~\\sin^3\\theta=(3\\sin\\theta-\\sin3\\theta)/4~. At ~\\pi/2~ the third harmonic adds a positive quarter."]);
ask("Track the divisor","For real h write ~(2i\\sin h)^7=A i\\sin^7 h~. Find A.",
  b,start(9,0),-128,"Separate ~2^7~ and ~i^7~.",
  "Since ~i^4=1~, ~i^7=-i~.",
  "Thus the numerical coefficient of i is ~-2^7=-128~.");
ask("Signs in the middle","In ~(z-z^{-1})^5~ give the coefficients of ~z~ and ~z^{-1}~, in order.",
  b,start(7,0),[10,-10],"Find the selection numbers giving exponents 1 and ~-1~.",
  "They are two and three. Their binomial coefficients both equal 10.",
  "The signs are ~(-1)^2~ and ~(-1)^3~, giving ~10,-10~.","ordered");
ask("Clear the imaginary unit","In ~16\\sin^5 t=A\\sin t+B\\sin3t+C\\sin5t~, find A, B and C.",
  b,start(8,1),[10,-5,1],"Pair the fifth, third and first powers before dividing.",
  "The positive exponents in the expansion of ~(z-z^{-1})^5~ have coefficients ~1,-5,10~ in descending order. The opposite exponents have opposite coefficients.",
  "Divide both sides by ~2i~. Since ~(2i)^5=32i~, the required order gives ~10,-5,1~.","ordered");
ask("Remove the third harmonic","Choose k so that ~16\\sin^5 t+k\\sin^3 t~ contains no ~\\sin3t~ term.",
  b,start(5,0),-20,"Include the negative sign from the cube.",
  "The two contributions to the third harmonic are ~-5~ and ~-k/4~.",
  "Solving ~-5-k/4=0~ gives ~k=-20~.");
ask("Check an odd integral","Evaluate ~\\int_0^{\\pi/2}\\sin^3 t\\,dt~ as a fraction using two harmonics.",
  b,start(3,1),"2/3","Divide by the frequency when integrating.",
  "An antiderivative is ~(-3\\cos t+\\cos(3t)/3)/4~.",
  "The upper value is zero. Subtracting ~(-3+1/3)/4~ gives ~2/3~.");

section("Locate the mean",undefined,11,[11,12,14,15],
  "An even power has a single middle term of exponent zero. It has no partner. Over a whole period each non-constant cosine integrates to zero, so the constant is the mean height.",
  ["One term that stays single","Expand ~16\\cos^4 t=(z^4+z^{-4})+4(z^2+z^{-2})+6~ with ~z=e^{it}~. Hence ~8\\cos^4 t=\\cos4t+4\\cos2t+3~. The mean of ~\\cos^4 t~ over ~[0,\\pi]~ is ~3/8~ because the two cosine terms complete whole cycles."]);
ask("The unpaired term","What is the constant in the expansion of ~(z+z^{-1})^8~?",
  c,start(8,0),70,"Make the net exponent zero.",
  "Four reciprocal factors cancel four positive powers.",
  "The middle term is ~\\binom84=70~ and is counted once.");
ask("Average a sixth power","Find the mean of ~\\cos^6 t~ on ~[0,2\\pi]~.",
  c,start(7,0),"5/16","Start with the constant of ~64\\cos^6 t~.",
  "The constant is ~\\binom63=20~ and each other pair is a cosine of non-zero integer frequency.",
  "Divide by 64 to get ~5/16~.");
ask("A missing frequency","Which frequency cannot occur with a non-zero coefficient in the multiple-angle expansion of ~\\cos^{10}t~?",
  c,start(9,1),"7","Inspect the parity of every exponent.",
  "Exponents decrease by two from 10 to ~-10~.",
  "Only even frequencies survive, including frequency zero. This excludes 7.",["0","6","7","10"]);
ask("Compress the time axis","Write ~8\\cos^4(3x)=A+B\\cos(px)+C\\cos(qx)~ with ~0<p<q~. Enter B, p and q.",
  c,start(10,0),[4,6,12],"The power is unchanged by replacing the argument.",
  "Substitute ~t=3x~ into the fourth-power expansion.",
  "The result is ~3+4\\cos6x+\\cos12x~, so the three entries are ~4,6,12~.","ordered");
ask("A short interval","If ~\\int_0^{\\pi/4}\\cos^4 t\\,dt=A\\pi+B~, find rational A and B.",
  c,start(5,1),["3/32","1/4"],"The fourth harmonic vanishes at both endpoints after integration.",
  "The primitive is ~3t/8+\\sin(2t)/4+\\sin(4t)/32~.",
  "Evaluation leaves ~3\\pi/32+1/4~.","ordered");

section("Separate even sine powers",undefined,10,[16,17,19],
  "With an even exponent the coefficients of reciprocal partners agree, even for a difference. This produces cosines. The middle sign from the binomial and the sign of the even power of i cancel.",
  ["Six powers, four terms","In ~-64\\sin^6 t=(z-z^{-1})^6~, group terms as ~2\\cos6t-12\\cos4t+30\\cos2t-20~. Divide by ~-2~ to get ~32\\sin^6 t=10-15\\cos2t+6\\cos4t-\\cos6t~. Setting ~t=0~ checks the zero sum of the coefficients."]);
ask("Where the minus sign goes","What is the coefficient of ~z^0~ in ~(z-z^{-1})^6~ before dividing by any power of i?",
  d,start(6,0),-20,"Each reciprocal brings a minus sign.",
  "Three reciprocal factors give the middle term.",
  "Its coefficient is ~(-1)^3\\binom63=-20~.");
ask("Change the second harmonic","For ~8\\sin^4 t=A+B\\cos2t+C\\cos4t~, find A, B and C.",
  d,start(7,0),[3,-4,1],"The fourth power of i is positive.",
  "Group the expansion of ~16\\sin^4 t~ as ~2\\cos4t-8\\cos2t+6~.",
  "Divide by two and put the terms in increasing frequency order.","ordered");
ask("A higher sine power","Find the coefficient of ~\\cos4t~ in the harmonic expansion of ~\\sin^8 t~.",
  d,start(8,1),"7/32","Find the exponents ~4~ and ~-4~.",
  "Two or six negative selections give ~28(z^4+z^{-4})=56\\cos4t~.",
  "Division by ~(2i)^8=256~ gives ~7/32~.");
ask("Combine two sixth powers","Write ~\\cos^6 t+\\sin^6 t=A+B\\cos4t~. Give A and B.",
  d,start(9,0),["5/8","3/8"],"Compare the terms at frequencies two and six.",
  "The cosine expansion multiplied by 32 has coefficients ~10,15,6,1~. The sine expansion has ~10,-15,6,-1~.",
  "Addition leaves ~(20+12\\cos4t)/32~, giving ~5/8,3/8~.","ordered");
ask("Measure a repeated area","Find ~\\frac1\\pi\\int_0^{\\pi/2}\\sin^6(2x)\\,dx~.",
  d,start(11,1),"5/32","Change to ~t=2x~ and retain the scale factor.",
  "This becomes ~\\frac1{2\\pi}\\int_0^\\pi\\sin^6 t\\,dt~. Only the constant ~10/32~ contributes.",
  "Multiplication by ~\\pi/(2\\pi)~ gives ~5/32~.");

section("Integrate by frequency",undefined,12,[21,22,24,26],
  "Each cosine term ~A\\cos(kx)~ with non-zero k contributes ~A\\sin(kx)/k~. Keep any constant separate and use radians. Multiplication by another wave can reveal a single coefficient through integration.",
  ["Integrate a fifth power","The pairs in ~(z+z^{-1})^5~ give ~16\\cos^5 t=10\\cos t+5\\cos3t+\\cos5t~. On ~[0,\\pi/2]~ the three sine endpoint values are ~1,-1,1~. Hence ~\\int_0^{\\pi/2}\\cos^5 t\\,dt=(10-5/3+1/5)/16=8/15~."]);
ask("Read the antiderivative","Find the coefficient of ~\\sin3t~ in the multiple-angle antiderivative of ~\\cos^5 t~.",
  e,start(8,0),"5/48","Identify the coefficient before integrating.",
  "The third harmonic is ~5\\cos3t/16~.",
  "Divide by three for the primitive, giving ~5/48~.");
ask("An endpoint with a zero","Evaluate ~\\int_0^{\\pi/6}16\\cos^5 t\\,dt~.",
  e,start(9,0),"203/30","At the upper bound the first and fifth sine values coincide.",
  "Substitute into ~10\\sin t+5\\sin(3t)/3+\\sin(5t)/5~.",
  "The value is ~5+5/3+1/10=203/30~.");
ask("A faster oscillation","Evaluate ~\\int_0^{\\pi/6}\\cos^5(3x)\\,dx~.",
  e,start(7,1),"8/45","Compare with the fifth-power example.",
  "Put ~t=3x~ so the upper bound is ~\\pi/2~ and ~dx=dt/3~.",
  "The integral is one third of ~8/15~, giving ~8/45~.");
ask("Extract a coefficient","Evaluate ~\\frac1\\pi\\int_0^{2\\pi}\\cos^5 t\\cos3t\\,dt~.",
  e,start(6,0),"5/16","Use ~2\\cos a\\cos b=\\cos(a+b)+\\cos(a-b)~.",
  "The products with frequencies one and five integrate to zero because neither produces a constant.",
  "Only ~5\\cos^2(3t)/16~ remains to integrate. Its integral is ~5\\pi/16~, yielding ~5/16~.");
ask("Reverse the projection","For ~F(t)=\\cos^5 t-k\\cos^3 t~, choose k so that ~\\int_0^{2\\pi}F(t)\\cos t\\,dt=0~.",
  e,start(10,1),"5/6","Which term gives a constant after multiplication?",
  "Only the first harmonic survives the integration against cosine. Its coefficient is ~10/16-3k/4~.",
  "Set this to zero to get ~k=5/6~.");
ask("A seventh-power projection","Find ~\\frac1\\pi\\int_0^{2\\pi}\\cos^7 t\\cos3t\\,dt~.",
  e,start(4,0),"21/64","Pair powers with exponent magnitude three.",
  "The corresponding term in ~128\\cos^7 t~ is ~2\\binom72\\cos3t~.",
  "The coefficient is ~42/128~. Orthogonality and ~\\int_0^{2\\pi}\\cos^2(3t)\\,dt=\\pi~ give ~21/64~.");
ask("Put the scale back","If ~\\int\\cos^5(2x)\\,dx=A\\sin2x+B\\sin6x+C\\sin10x+D~, find A and C.",
  e,start(3,1),["5/16","1/160"],"Divide each wave by its own frequency.",
  "The coefficients in the integrand at frequencies two and ten are ~10/16~ and ~1/16~.",
  "Dividing by 2 and by 10 respectively gives ~5/16,1/160~.","ordered");

section("Check the expansion from two directions",undefined,7,[28,29,30],
  "Check parity and the value at a convenient angle. For a full period also inspect the mean. To test a proposed identity, one counterexample disproves it, while one match proves very little.",
  ["A mixed product","Using ~\\sin^2 t\\cos^2 t=\\sin^2(2t)/4~, obtain ~(1-\\cos4t)/8~. At ~t=0~ both sides vanish. At ~t=\\pi/4~ both sides equal ~1/4~. The algebra proves the identity and the constant predicts a mean of ~1/8~."]);
ask("Diagnose a false expansion","A learner proposes ~4\\sin^3 t=3\\sin t+\\sin3t~. At ~t=\\pi/2~ find the left value minus the proposed right value.",
  b,start(9,1),2,"Keep the sign of ~\\sin(3\\pi/2)~.",
  "The left value is 4 and the right value is ~3-1=2~.",
  "The difference is 2, so the sign of the third harmonic needs to change.");
ask("Identify two coefficients","For ~128\\sin^8 t=A+B\\cos2t+\\cdots+\\cos8t~, find A and B.",
  d,start(10,1),[35,-56],"The constant occurs once and the next pair occurs twice.",
  "In ~256\\sin^8 t~ the constant is ~\\binom84=70~ while the second harmonic is ~-2\\binom83\\cos2t~.",
  "Halving gives ~A=35~ and ~B=-56~.","ordered");
ask("Area from a product","Find ~\\frac1\\pi\\int_0^\\pi\\sin^2 t\\cos^4 t\\,dt~.",
  c,start(7,1),"1/16","Replace the sine square using the Pythagorean identity.",
  "The integrand becomes ~\\cos^4 t-\\cos^6 t~.",
  "The mean over this interval is ~3/8-5/16=1/16~.");

export const fp2HarmonicPowersDeck=assemble(advancedLessons.find(l=>l.id==="fp2HarmonicPowers")!,groups,cards,{model:a,seed:start(6,0)},{
  hook:"How can a sum of a few simple waves trace the graph of a power exactly?",
  objective:"Expand powers of sine and cosine into harmonics and use the terms to calculate exact integrals.",
  success:"I can justify the signs from powers of i, identify the mean and integrate each harmonic correctly.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Expand ~64\\sin^7 t~ into sines. Evaluate ~\\int_0^{\\pi/2}\\sin^5(2x)\\,dx~. Find the mean of ~\\sin^4 t\\cos^4 t~ over a whole period.",
  examples,notes:[
    ["Pairs","Use ~z=e^{it}~ and collect opposite exponents before dividing."],
    ["Signs","Each reciprocal in a sine expansion contributes one minus sign."],
    ["Frequency","The exponents decrease by two. Only even powers have a middle constant."],
    ["Mean","The integral over a whole period equals the constant times the period."],
    ["Integration","Divide by the frequency for each non-constant wave and check the bounds."]
  ]
});
