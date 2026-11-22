const tex = String.raw;

export const paper6Preparation = [
  {
    id: "s2-poisson", code: "6.1", title: "Poisson counts",
    question: tex`<p>Faults occur independently at a steady mean rate of 3 per metre. What is the probability of no faults in half a metre?</p>`,
    answer: tex`<p>The mean for half a metre is \(1.5\). For \(X\sim\operatorname{Po}(1.5)\), \(\mathrm P(X=0)=e^{-1.5}\approx0.223\).</p>`,
    method: tex`<p>Look for independent events occurring singly at a constant rate. Multiply the rate by the exposure first. If \(X\sim\operatorname{Po}(\lambda)\), use \(\mathrm P(X=r)=e^{-\lambda}\lambda^r/r!\) for \(r=0,1,2,\ldots\).</p><p>For 2 calls per minute and 90 seconds, \(\lambda=2\times1.5=3\). For at least two calls, subtract the cases with zero and one call: \(1-e^{-3}-3e^{-3}=1-4e^{-3}\approx0.801\).</p>`,
    link: { title: "Generating functions for common distributions", href: "/courses/maths4u-9231-statistics/topics/stats_pgf_construct" },
  },
  {
    id: "s2-combinations", code: "6.2", title: "Means and variances of combinations",
    question: tex`<p>Independent \(U,V\) have variances 4 and 9. Find \(\operatorname{Var}(U-2V)\).</p>`,
    answer: tex`<p>Square the coefficients and add: \(1^2\times4+(-2)^2\times9=40\).</p>`,
    method: tex`<p>Means add with their original coefficients. For independent variables, variances add with squared coefficients.</p><p>If \(\mathrm E(X)=5\), \(\mathrm E(Y)=2\), \(\operatorname{Var}(X)=3\), \(\operatorname{Var}(Y)=4\), then \(\mathrm E(2X-Y)=2\times5-2=8\) and \(\operatorname{Var}(2X-Y)=2^2\times3+(-1)^2\times4=16\). If both inputs are independent normal variables, the result is normal with these parameters.</p>`,
    link: { title: "Inference for differences of independent means", href: "/courses/maths4u-9231-statistics/topics/stats_inference_differences" },
  },
  {
    id: "s2-density", code: "6.3", title: "Continuous densities",
    question: tex`<p>A density is \(kx\) for \(0&lt;x&lt;2\) and zero elsewhere. Find \(k\) and \(\mathrm P(X&lt;1)\).</p>`,
    answer: tex`<p>\(1=\int_0^2 kx\,dx=2k\), so \(k=\tfrac12\). The required area is \(\int_0^1\tfrac12 x\,dx=\tfrac14\).</p>`,
    method: tex`<p>A density is non-negative and has total area 1. Its height at a point is a density, while probability is an area. If \(f(x)=c(3-x)\) on \([1,3]\), normalisation gives \(1=c[3x-x^2/2]_1^3=2c\). Then \(\mathrm P(X&gt;2)=\tfrac12\int_2^3(3-x)\,dx=\tfrac14\).</p>`,
    link: { title: "Probability densities and areas", href: "/courses/maths4u-9231-statistics/topics/stats_crv_density" },
  },
  {
    id: "s2-sampling", code: "6.4", title: "Sample means, unbiased variance and confidence intervals",
    question: tex`<p>A random sample of size 64 has mean 21. The population standard deviation is 8. Use a normal approximation to find a 95% confidence interval for the mean.</p>`,
    answer: tex`<p>The standard error is \(8/\sqrt{64}=1\). The interval is \(21\pm1.96(1)\), giving \([19.04,22.96]\).</p>`,
    method: tex`<p>For independent observations from one population, \(\bar X\) has mean \(\mu\) and variance \(\sigma^2/n\). A normal population gives an exact normal sampling distribution. The central limit theorem gives an approximation for large \(n\) under its usual conditions.</p><p>If \(n=100\), \(\sum x=600\) and \(\sum x^2=3996\), then \(\bar x=6\) and the unbiased variance estimate is \(s^2=(3996-600^2/100)/99=4\). The estimated standard error is \(2/\sqrt{100}=0.2\). A large-sample 95% interval is \(6\pm1.96(0.2)\), or \([5.608,6.392]\). In repeated sampling, about 95% of intervals made by this method contain the fixed mean.</p>`,
    link: { title: "Sample means and unbiased variance", href: "/courses/maths4u-9231-statistics/topics/stats_inference_one_sample" },
  },
  {
    id: "s2-tests", code: "6.5", title: "Hypotheses, tails and decisions",
    question: tex`<p>Test \(H_0:p=\tfrac12\) against \(H_1:p&gt;\tfrac12\) at 5%. There are 7 successes in 8 independent trials. Find the p-value and state the decision.</p>`,
    answer: tex`<p>\(\mathrm P(X\ge7)=\frac{8+1}{256}=\frac9{256}\approx0.0352&lt;0.05\). Reject \(H_0\). There is evidence that the success probability exceeds \(\tfrac12\).</p>`,
    method: tex`<p>Choose the tail from \(H_1\) before examining the result. Under \(H_0:p=\tfrac12\), a result of 6 successes in 8 trials gives an upper-tail probability \(\mathrm P(X\ge6)=(28+8+1)/256=37/256\). This exceeds 5%, so there is insufficient evidence that \(p&gt;\tfrac12\). For a critical region, a Type I error means rejecting a true null and a Type II error means failing to reject under a specified alternative.</p>`,
    link: { title: "Choosing a test and interpreting the decision", href: "/courses/maths4u-9231-statistics/topics/stats_inference_normal" },
  },
] as const;
