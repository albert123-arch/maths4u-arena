import {advancedLessons} from "./public-advanced-lessons";
import type {P3SubstitutionModel} from "./public-p3-substitution-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3SubstitutionModel>();
const lin="p3ScaleSub",extra="p3LeftoverX",down="p3ReverseLimits",trig="p3SineSub",root="p3RootSub";
const start=(...v:number[])=>[...v,0];

section("Match the differential",undefined,9,[1,3,5],
  "Integration by substitution reverses the chain rule. Put ~u=h(x)~ and write ~du=h'(x)\\,dx~. Match the whole differential, including any numerical factor. In an indefinite integral restore x and include an arbitrary constant.",
  ["A scaled cube","Use ~u=3x+1~ in ~\\int 6(3x+1)^3\\,dx~. Since ~du=3\\,dx~, the new integral is ~2\\int u^3\\,du=\\tfrac12u^4+C~. Restore ~\\tfrac12(3x+1)^4+C~. Its derivative has coefficient ~\\tfrac12\\times4\\times3=6~."]);
ask("Match the whole factor","Use ~u=1+2x~ in ~\\int 2(1+2x)^2\\,dx~. If the result is ~Au^3+C~, find A.",
  lin,start(6,1,0),"1/3","Look for the entire differential in the original integral.",
  "Since ~du=2\\,dx~, the expression becomes ~\\int u^2\\,du~.",
  "This gives ~\\tfrac13 u^3+C=\\tfrac13(1+2x)^3+C~. Thus ~A=\\tfrac13~.");
ask("Keep the outside constant","For ~u=4x-3~, write ~\\int 7(4x-3)^5\\,dx=k\\int u^5\\,du~. Find k.",
  lin,start(8,1,1),"7/4","Isolate dx before moving any constants.",
  "Differentiation gives ~du=4\\,dx~, so ~dx=\\tfrac14\\,du~.",
  "The coefficient is ~7\\times\\tfrac14=\\tfrac74~. The exponent stays at 5 during the change.");
ask("A quadratic inner function","Set ~u=x^2+4~. For ~\\int 10x(x^2+4)^2\\,dx=A(x^2+4)^3+C~, find A.",
  lin,start(3,0,0),"5/3","Match the factor x together with dx.",
  "Now ~du=2x\\,dx~ and ~10x\\,dx=5\\,du~. The new integral is ~5\\int u^2\\,du~.",
  "It gives ~\\tfrac53 u^3+C~. Replacing u by ~x^2+4~ gives ~A=\\tfrac53~.");
ask("Watch a negative derivative","Using ~u=2-3x^2~, find k if ~\\int 12xe^{2-3x^2}\\,dx=ke^{2-3x^2}+C~.",
  down,start(6,1,0),-2,"Calculate the derivative of the exponent with its sign.",
  "We have ~du=-6x\\,dx~, so ~12x\\,dx=-2\\,du~.",
  "Integrating ~-2e^u~ and restoring x gives ~-2e^{2-3x^2}+C~, hence ~k=-2~.");
ask("Transform both bounds","Use ~u=1+2x~ to evaluate ~\\int_0^1 2(1+2x)^2\\,dx~.",
  lin,start(8,1,0),"26/3","An input of zero does not give a lower u limit of zero here.",
  "The limits become ~u=1~ and ~u=3~. Since ~du=2\\,dx~, integrate ~u^2~ from 1 to 3.",
  "The result is ~\\left[\\tfrac13u^3\\right]_1^3=\\tfrac{27-1}{3}=\\tfrac{26}{3}~.");

section("Remove the remaining x",undefined,11,[6,7,9,10],
  "If an x remains after matching the differential, use the substitution again. Solve for x or for the specific power you need. Before integrating in u, account for every factor, the differential and any bounds.",
  ["An extra factor in a product","Evaluate ~\\int_0^1 x(x+3)^2\\,dx~ with ~u=x+3~. Then ~x=u-3~, ~dx=du~ and the limits are 3 and 4. The result is ~\\left[\\tfrac14 u^4-u^3\\right]_3^4=0-(-\\tfrac{27}{4})=\\tfrac{27}{4}~."]);
ask("Translate the spare factor","Put ~u=x+2~ in ~\\int x(x+2)\\,dx~. If the transformed integrand is ~u^2+ku~, give k.",
  extra,start(6,1,0),-2,"Solve the substitution for x.",
  "Here ~x=u-2~ and ~dx=du~. The product becomes ~(u-2)u~.",
  "Expansion gives ~u^2-2u~, so ~k=-2~.");
ask("Only a square is needed","Use ~u=x^2+3~ to write ~\\int x^3(x^2+3)^2\\,dx=\\int(Au^3+Bu^2)\\,du~. Find A then B.",
  extra,start(5,1,1),["1/2","-3/2"],"Split the cube into a square and one factor of x.",
  "With ~x\\,dx=\\tfrac12\\,du~ and ~x^2=u-3~, the product becomes ~\\tfrac12(u-3)u^2\\,du~.",
  "Expanding yields ~\\tfrac12u^3-\\tfrac32u^2~. Thus ~A=\\tfrac12,B=-\\tfrac32~.","ordered");
ask("Complete the change","For ~\\int x(2x+1)^4\\,dx~ use ~u=2x+1~. Which expression includes both factors from the change?",
  extra,start(2,0,1),"(u − 1)u⁴ du / 4","One factor comes from x and another from dx.",
  "Solving gives ~x=\\tfrac{u-1}{2}~. Differentiating gives ~dx=\\tfrac12\\,du~.",
  "The product of the two halves gives ~\\tfrac14(u-1)u^4\\,du~.",
  ["(u − 1)u⁴ du / 2","xu⁴ du","(u − 1)u⁴ du / 4","(u + 1)u⁴ du / 4"]);
ask("Check by expanding first","Use ~u=x+1~ to evaluate ~\\int_0^1 x(x+1)\\,dx~. Check by expanding in x.",
  extra,start(8,0,0),"5/6","The new interval starts at one.",
  "Integrate ~(u-1)u~ from 1 to 2. The primitive ~\\tfrac13u^3-\\tfrac12u^2~ gives ~\\tfrac23-(-\\tfrac16)=\\tfrac56~.",
  "In x, integrating ~x^2+x~ from 0 to 1 gives ~\\tfrac13+\\tfrac12=\\tfrac56~, confirming the answer.");
ask("Restore the original variable","With ~u=x+2~, write a primitive of ~x(x+2)^3~ as ~A(x+2)^5+B(x+2)^4~. Give A then B.",
  extra,start(7,1,1),["1/5","-1/2"],"The extra x becomes a difference.",
  "We have ~x=u-2~ and ~dx=du~. Integrate ~u^4-2u^3~ to get ~\\tfrac15u^5-\\tfrac12u^4~.",
  "Return to ~u=x+2~. Reading the two multipliers gives ~A=\\tfrac15,B=-\\tfrac12~.","ordered");

section("Respect decreasing limits",undefined,10,[11,12,13,15],
  "Map the original first and second endpoints in that order. If u decreases, the first new limit may be larger. You may keep descending bounds with the signed differential or swap the bounds and negate the integral once.",
  ["The sign and the direction","In ~\\int_0^1 2(5-2x)^2\\,dx~ let ~u=5-2x~. Then ~2\\,dx=-du~. The limits are 5 and 3, so ~-\\int_5^3u^2\\,du=\\int_3^5u^2\\,du=\\tfrac{125-27}{3}=\\tfrac{98}{3}~."]);
ask("Keep the original order","With ~u=3-2x~, the x bounds are 0 then 1. Give the new first then second bound before any reversal.",
  down,start(8,1,0),[3,1],"Evaluate the same rule at the lower and upper inputs.",
  "At zero, ~u=3-2(0)=3~. At one, ~u=3-2(1)=1~.",
  "The order is 3 then 1. The substitution decreases throughout the interval.","ordered");
ask("The sign before exchanging bounds","With ~u=3-2x~, write ~\\int_0^1\\frac{2}{3-2x}\\,dx=k\\int_3^1\\frac1u\\,du~. Find k.",
  down,start(8,1,1),-1,"The transformed limits are still decreasing.",
  "Differentiation gives ~du=-2\\,dx~. Thus ~2\\,dx=-du~ and the denominator becomes u.",
  "Keeping the bounds from 3 to 1 leaves ~k=-1~. The signed result is positive.");
ask("A positive area despite a minus sign","Put ~u=3-x~ to express ~\\int_0^1\\frac{1}{3-x}\\,dx~ as ~\\ln r~. Give r.",
  down,start(8,0,0),"3/2","Reverse the u bounds and account for the sign of dx.",
  "The new interval runs from 3 to 2 with ~dx=-du~. The denominator stays positive.",
  "The integral is ~\\int_2^3\\tfrac1u\\,du=\\ln3-\\ln2=\\ln(3/2)~, hence ~r=\\tfrac32~.");
ask("A decreasing square","Use ~u=10-x^2~ to calculate ~\\int_1^3 x(10-x^2)\\,dx~.",
  down,start(7,1,1),20,"Include a half from the differential.",
  "The limits become 9 and 1. Since ~x\\,dx=-\\tfrac12\\,du~, reverse them to get ~\\tfrac12\\int_1^9 u\\,du~.",
  "This gives ~\\tfrac14(9^2-1^2)=20~. The positive sign agrees with the original integrand.");
ask("An unbroken interval","For ~u=2-x~ in ~\\int_0^3\\frac{1}{2-x}\\,dx~, why does subtracting endpoint logarithms fail?",
  down,start(4,1,0),"The new interval crosses zero","Check all intermediate values of the denominator.",
  "The new limits are 2 and ~-1~. The transformed denominator u vanishes between them, at the original input 2.",
  "The integrand has a pole. The ordinary definite integral has no finite value, even if the endpoint logarithms are finite.",
  ["The limits decrease","The new interval crosses zero","The differential is negative"]);

section("Use a trigonometric substitution",undefined,11,[16,17,19],
  "Use radians. With ~u=\\sin x~ look for ~\\cos x\\,dx~. With ~u=\\cos x~ look for ~-\\sin x\\,dx~. Rewrite remaining even powers using ~\\sin^2x+\\cos^2x=1~. A double-angle identity can expose the factors.",
  ["Rewrite the whole product","Use ~u=\\sin x~ in ~\\int\\sin^2(2x)\\cos x\\,dx~. Expand the square as ~4\\sin^2x\\cos^2x~. The final cosine gives du and the squared cosine becomes ~1-u^2~. Integrate ~4u^2-4u^4~ to obtain ~\\tfrac43\\sin^3x-\\tfrac45\\sin^5x+C~."]);
ask("Choose the sine variable","With ~u=\\sin x~, transform ~\\int 2\\sin x\\cos x\\,dx=\\int ku\\,du~. Find k.",
  trig,start(6,0,0),2,"Identify the part that becomes du.",
  "Since ~du=\\cos x\\,dx~, the remaining factor is ~2\\sin x=2u~.",
  "The new coefficient is 2. A primitive is ~u^2=\\sin^2x~.");
ask("Use cosine on the same product","With ~u=\\cos x~, write ~\\int 2\\sin x\\cos x\\,dx=Au^2+C~. Give A.",
  trig,start(6,1,1),-1,"The derivative of cosine introduces a negative sign.",
  "Here ~du=-\\sin x\\,dx~, so the transformed integral is ~-2\\int u\\,du~.",
  "It gives ~-u^2+C~, hence ~A=-1~. The two primitives ~-\\cos^2x~ and ~\\sin^2x~ differ by a constant.");
ask("End at a half","Use ~u=\\sin x~ to evaluate ~\\int_0^{\\pi/6} 6\\sin^2 x\\cos x\\,dx~.",
  trig,start(4,0,1),"1/4","Find the sine of the upper angle.",
  "The u limits are 0 and ~1/2~. Replacing the differential gives ~6\\int_0^{1/2}u^2\\,du~.",
  "The primitive is ~2u^3~. Its change is ~2(1/2)^3=1/4~.");
ask("One spare sine squared","Use ~u=\\cos x~ to calculate ~\\int_0^{\\pi/2}\\sin^3 x\\,dx~.",
  trig,start(8,1,0),"2/3","Reserve one sine for the differential.",
  "Write ~\\sin^3x=(1-\\cos^2x)\\sin x~. The bounds change from 1 to 0 with ~\\sin x\\,dx=-du~.",
  "The result is ~\\int_0^1(1-u^2)\\,du=1-\\tfrac13=\\tfrac23~.");
ask("A doubled argument","Let ~u=\\sin x~. If ~\\int 3\\sin^2(2x)\\cos x\\,dx=\\int(Au^2+Bu^4)\\,du~, find A then B.",
  trig,start(7,0,1),[12,-12],"Square both factors of the double-angle identity.",
  "Since ~\\sin(2x)=2\\sin x\\cos x~, its square becomes ~4u^2(1-u^2)~.",
  "The last cosine with dx gives du. Multiplying by three gives ~12u^2-12u^4~, so ~A=12,B=-12~.","ordered");

section("Unwrap a square root",undefined,12,[21,23,24,26],
  "For ~u=\\sqrt{a+bx}~ with non-zero b, the new variable is non-negative. Squaring gives ~x=(u^2-a)/b~ and hence ~dx=(2u/b)\\,du~. This factor of u can cancel a root in the denominator. Check that the original expression is defined over the interval.",
  ["A rational expression in a root","For ~\\int_0^3\\frac{x}{\\sqrt{1+x}}\\,dx~, set ~u=\\sqrt{1+x}~. Then ~x=u^2-1~, ~dx=2u\\,du~ and the limits become 1 and 2. Integrate ~2u^2-2~ to get ~\\left[\\tfrac23u^3-2u\\right]_1^2=\\tfrac83~."]);
ask("Solve and differentiate","For ~u=\\sqrt{1+2x}~, write ~x=A(u^2-1)~ and ~dx=Bu\\,du~. Give A then B.",
  root,start(6,1,0),["1/2",1],"Square first, then differentiate x with respect to u.",
  "The square gives ~u^2=1+2x~, so ~x=\\tfrac12(u^2-1)~.",
  "The derivative is u. Therefore ~dx=u\\,du~, giving ~A=\\tfrac12,B=1~.","ordered");
ask("Select the correct interval","For ~u=\\sqrt{4+x}~ and x running from 0 to 5, give the first then second u bound.",
  root,start(8,0,1),[2,3],"The square-root sign selects the non-negative root.",
  "At zero take ~\\sqrt4=2~. At five take ~\\sqrt9=3~.",
  "The variable increases, so integrate from 2 to 3.","ordered");
ask("Cancel the root","For ~u=\\sqrt{1+2x}~, express ~\\int\\frac{2x}{\\sqrt{1+2x}}\\,dx~ as ~\\int(u^2+k)\\,du~. Find k.",
  root,start(7,1,1),-1,"Replace both 2x and the differential.",
  "Use ~2x=u^2-1~ and ~dx=u\\,du~. The denominator is u.",
  "The factors of u cancel on the domain, leaving ~u^2-1~. Thus ~k=-1~.");
ask("A polynomial in the new variable","Use ~u=\\sqrt{1+x}~ to evaluate ~\\int_0^3\\frac{x}{2\\sqrt{1+x}}\\,dx~.",
  root,start(8,0,0),"4/3","Transform both limits before using the polynomial.",
  "Use ~x=u^2-1~ and ~dx=2u\\,du~. The new bounds are 1 and 2, giving ~\\int_1^2(u^2-1)\\,du~.",
  "The primitive ~\\tfrac13u^3-u~ gives ~\\tfrac23-(-\\tfrac23)=\\tfrac43~.");
ask("A root with a decreasing input","For ~u=\\sqrt{9-2x}~, evaluate ~\\int_0^4\\frac{1}{\\sqrt{9-2x}}\\,dx~.",
  down,start(8,1,1),2,"Check the smaller new endpoint and the sign.",
  "Squaring gives ~dx=-u\\,du~. As x runs from 0 to 4 the positive root runs from 3 to 1.",
  "The integral becomes ~-\\int_3^1 1\\,du=2~.");
ask("An exponential substitution","Use ~u=e^x~ in ~\\int_0^{\\ln 3}\\frac{e^x}{2+e^x}\\,dx=\\ln r~. Give r.",
  extra,start(8,1,1),"5/3","The exponential supplies the differential and is positive.",
  "We have ~du=e^x\\,dx~ and the u bounds are 1 and 3. Integrate ~1/(2+u)~ on that interval.",
  "This gives ~\\ln5-\\ln3=\\ln(5/3)~, so ~r=\\tfrac53~.");
ask("A rational substitution","Use ~u=1/x~ to evaluate ~\\int_1^2\\frac{1}{x^2}(1+\\tfrac1x)^2\\,dx~.",
  down,start(4,0,1),"37/24","The reciprocal decreases and its derivative absorbs the squared denominator.",
  "The u bounds are 1 and ~1/2~. Since ~du=-x^{-2}\\,dx~, the integral is ~\\int_{1/2}^{1}(1+u)^2\\,du~.",
  "Use ~\\tfrac13(1+u)^3~ to get ~\\tfrac13(8-\\tfrac{27}{8})=\\tfrac{37}{24}~.");

section("Audit the change of variable",undefined,7,[28,29,30],
  "Check that each old factor has been replaced, the differential has the correct scale and the limits correspond to the variable of integration. Differentiate indefinite answers. Use sign and size to check definite values.",
  ["Find the lost factor","A candidate for ~\\int xe^{x^2+1}\\,dx~ is ~e^{x^2+1}~. Differentiate to obtain ~2xe^{x^2+1}~, twice the target. Since ~du=2x\\,dx~ for ~u=x^2+1~, the corrected result is ~\\tfrac12e^{x^2+1}+C~."]);
ask("Exit · a leftover factor","Put ~u=x+4~ in ~\\int x(x+4)^2\\,dx~. If a primitive is ~Au^4+Bu^3~, find A then B.",
  extra,start(3,1,0),["1/4","-4/3"],"Solve for x before expanding the product.",
  "Use ~x=u-4~ and ~dx=du~. The new integrand is ~u^3-4u^2~.",
  "A primitive is ~\\tfrac14(x+4)^4-\\tfrac43(x+4)^3~, so ~A=\\tfrac14,B=-\\tfrac43~.","ordered");
ask("Exit · a reversed interval","Use ~u=5-2x~ to evaluate ~\\int_1^2 4(5-2x)^2\\,dx~.",
  down,start(8,1,1),"52/3","Convert 4 dx as one factor.",
  "Use ~4\\,dx=-2\\,du~. The new first limit is 3 and the second is 1.",
  "Reversing gives ~2\\int_1^3u^2\\,du=\\tfrac23(27-1)=\\tfrac{52}{3}~.");
ask("Exit · a power of cosine","With ~u=\\cos x~, evaluate ~\\int_0^{\\pi/2}8\\sin x\\cos^3 x\\,dx~.",
  trig,start(5,1,1),2,"Keep the negative sign until the new limits are written.",
  "The differential gives ~\\sin x\\,dx=-du~ and the endpoints become 1 and 0.",
  "Thus ~-8\\int_1^0u^3\\,du=8\\int_0^1u^3\\,du=2~.");

export const p3SubstitutionDeck=assemble(advancedLessons.find(l=>l.id==="p3Substitution")!,groups,cards,{model:down,seed:start(8,1,0)},{
  hook:"An area above the axis becomes a region below the axis after a change of variable. Follow the direction of the limits to explain why the integral keeps its value.",
  objective:"Use a given substitution to replace the integrand, differential and bounds, including when the new variable decreases.",
  success:"I can remove every x, justify the direction of the limits and check the result in the original variable.",
  codes:"9709 P3 · 3.5 Integration · Integration by substitution",
  homework:"Use ~u=3x+2~ to integrate ~x(3x+2)~. Use ~u=7-x^2~ to evaluate ~\\int_1^2 x(7-x^2)^2\\,dx~. Use ~u=\\sin x~ to evaluate ~\\int_0^{\\pi/2}\\sin^2 x\\cos^3 x\\,dx~.",
  examples,notes:[
    ["Differential","Match the full factor that supplies du."],
    ["Leftover terms","Use the substitution again to remove the old variable."],
    ["Limits","Map the endpoints in their original order."],
    ["Direction","Exchanging limits introduces one minus sign."],
    ["Verification","Differentiate a proposed primitive to recover the original integrand."]
  ]
});
