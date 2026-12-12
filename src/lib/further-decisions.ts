import type { AuthoredCheck } from "./authored-study";

type Decision = readonly [string, string, string, string, string, string];
// Prompt, correct choice, two plausible alternatives, hint, feedback.
// Choice order is rotated server-side and answer keys are never sent in the public DTO.
const maths = (s:string) => s.replace(/\$([^$]+)\$/g, "\\($1\\)");
const chapters:Record<string, Decision[]> = {
  fp1_roots_coefficients:[
    ["A monic cubic has constant term 6. What is the product of its three roots?","−6","6","It depends on the quadratic term.","Look at the constant term in the product of three linear factors.","Write the cubic as $(x-a)(x-b)(x-c)$. At $x=0$ its value is $(-a)(-b)(-c)=-abc=6$, so $abc=-6$. The roots themselves need not all be negative."],
    ["To construct an equation with roots $y=1/(r-2)$, what must you check first?","2 is not an original root.","0 is not an original root.","All original roots are positive.","Which denominator could be zero?","A root equal to 2 has no finite image under this substitution."],
    ["The sum and product of two roots are 5 and 3. What is the sum of their squares?","19","25","22","Expand the square of the sum.","The cross term is twice the product, so subtract 6 from 25."],
  ],
  fp1_rational_introduction:[
    ["The graph of $y=(x^2-9)/(x-3)$ has what feature at $x=3$?","A hole at height 6","A vertical asymptote","A point at height 0","Factor the numerator before taking the limit.","The simplified rule is $x+3$, but the original denominator excludes 3."],
    ["Which line does $y=(2x^2+1)/x$ approach as $x$ grows?","$y=2x$","$y=2$","$x=0$","Divide each term by x.","The difference from $2x$ is $1/x$, which tends to zero."],
    ["At one input, $f(x)=-4$. How many real points does $y^2=f(x)$ have at this input?","None","One","Two","What sign can a real square have?","A real square cannot be negative. The two branches exist only for positive values and meet when the value is zero."],
  ],
  fp1_series_power_sums:[
    ["Write the sum from $r=4$ to $r=n$ using $S_k=u_1+...+u_k$.","$S_n-S_3$","$S_n-S_4$","$S_{n-1}-S_3$","Which is the last excluded term?","Only the first three terms must be removed. The fourth belongs in the sum."],
    ["In the sum of $a_r-a_{r+2}$ from 1 to 10, which negative terms survive cancellation?","$-a_{11}-a_{12}$","$-a_{10}-a_{11}$","$-a_{12}$","List the subscripts in each row.","The negative row runs from 3 to 12. The positive row stops at 10."],
    ["A series has partial sums $S_n=4-1/(n+1)$. When is its error first strictly below 0.1?","$n=10$","$n=9$","$n=11$","Distinguish a strict bound from equality.","At 9 the error equals 0.1. At 10 it is $1/11$, and it decreases thereafter."],
  ],
  fp1_matrices_operations:[
    ["Column vectors are transformed by A first, then B. Which matrix represents both steps?","BA","AB","A + B","Apply both rules to a column vector v.","The image is $B(Av)=(BA)v$."],
    ["A matrix has determinant −3. What happens to a triangle with area 4?","Area 12, orientation reversed","Area −12","Area 12, orientation preserved","Separate the magnitude from the sign.","The absolute determinant scales area. Its negative sign reverses orientation."],
    ["A reflection in the horizontal axis maps the vertical axis to itself. Is every point of the vertical axis fixed?","Only the origin is fixed.","Every point is fixed.","No point is fixed.","Track the image of (0,2).","The image of $(0,y)$ is $(0,-y)$. Only zero gives the same point."],
  ],
  fp1_polar_coordinates:[
    ["With $r=3$ and $\\theta=2\\pi/3$, which Cartesian signs are correct?","Negative x, positive y","Positive x, negative y","Both negative","Locate the angle before calculating.","The angle is in quadrant II, where cosine is negative and sine is positive."],
    ["For $r=4\\cos\\theta$ and $r\\ge0$, which interval traces a full circle once?","$[-\\pi/2,\\pi/2]$","$[0,\\pi]$","$[0,\\pi/2]$","Check both the sign of cosine and the angular width.","Cosine is non-negative throughout $[-\\pi/2,\\pi/2]$. Its endpoints are the pole."],
    ["Two polar curves bound a strip with outer radius R and inner radius r. What is its area per radian?","$(R^2-r^2)/2$","$(R-r)^2/2$","$R-r$","Subtract two sectors with the same angle.","The outer sector contributes $R^2/2$ per radian. Subtract the inner sector separately."],
  ],
  fp1_vectors_fundamentals:[
    ["Two nonzero vectors have scalar product zero. What follows?","They are perpendicular.","They are parallel.","They have equal lengths.","Recall the cosine in the scalar product.","The lengths are nonzero, so the cosine must vanish."],
    ["Which construction gives a direction perpendicular to two non-parallel lines?","Cross their direction vectors.","Add their direction vectors.","Take their scalar product.","Check the type of each result. Can a scalar specify this direction?","The cross product is nonzero and perpendicular to both directions."],
    ["A direction vector has angle 30° to the normal of a plane. What acute angle does the line make with the plane?","60°","30°","90°","Sketch the line, normal and its projection.","The angle to the plane is complementary to the acute angle to the normal."],
  ],
  fp1_induction_principle:[
    ["A claim starts at $n=4$. Which base case is needed if the step is from k to k+1 for $k\\ge4$?","4","1","5","Find the first link in the chain.","Checking 4 starts the chain. The first step then proves 5."],
    ["To prove a claim for every positive integer by ordinary induction, which may you assume in the step?","The claim at an arbitrary k","The claim at k+1","The claim at all integers","Which statement is the target?","Use the claim at k to establish the next case. Assuming the target would be circular."],
    ["A proof checks 1 and shows that the case k implies k+2. Which positive integers are covered?","Odd integers only","All positive integers","Even integers only","Write down the first three indices reached.","The chain runs through 1, 3 and 5. A second base case at 2 would start the even chain."],
  ],
  fp2_hyperbolic_exponential:[
    ["How many real solutions does $\\cosh x=2$ have?","Two","One","None","Think about symmetry and the minimum.","The curve is even and increases from 1 on the positive half-axis. Each side meets height 2 once."],
    ["Which real number cannot be the value of $\\tanh x$ for finite x?","1","0","−0.5","Consider the horizontal asymptotes.","The range is the open interval from −1 to 1."],
    ["If $\\sinh x=-3$, what is $\\cosh x$?","$\\sqrt{10}$","$-\\sqrt{10}$","$\\sqrt8$","Use the identity and check the sign of cosh.","The difference of the squares is 1 and cosh is always positive."],
  ],
  fp2_matrices2_systems:[
    ["A square coefficient matrix is singular. How many solutions can the system have over the reals?","None or infinitely many","Exactly one","Always infinitely many","Consider two parallel lines and two coincident lines.","Singularity rules out uniqueness. Consistency still depends on the constants."],
    ["The columns of P are independent eigenvectors of A in the order of the diagonal entries of D. Which identity follows?","AP = PD","PA = PD","AP = DP","Apply A to each column.","Right multiplication by D scales each column by its corresponding eigenvalue."],
    ["A two-by-two matrix has a repeated eigenvalue and only one independent eigenvector. Can it be diagonalised?","No","Yes, because the eigenvalue is repeated","Yes, if the eigenvalue is nonzero","What must be true of the change-of-basis matrix?","Two independent columns are needed. A single eigendirection cannot supply an invertible basis matrix."],
  ],
  fp2_differentiation_implicit:[
    ["On $x^2+y^2=25$, what is the gradient at (3,4)?","$-3/4$","$3/4$","$-4/3$","Differentiate the entire equation with respect to x.","The derivative is $2x+2yy'=0$, giving $y'=-x/y$."],
    ["For $x=2t$ and $y=t^2$, what is the second derivative of y with respect to x?","$1/2$","1","2","After finding the first derivative, divide its t-derivative by the t-derivative of x.","The first derivative is t. Differentiating with respect to x gives $1/2$."],
    ["The coefficient of $x^3$ in a Maclaurin expansion is 5. What is the third derivative at zero?","30","5","15","Where does the factorial occur?","The coefficient equals the third derivative at zero divided by $3!=6$."],
  ],
  fp2_integration_hyperbolic:[
    ["Which substitution removes the square root $\\sqrt{1+x^2}$ using a hyperbolic identity?","$x=\\sinh u$","$x=\\cosh u$","$x=\\tanh u$","Which difference of two squares equals one?","Then $1+x^2=\\cosh^2u$ and the positive square root is cosh u."],
    ["A curve with $x>0$ is rotated about the y-axis. What radius enters the surface-area integral?","x","y","The distance from the origin","Measure perpendicular to the axis.","The radius is the horizontal distance to the y-axis. Multiply the circumference by the arc element."],
    ["For a strictly increasing continuous function on [0,1], which equal-width rectangle sum underestimates its integral?","Left endpoints","Right endpoints","Both","Look at the value at the start of a single interval.","The left endpoint is the minimum on each subinterval, so its product with the width is a lower estimate."],
  ],
  fp2_complex_powers:[
    ["How far apart in angle are consecutive fifth roots of a nonzero complex number?","$2\\pi/5$","$\\pi/5$","$5\\pi/2$","One full turn is divided into five equal gaps.","The arguments differ by a multiple of a full turn before dividing by five."],
    ["If $z^3=i/8$, what is the modulus of each root?","$1/2$","$1/8$","2","Take moduli first.","Cubing the modulus gives $1/8$. Its positive cube root is $1/2$."],
    ["Which point is the centre of the four roots of $(z+2-i)^4=16$?","$-2+i$","$2-i$","0","Which translation would put the centre at the origin?","Writing $w=z+2-i$ gives a square centred at zero in the w-plane. Translate back by $-2+i$."],
  ],
  fp2_ode_first:[
    ["For $xy'+2y=x$ with $x>0$, which integrating factor works?","$x^2$","$e^{2x}$","$1/x^2$","First make the coefficient of the derivative equal to one.","The coefficient of y is $2/x$, so its integral is twice the natural logarithm of x."],
    ["The auxiliary equation has a repeated root 3. The forcing is $e^{3x}$. Which trial term avoids overlap?","$Ax^2e^{3x}$","$Ae^{3x}$","$Axe^{3x}$","Write down both complementary terms.","The first two powers of x already occur in the complementary solution. The quadratic factor gives a new trial."],
    ["For $y=A\\cos(2x)+B\\sin(2x)$ the data are $y(0)=3$, $y'(0)=-4$. Find B.","−2","−4","3","Differentiate the sine term including the factor from its argument.","At zero the derivative is $2B$. Thus $2B=-4$."],
  ],
};

type Starter = readonly [string,string,string,string];
const entrance:Record<string,Starter[]> = {
  fp1_roots_coefficients:[
    ["Solve $3(2x-1)=9$.","2","Undo the multiplication by 3.","Divide by 3 and solve $2x-1=3$."],
    ["The sum of the roots of $x^2-7x+6=0$ is needed. Find it without solving the equation.","7","Look at the sign of the coefficient of x.","For a monic quadratic the sum is the negative of the linear coefficient."],
    ["For which x is $(x+2)/(2x-5)$ undefined?","5/2","Check the denominator.","Solve $2x-5=0$, which gives $x=5/2$."],
    ["A sequence begins 2, 5, 8 and continues with a constant difference. Find its tenth term.","29","How many increases occur?","There are nine increases of 3 after the first term."],
    ["Find the coefficient of $x^2$ in $(1+2x)^3$.","12","Choose two of the three factors to supply the variable.","Three choices each contribute a coefficient of 4."],
    ["Convert 135 degrees into radians. Give the coefficient of $\\pi$.","3/4","A half-turn is 180 degrees.","Divide 135 by 180 to get $3/4$."],
    ["A point moves from (2,−1) to (−1,3). Find the length of its displacement.","5","Use the changes in both coordinates.","The components are −3 and 4. Their squares sum to 25."],
    ["If $f(x)=2x-1$ and $g(x)=x^2$, find $g(f(-1))$.","9","Evaluate the inner function first.","The inner value is −3. Its square is 9."],
    ["A curve has equation $y=x^2-4x+3$. Find the x-coordinate of its minimum.","2","Complete the square.","Writing the curve as $y=(x-2)^2-1$ places the minimum at $x=2$."],
    ["A statement holds at every integer from 4 to 11 inclusive. How many cases is that?","8","Count both endpoints.","Subtract 4 from 11 and add one for the inclusive count."],
  ],
  fp2_hyperbolic_exponential:[
    ["Find $x$ if $e^{2x}=e^6$.","3","Compare exponents.","The exponential is one-to-one, so $2x=6$."],
    ["Find the derivative of $\\ln(3x)$ at $x=2$.","1/2","Apply the chain rule.","The derivative is $3/(3x)=1/x$."],
    ["Find the determinant of the matrix with rows (1,2) and (3,4).","-2","Subtract the off-diagonal product from the main diagonal product.","The determinant is $4-6=-2$."],
    ["The equations $x+y=4$ and $x-y=2$ hold. Find y.","1","Subtract the equations.","Subtracting gives $2y=2$."],
    ["For $x=t^2,y=t^3$, find the gradient at $t=2$.","3","Divide the derivatives with respect to t.","At $t=2$ the derivatives of y and x are 12 and 4."],
    ["Find the coefficient of $x^2$ in $(1-x)^4$.","6","Choose two negative x factors.","There are six choices. The two negative signs cancel."],
    ["Evaluate $\\int_0^2(3x^2-1)\\,dx$.","6","Integrate before using the endpoints.","The antiderivative $x^3-x$ gives 6 at the upper bound and zero at the lower."],
    ["Given $i^2=-1$, evaluate $i^{18}$.","-1","Group powers in fours.","Four complete cycles leave $i^2=-1$."],
    ["A point in the complex plane represents $3-4i$. Find its distance from zero.","5","Consider the right triangle formed by its coordinates.","The squared distance is $9+16=25$."],
    ["If $y'=2x$ and $y(1)=5$, find $y(0)$.","4","Keep the constant when integrating.","The family is $y=x^2+C$. The value at 1 gives $C=4$."],
  ],
};

export function pureDecisions(id:string):AuthoredCheck[] {
  const decisions = chapters[id] ?? [];
  return decisions.map(([question,right,wrong,other,hint,explanation],i)=>{
    const j=(i*2+id.length)%3;
    const choices = [wrong,other];
    choices.splice(j,0,right);
    const options=Object.fromEntries(choices.map((choice,k)=>["ABC"[k],maths(choice)]));
    return {
      kind:"check",id:"decision-"+(i+1),title:"Choose a first step · "+(i+1),
      prompt:maths("<p>"+question+"</p>"),hint:maths("<p>"+hint+"</p>"),
      field:{key:"choice",label:"Choose one",type:"choice",options,expected:"ABC"[j]},
      solution:maths("<p>"+explanation+"</p>"),
    };
  });
}

export function pureEntrance(id:string):AuthoredCheck[] {
  return (entrance[id] ?? []).map(([prompt,expected,hint,solution],i)=>({
    kind:"check",id:"entry-"+(i+1),title:"Starting point · "+(i+1),
    prompt:maths("<p>"+prompt+"</p>"),hint:maths("<p>"+hint+"</p>"),
    field:{key:"value",label:"Your answer",type:"number",expected},
    solution:maths("<p>"+solution+"</p>"),
  }));
}
