// Synthetic, owner-only practice. Keep feedback on the server until the learner asks.
export type SampleCourse = "9231" | "9709";
type Step = { label: string; check: string; mistake: string };
export type TutorSample = {
  course: SampleCourse;
  paper: string;
  section: string;
  title: string;
  prompt: string;
  explain: string;
  hint: string;
  example: string;
  steps: Record<string, Step>;
};

export const tutorSamples = {
  "sample-vectors": {
    course: "9231", paper: "fp1", section: "6.1", title: "Perpendicular vectors",
    prompt: "Two non-zero vectors have components ~(2,-1,3)~ and ~(1,k,2)~. Find ~k~ if the vectors are perpendicular.",
    explain: "The scalar product measures how much two directions align. What is the cosine of a right angle?",
    hint: "Multiply matching components and add the three products. What value must that sum have?",
    example: "For perpendicular vectors ~(1,2)~ and ~(6,t)~, the scalar product gives ~6+2t=0~. Solve this equation, then try the three-component case.",
    steps: {
      scalar: {label:"Set the scalar product to zero",check:"That condition works for perpendicular vectors. Write the three products with their signs.",mistake:"The condition is correct. Check the product of the second components before looking for an error elsewhere."},
      vector: {label:"Set the vector product to zero",check:"A zero vector product indicates parallel non-zero vectors. Which product uses the cosine of the angle?",mistake:"The vector product involves sine. Sine is zero for parallel directions, not at a right angle. Try the scalar product."},
    },
  },
  "sample-hyperbolic": {
    course: "9231", paper: "fp2", section: "1.1", title: "Hyperbolic functions",
    prompt: "Given that ~e^x=5~, find the exact value of ~\\sinh x~.",
    explain: "Hyperbolic sine is half the difference between ~e^x~ and ~e^{-x}~. Express the second term using the first.",
    hint: "The product ~e^x e^{-x}~ is 1. What does that tell you about ~e^{-x}~?",
    example: "If ~e^u=3~, then ~\\sinh u=(3-1/3)/2~. Combine the fractions before dividing by two.",
    steps: {
      negative: {label:"Negate the exponential",check:"Check your proposed value against ~e^x e^{-x}=1~. Does the product work?",mistake:"A negative exponent means the reciprocal of the power. Put the exponential in the denominator."},
      reciprocal: {label:"Take the reciprocal",check:"That gives the second exponential. Subtract it from the first, then halve the difference.",mistake:"The reciprocal is correct. Check the sign between the exponentials to distinguish hyperbolic sine from hyperbolic cosine."},
    },
  },
  "sample-density": {
    course: "9231", paper: "fs", section: "1.1", title: "Probability density",
    prompt: "A continuous measurement has constant density 0.25 between 0 and 4 and zero elsewhere. Find the probability that it lies between 1 and 2.",
    explain: "You need the probability of a value between two limits. Mark both limits on the horizontal axis.",
    hint: "Which part of the area under the density lies between the two limits? Shade just that region.",
    example: "Imagine a constant density of 0.2 from 0 to 5. Sketch the rectangle between 1 and 3. What is its width?",
    steps: {
      area: {label:"Use area",check:"Area is the right quantity. Find the width of the shaded rectangle.",mistake:"The method is sound. Check whether you used the event interval or the entire base of the graph."},
      height: {label:"Use height alone",check:"A height alone is a density. What width do you need to calculate the area?",mistake:"Here the interval has width one, so height and area happen to agree numerically. Would height alone work between 1 and 3?"},
    },
  },
  "sample-projectile": {
    course: "9231", paper: "fm", section: "1.1", title: "Projectile components",
    prompt: "A ball is launched at ~18\\,\\mathrm{m\\,s^{-1}}~ at ~35^\\circ~ above the horizontal. Find its initial vertical velocity.",
    explain: "The initial velocity forms the hypotenuse of a right triangle. Which side represents the upward motion?",
    hint: "Mark the angle from the horizontal. Is the vertical component opposite or adjacent to it?",
    example: "For a launch at ~12\\,\\mathrm{m\\,s^{-1}}~ and ~30^\\circ~ above the horizontal, the upward component is ~12\\sin 30^\\circ~. Sketch that triangle.",
    steps: {
      cosine: {label:"Use cosine of the given angle",check:"With this angle, cosine selects the horizontal component. Label the opposite side.",mistake:"The angle is measured from the horizontal. Cosine would give the vertical component if the angle were measured from the vertical. Recheck the reference line."},
      sine: {label:"Use sine of the given angle",check:"That selects the upward component. Multiply by the speed and include the units.",mistake:"The component choice is sound. Check that your calculator is in degrees and that you are using the launch speed."},
    },
  },
  "sample-discriminant": {
    course: "9709", paper: "p1", section: "1.3", title: "Repeated roots",
    prompt: "Find ~k~ so that ~2x^2-8x+k=0~ has exactly one distinct real root.",
    explain: "One distinct root means the parabola touches the horizontal axis. What happens to the square root in the quadratic formula?",
    hint: "Identify ~a~, ~b~ and ~c~. Which condition on ~b^2-4ac~ makes both roots coincide?",
    example: "For ~x^2+6x+m=0~, a repeated root requires ~36-4m=0~. Compare the leading coefficient with yours.",
    steps: {
      zero: {label:"Set the discriminant to zero",check:"That gives a repeated root. Substitute the three coefficients, keeping the leading coefficient.",mistake:"Your condition is correct. Check whether you squared the entire negative coefficient and included the factor ~a~."},
      positive: {label:"Make the discriminant positive",check:"A positive discriminant gives two distinct real roots. What makes the two formula branches equal?",mistake:"A positive discriminant keeps the two roots apart. Sketch how a parabola with a repeated root meets the axis."},
    },
  },
  "sample-chain": {
    course: "9709", paper: "p2", section: "4.1", title: "The chain rule",
    prompt: "Differentiate ~y=e^{3x-2}~ with respect to ~x~.",
    explain: "Think of the exponent as an inner function ~u~. How do you combine the rates ~dy/du~ and ~du/dx~?",
    hint: "Write ~u=3x-2~. Find its derivative before differentiating the exponential.",
    example: "For ~y=e^{5x+1}~, the inner derivative is 5. The chain rule gives ~5e^{5x+1}~. Identify the corresponding multiplier in your question.",
    steps: {
      unchanged: {label:"Copy the exponential only",check:"That accounts for the derivative with respect to the exponent. How quickly does the exponent change with ~x~?",mistake:"The rule for ~e^x~ assumes the exponent changes at unit rate. Differentiate your exponent and include its rate."},
      multiply: {label:"Multiply by the inner derivative",check:"That is the chain rule. Keep the original exponent when you combine the two factors.",mistake:"The method is sound. Check that the multiplier is the derivative of the exponent and that the constant inside the exponential is retained."},
    },
  },
  "sample-modulus": {
    course: "9709", paper: "p3", section: "1.1", title: "Modulus graphs",
    prompt: "Sketch ~y=|2x-6|~ and identify the vertex.",
    explain: "The modulus returns a non-negative value. Which part of the original line already has non-negative height?",
    hint: "First draw ~y=2x-6~. Find where it crosses the horizontal axis, then consider the negative heights.",
    example: "For ~y=|x+2|~, the line crosses the axis at ~x=-2~. Reflect only the part below the axis. Try the same construction.",
    steps: {
      reflect: {label:"Reflect only negative heights",check:"Yes. The vertex is the point where the reflection begins. Find the intercept of the original line.",mistake:"The reflection rule is right. Check the point where the expression inside the modulus changes sign."},
      all: {label:"Reflect the entire line",check:"Reflecting the entire line changes positive heights too. What should the modulus do to those heights?",mistake:"Modulus preserves positive values. Keep that part fixed and reflect only the portion below the horizontal axis."},
    },
  },
  "sample-resolve": {
    course: "9709", paper: "m1", section: "1.2", title: "Resolving forces",
    prompt: "A rope pulls a crate with a force of ~40\\,\\mathrm{N}~ directed ~25^\\circ~ above the horizontal. Find the horizontal component of the pull.",
    explain: "The pull splits into a horizontal and a vertical force. Mark the angle between the rope and the horizontal.",
    hint: "As the angle approaches zero the horizontal component approaches the whole pull. Which ratio behaves like that?",
    example: "A ~16\\,\\mathrm{N}~ pull at ~60^\\circ~ above the horizontal has horizontal component ~16\\cos 60^\\circ~. Identify the adjacent side in your triangle.",
    steps: {
      adjacent: {label:"Use the adjacent side",check:"The horizontal side is adjacent to the angle. Use the force as the hypotenuse.",mistake:"Your side is correct. Check that you multiplied the force by the ratio, and express the result in newtons."},
      opposite: {label:"Use the opposite side",check:"The opposite side is vertical here. Which side runs along the ground?",mistake:"You selected the component perpendicular to the ground. Trace the angle from the horizontal and mark its adjacent side."},
    },
  },
  "sample-quartiles": {
    course: "9709", paper: "s1", section: "1.1", title: "Quartiles",
    prompt: "Find the interquartile range of the data ~9,2,7,1,6,4,8,3~.",
    explain: "The interquartile range measures the spread of the middle half. Start by ordering all eight observations.",
    hint: "Split the ordered list into two groups of four. Which two middle values determine the median of each group?",
    example: "For the ordered data ~2,4,6,8,10,12,14,16~, the lower quartile is the mean of 4 and 6. Find the upper quartile in the same way.",
    steps: {
      extremes: {label:"Subtract the two extremes",check:"That gives the full range. Which two boundaries contain the middle half?",mistake:"The minimum and maximum describe the full spread. Replace them with the medians of the two ordered halves."},
      halves: {label:"Find the median of each ordered half",check:"Those medians give the quartiles. Subtract the lower one from the upper one.",mistake:"The split is appropriate. Check that each group has four values and that you averaged the middle pair in each."},
    },
  },
  "sample-poisson": {
    course: "9709", paper: "s2", section: "1.1", title: "Poisson counts",
    prompt: "Calls follow a Poisson process at a constant rate of 12 per hour. Find the probability of exactly two calls in ten minutes.",
    explain: "A Poisson mean must refer to the same time interval as the event. What fraction of an hour is ten minutes?",
    hint: "Convert the hourly rate to the expected count in the shorter interval. Then use the probability of a single count.",
    example: "At a rate of 8 per hour, a 15-minute interval has mean ~8/4~. Write the probability of exactly one arrival in that interval.",
    steps: {
      scaled: {label:"Scale the mean to ten minutes",check:"That aligns the time units. Use the new mean in the probability formula for the requested count.",mistake:"Scaling is appropriate. Check that you used an exact count rather than the probability of at most two calls."},
      hourly: {label:"Use the hourly mean directly",check:"That mean describes a whole hour. How many ten-minute intervals fit in that hour?",mistake:"The event and the mean refer to different durations. Multiply the hourly mean by the fraction of an hour observed."},
    },
  },
} as const satisfies Record<string,TutorSample>;

export type SampleId = keyof typeof tutorSamples;
export const sampleIds = Object.keys(tutorSamples) as [SampleId, ...SampleId[]];

export function sampleMenu(course: SampleCourse) {
  return sampleIds.filter(uid => tutorSamples[uid].course === course).map(uid => {
    const {paper, section, title, prompt, steps} = tutorSamples[uid];
    return {uid, label:paper.toUpperCase()+" "+section+" · "+title, prompt,
      choices:Object.entries(steps).map(([value, option]) => ({value,label:option.label}))};
  });
}
