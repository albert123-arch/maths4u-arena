import {advancedLessons} from "./public-advanced-lessons";
import type {P3PartsModel} from "./public-p3-integration-by-parts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3PartsModel>();
const growth="p3ExpProduct",wave="p3TrigProduct",again="p3PartsTwice",log="p3LogProduct",arc="p3InverseProduct";
const start=(...v:number[])=>[...v,0];

section("Reverse the product rule",undefined,10,[1,3,5],
  "Write the integrand as ~uv'~. Rearrange ~(uv)'=u'v+uv'~ to get ~\\int uv'\\,dx=uv-\\int u'v\\,dx~. Choose u to simplify when differentiated and take a convenient primitive v of the other factor. For limits a to b, use the change ~[uv]_a^b~ and keep the same limits on the remainder.",
  ["One factor disappears","For ~\\int xe^x\\,dx~, set ~u=x~, ~v'=e^x~. Then ~u'=1~, ~v=e^x~, giving ~xe^x-\\int e^x\\,dx=(x-1)e^x+C~. The derivative is ~e^x+(x-1)e^x=xe^x~."]);
ask("Which part gets simpler?","To integrate ~xe^x~, which choice of u removes the linear factor from the remaining integral?",
  growth,start(4,0,0),"x","Compare the derivatives of the two factors.",
  "Take ~u=x~ so that ~u'=1~. The other factor has primitive ~v=e^x~.",
  "The remaining integrand is ~u'v=e^x~. Differentiating the exponential instead would leave a quadratic factor.",["x","The exponential","The whole product"]);
ask("Integrate twice","Write ~\\int xe^{3x}\\,dx=(Ax+B)e^{3x}+C~. Find A then B.",
  growth,start(2,0,0),["1/3","-1/9"],"Each integration of the exponential contributes a factor of one third.",
  "Use ~u=x~, ~v=\\tfrac13 e^{3x}~. This gives ~\\tfrac13xe^{3x}-\\tfrac13\\int e^{3x}\\,dx~.",
  "The result is ~\\left(\\tfrac13x-\\tfrac19\\right)e^{3x}+C~. Hence ~A=\\tfrac13,B=-\\tfrac19~.","ordered");
ask("A decaying factor","Find A and then B if ~\\int xe^{-x}\\,dx=(Ax+B)e^{-x}+C~.",
  growth,start(6,1,0),[-1,-1],"First integrate the exponential, including its negative rate.",
  "With ~u=x~ and ~v=-e^{-x}~, the product is ~-xe^{-x}~ and we add ~\\int e^{-x}\\,dx~.",
  "That last integral gives ~-e^{-x}+C~. Thus the result is ~-(x+1)e^{-x}+C~.","ordered");
ask("Do both endpoints count?","Find ~\\int_0^1 xe^x\\,dx~ exactly.",
  growth,start(4,0,1),1,"A zero at the upper endpoint does not make the integral zero.",
  "Parts with ~u=x~, ~v=e^x~ gives ~[(x-1)e^x]_0^1~.",
  "At 1 the value is 0 and at 0 it is ~-1~. The difference is ~0-(-1)=1~.");
ask("Change the primitive","For ~u=x~ on ~[0,2]~, replace ~v=e^x~ by ~e^x+1~. Give the increases in ~[uv]_0^2~ and ~\\int_0^2 u'v\\,dx~, in that order.",
  growth,start(8,0,0),[2,2],"Compare just the terms supplied by the extra 1. Try the switch in the model.",
  "The product gains ~[x]_0^2=2~. The remaining integral gains ~\\int_0^2 1\\,dx=2~.",
  "Both increases are 2. They cancel in the difference, so the original integral is unchanged.","ordered");

section("Follow the signs through a turn",undefined,10,[6,7,9,10],
  "Work in radians. A primitive of ~\\sin kx~ is ~-\\tfrac1k\\cos kx~ and a primitive of ~\\cos kx~ is ~\\tfrac1k\\sin kx~ for ~k\\ne0~. Keep the minus sign in the parts rule separate from these signs. A definite integral measures signed change.",
  ["Sine with a linear weight","Take ~u=x~, ~v=-\\tfrac12\\cos 2x~ for ~\\int x\\sin 2x\\,dx~. The result is ~-\\tfrac12x\\cos 2x+\\tfrac12\\int\\cos 2x\\,dx~, hence ~-\\tfrac12x\\cos 2x+\\tfrac14\\sin 2x+C~."]);
ask("The cosine partner","For ~\\int x\\cos 2x\\,dx=Ax\\sin 2x+B\\cos 2x+C~, find A then B.",
  wave,start(6,1,0),["1/2","1/4"],"Why is the second coefficient positive?",
  "Set ~u=x~, ~v=\\tfrac12\\sin 2x~. Subtract ~\\tfrac12\\int\\sin 2x\\,dx~ from ~\\tfrac12x\\sin 2x~.",
  "A primitive of sine here is ~-\\tfrac12\\cos 2x~. Subtracting gives ~A=\\tfrac12,B=\\tfrac14~.","ordered");
ask("A quarter turn","Evaluate ~\\int_0^{\\pi/4} x\\sin 2x\\,dx~.",
  wave,start(3,0,0),"1/4","Evaluate both parts of the primitive at the two endpoints.",
  "Parts gives ~[-\\tfrac12x\\cos 2x+\\tfrac14\\sin 2x]_0^{\\pi/4}~.",
  "The product term vanishes at both ends. The sine changes from 0 to 1, leaving ~\\tfrac14~.");
ask("Repair a sign","Find B so that ~-\\tfrac13 x\\cos 3x+B\\sin 3x~ differentiates to ~x\\sin 3x~.",
  wave,start(5,0,1),"1/9","Collect the unwanted cosine terms.",
  "The derivative is ~x\\sin 3x+(-\\tfrac13+3B)\\cos 3x~.",
  "The cosine coefficient must be zero. Thus ~3B=\\tfrac13~ and ~B=\\tfrac19~.");
ask("More weight on negative values","Find the signed integral ~\\int_0^{\\pi/2} x\\cos 2x\\,dx~.",
  wave,start(7,1,0),"-1/2","On the second half, x is larger and the cosine is negative.",
  "Integrate by parts to get ~[\\tfrac12x\\sin 2x+\\tfrac14\\cos 2x]_0^{\\pi/2}~.",
  "The endpoint values are ~-\\tfrac14~ and ~\\tfrac14~. Subtract to obtain ~-\\tfrac12~.");
ask("Area across a crossing","The area between ~y=x\\cos 2x~ and the x-axis from 0 to ~\\tfrac\\pi2~ is ~A\\pi~. Find A.",
  wave,start(6,1,1),"1/4","Split at the zero of cosine inside the interval.",
  "The primitive ~F(x)=\\tfrac12x\\sin 2x+\\tfrac14\\cos 2x~ takes values ~\\tfrac14,\\tfrac\\pi8,-\\tfrac14~ at ~0,\\tfrac\\pi4,\\tfrac\\pi2~.",
  "The curve changes from positive to negative. Add ~\\tfrac\\pi8-\\tfrac14~ and ~\\tfrac\\pi8+\\tfrac14~ to get ~\\tfrac\\pi4~.");

section("Lower a power twice",undefined,10,[11,12,14,15],
  "If a polynomial factor remains after one use of parts, apply the rule again to the new integral. Write this second integral on its own line and substitute the entire expression back in brackets. Differentiate the final expression to check cancellation.",
  ["A quadratic times growth","For ~I=\\int x^2e^x\\,dx~, first obtain ~x^2e^x-2\\int xe^x\\,dx~. The inner primitive is ~(x-1)e^x~. Therefore ~I=(x^2-2x+2)e^x+C~."]);
ask("The first reduction","Write ~\\int x^2e^{-x}\\,dx=-x^2e^{-x}+A\\int xe^{-x}\\,dx~ up to a constant. Find A.",
  again,start(8,1,0),2,"Combine the sign of v with the subtraction in the rule.",
  "Use ~u=x^2~, ~u'=2x~ and ~v=-e^{-x}~.",
  "The remainder is subtracted, so ~-\\int 2x(-e^{-x})\\,dx=2\\int xe^{-x}\\,dx~.");
ask("Finish the reduction","For ~\\int x^2 e^{-x}\\,dx=(-x^2+Ax+B)e^{-x}+C~, give A then B.",
  again,start(5,1,0),[-2,-2],"Use parts again on the product with just one power of x.",
  "The first step gives ~-x^2e^{-x}+2\\int xe^{-x}\\,dx~. The inner integral is ~-(x+1)e^{-x}+C~.",
  "Multiply the entire bracket by 2. The polynomial is ~-x^2-2x-2~, giving ~A=B=-2~.","ordered");
ask("Recover a starting value","A function satisfies ~F'(x)=x^2 e^x~ and ~F(0)=7~. Find C in ~F(x)=(x^2-2x+2)e^x+C~.",
  again,start(0,0,0),5,"What is the value of the exponential at zero?",
  "Substituting ~x=0~ gives ~F(0)=2e^0+C=2+C~.",
  "Since ~2+C=7~, the required constant is 5.");
ask("Two endpoint terms","Express ~\\int_0^2 x^2e^{-x}\\,dx~ as ~A+Be^{-2}~ with integer coefficients. Give A then B.",
  again,start(8,1,1),[2,-10],"The primitive is negative at both endpoints.",
  "Twice using parts gives ~[-(x^2+2x+2)e^{-x}]_0^2~.",
  "This is ~-10e^{-2}-(-2)=2-10e^{-2}~. Thus ~A=2,B=-10~.","ordered");
ask("A faster exponential","Let ~F(x)=(Ax^2+Bx+D)e^{2x}~ with ~F'(x)=x^2e^{2x}~. Find A, B, D in order.",
  again,start(3,0,0),["1/2","-1/2","1/4"],"Differentiate the proposed answer and compare the three coefficients.",
  "After removing ~e^{2x}~, compare ~2Ax^2+(2A+2B)x+B+2D~ with ~x^2~.",
  "Solve ~2A=1~, ~2A+2B=0~, ~B+2D=0~ in turn to get ~\\tfrac12,-\\tfrac12,\\tfrac14~.","ordered");

section("Expose a hidden factor of one",undefined,9,[16,18,20],
  "On ~x>0~, write ~\\ln x~ as ~1\\cdot\\ln x~. Take the logarithm as u because its derivative is ~\\tfrac1x~. If a power of x already multiplies the logarithm, integrate that power to find v. Always check the domain before using the limits.",
  ["A logarithm on its own","For ~\\int\\ln x\\,dx~, let ~u=\\ln x~ and ~v'=1~. Then ~v=x~, so the remaining integrand is ~x\\cdot\\tfrac1x=1~. The result is ~x\\ln x-x+C~."]);
ask("Zero at the top","Find the exact value of ~\\int_1^e\\ln x\\,dx~.",
  log,start(7,0,0),1,"Use the product x times the logarithm, then subtract x.",
  "Parts gives ~[x\\ln x-x]_1^e~. At e the two terms cancel.",
  "The lower value is ~-1~, giving ~0-(-1)=1~.");
ask("Inside a logarithm","For positive x write ~\\int \\ln(5x)\\,dx=x\\ln(5x)+Ax+C~. Find A.",
  log,start(4,0,1),-1,"Differentiate the logarithm carefully before cancelling x.",
  "By the chain rule ~\\tfrac{d}{dx}\\ln(5x)=\\tfrac{5}{5x}=\\tfrac1x~.",
  "Parts leaves ~x\\ln(5x)-\\int 1\\,dx~, so ~A=-1~.");
ask("Add a linear weight","For ~x>0~, express ~\\int x\\ln x\\,dx~ as ~Ax^2\\ln x+Bx^2+C~. Give A then B.",
  log,start(5,1,0),["1/2","-1/4"],"Keep the logarithm as u and integrate the x.",
  "With ~v=\\tfrac12x^2~, the product is ~\\tfrac12x^2\\ln x~ and the remaining integrand is ~\\tfrac12x~.",
  "Subtracting its integral gives ~\\tfrac12x^2\\ln x-\\tfrac14x^2+C~.","ordered");
ask("A cubic weight","For ~x>0~, the primitive of ~x^3\\ln x~ has the form ~\\tfrac14x^4\\ln x+Bx^4+C~. Find B.",
  log,start(8,1,1),"-1/16","Integrate the cubic both before and after multiplying by the derivative of the logarithm.",
  "With ~v=\\tfrac14x^4~, the remainder is ~\\int \\tfrac14x^3\\,dx~.",
  "This is ~\\tfrac1{16}x^4+C~ and it is subtracted. Hence ~B=-\\tfrac1{16}~.");
ask("Logarithm below the axis","From ~x=\\tfrac1e~ to ~x=1~, the area between ~y=\\ln x~ and the axis is ~1+\\tfrac{A}{e}~ for an integer A. Find A.",
  log,start(2,0,0),-2,"The logarithm is negative between the limits. Find the signed integral first.",
  "Evaluate ~[x\\ln x-x]_{1/e}^{1}=-1+\\tfrac2e~ because ~\\ln(1/e)=-1~.",
  "Reverse the sign for geometric area. It is ~1-\\tfrac2e~, giving ~A=-2~.");

section("Choose a productive method",undefined,14,[21,23,24,27],
  "Check for an inner derivative first. A trig square suggests an identity. A rational function may need division or partial fractions. When a factor becomes simpler on differentiation, try parts. Here ~\\tan^{-1}x~ means the inverse tangent in radians, with derivative ~\\tfrac1{1+x^2}~.",
  ["Inverse tangent without a multiplier","Use ~u=\\tan^{-1}x~, ~v=x~. The remainder in ~\\int\\tan^{-1}x\\,dx~ is ~\\int\\tfrac{x}{1+x^2}\\,dx~. Its numerator is half the denominator derivative, so the answer is ~x\\tan^{-1}x-\\tfrac12\\ln(1+x^2)+C~."]);
ask("What remains after parts?","For ~\\int x\\tan^{-1}x\\,dx~, choose ~u=\\tan^{-1}x~ and ~v'=x~. Write ~u'v=\\tfrac{Ax^2}{1+x^2}~ and find A.",
  arc,start(4,0,0),"1/2","Integrate x first. The question asks for the integrand before subtraction.",
  "We have ~u'=\\tfrac1{1+x^2}~ and ~v=\\tfrac12x^2~.",
  "Multiplying gives ~u'v=\\tfrac{x^2}{2(1+x^2)}~, hence ~A=\\tfrac12~.");
ask("Make the division","Write ~\\tfrac{x^2}{1+x^2}=A+\\tfrac B{1+x^2}~ for constants A and B. Give A then B.",
  arc,start(6,0,1),[1,-1],"Make a copy of the denominator in the numerator.",
  "Split ~x^2=(1+x^2)-1~.",
  "After division the result is ~1-\\tfrac1{1+x^2}~, so ~A=1,B=-1~.","ordered");
ask("Reassemble the primitive","Write ~\\int x\\tan^{-1}x\\,dx=A(x^2+1)\\tan^{-1}x+Bx+C~. Find A then B.",
  arc,start(7,0,0),["1/2","-1/2"],"Use the quotient and the fraction separately in the remaining integral.",
  "Parts gives ~\\tfrac12x^2\\tan^{-1}x-\\tfrac12\\int(1-\\tfrac1{1+x^2})\\,dx~.",
  "The subtracted term is ~\\tfrac12(x-\\tan^{-1}x)~. Collect inverse tangents to obtain ~A=\\tfrac12,B=-\\tfrac12~.","ordered");
ask("A definite inverse tangent","Write ~\\int_0^1 x\\tan^{-1}x\\,dx~ as ~A\\pi+B~ with rational coefficients. Give A then B.",
  arc,start(4,0,1),["1/4","-1/2"],"Use the angle whose tangent is 1.",
  "Parts and division give ~[\\tfrac12(x^2+1)\\tan^{-1}x-\\tfrac12 x]_0^1~.",
  "The lower value is 0. At 1 use ~\\tan^{-1}1=\\tfrac\\pi4~ to obtain ~\\tfrac\\pi4-\\tfrac12~.","ordered");
ask("Double the argument","For ~\\int x\\tan^{-1}(2x)\\,dx~, write the result as ~\\left(\\tfrac{x^2}{2}+A\\right)\\tan^{-1}(2x)+Bx+C~. Find A then B.",
  arc,start(5,1,0),["1/8","-1/4"],"The derivative of inverse tangent now has a factor of 2 in the numerator.",
  "Take ~v=\\tfrac12x^2~. Subtract the integral of ~\\tfrac{x^2}{1+4x^2}=\\tfrac14(1-\\tfrac1{1+4x^2})~.",
  "That integral is ~\\tfrac14x-\\tfrac18\\tan^{-1}(2x)~. Combine with the product to get ~A=\\tfrac18,B=-\\tfrac14~.","ordered");
ask("Choose before expanding","Which first step removes the product in ~\\int x e^{x^2+2}\\,dx~ immediately?",
  growth,start(6,0,1),"Substitute the exponent","Compare x with the derivative of the entire exponent.",
  "The derivative of ~x^2+2~ is ~2x~. Put ~w=x^2+2~ to obtain ~\\tfrac12\\int e^w\\,dw~.",
  "This gives ~\\tfrac12e^{x^2+2}+C~ directly.",["Differentiate x in parts","Substitute the exponent","Use partial fractions"]);
ask("Select the useful opening moves","Which two expressions give a simpler integral after applying parts to the displayed product?",
  wave,start(4,0,0),"x sin(2x)|x² exp(−x)","Try lowering the degree of a polynomial without complicating the other factor.",
  "In ~x\\sin 2x~ the derivative of x is 1. In ~x^2e^{-x}~ differentiating the square leaves a linear factor.",
  "For ~x e^{x^2}~ the inner derivative is available. For ~\\sin^2 x~, the identity ~\\tfrac12(1-\\cos 2x)~ works directly. Parts using the two sines gives another square.",["x sin(2x)","x exp(x²)","x² exp(−x)","sin²(x)"]);

section("Exit check",undefined,7,[28,29,30],
  "Decide on the method before calculating. Check the final derivative, the sign of a definite result and whether the lower endpoint contributes. State the constant for an indefinite answer.",
  ["Catch a missing factor","A proposed primitive of ~x\\cos 3x~ is ~\\tfrac13x\\sin 3x+\\tfrac13\\cos 3x~. Its derivative has an unwanted ~-\\tfrac23\\sin 3x~. Replace the second coefficient by ~\\tfrac19~ so the sine terms cancel."]);
ask("Exit · a shifted weight","Evaluate ~\\int_0^1 (x+1)e^{-x}\\,dx~ in the form ~A+\\tfrac Be~ with integer coefficients. Give A then B.",
  growth,start(4,1,0),[2,-3],"The derivative of the entire first factor is 1.",
  "Parts gives ~-(x+1)e^{-x}+\\int e^{-x}\\,dx=-(x+2)e^{-x}+C~.",
  "Subtract the lower value ~-2~ from ~-\\tfrac3e~ to obtain ~2-\\tfrac3e~.","ordered");
ask("Exit · a half turn","For ~\\int_0^{\\pi/3}x\\sin 3x\\,dx=A\\pi~, find A.",
  wave,start(4,0,1),"1/9","At both endpoints the sine is zero.",
  "Using ~v=-\\tfrac13\\cos 3x~ gives ~[-\\tfrac13x\\cos 3x+\\tfrac19\\sin 3x]_0^{\\pi/3}~.",
  "Only the upper product remains. As ~\\cos\\pi=-1~, the result is ~\\tfrac\\pi9~.");
ask("Exit · compare two methods","For positive x write ~\\int x^2\\ln x\\,dx=Ax^3\\ln x+Bx^3+C~. Give A then B.",
  log,start(6,1,0),["1/3","-1/9"],"Which factor becomes simpler on differentiation?",
  "Taking ~u=\\ln x~, ~v=\\tfrac13x^3~ leaves ~\\tfrac13\\int x^2\\,dx~ to subtract. Differentiating the square instead would require a logarithmic integral for v.",
  "The primitive is ~\\tfrac13x^3\\ln x-\\tfrac19x^3+C~, so ~A=\\tfrac13,B=-\\tfrac19~.","ordered");

export const p3PartsDeck=assemble(advancedLessons.find(l=>l.id==="p3Parts")!,groups,cards,{model:growth,seed:start(4,0,0)},{
  hook:"Two students choose different primitives of the same exponential. Add 1 to one primitive in the model. Can both students get the same definite integral?",
  objective:"Select a useful pair of factors, use integration by parts once or twice and decide when another method is quicker.",
  success:"I can check a primitive by differentiation, subtract endpoint values in order and split an area at a crossing.",
  codes:"9709 P3 · 3.5 Integration · Integration by parts and method selection",
  homework:"Integrate ~x\\cos 4x~ and check the derivative. Evaluate ~\\int_1^2 x\\ln x\\,dx~. Use parts twice for ~\\int_0^1 x^2e^{-2x}\\,dx~.",
  examples,notes:[
    ["Choice","Look for an inner derivative before using parts."],
    ["Product rule","Subtract the integral of the differentiated first factor times the integrated second factor."],
    ["Repeat","Reduce a polynomial one degree at a time."],
    ["Logarithms","A factor of 1 can supply a useful primitive."],
    ["Limits","Use the same bounds on the product and the remainder."]
  ]
});
