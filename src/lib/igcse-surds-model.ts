import { reducedFraction } from "./equivalent-forms-model";

export type SurdsLab = "extract" | "collect" | "product" | "grid" | "conjugate" | "rationalise" | "conjfrac";
export type SurdsControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);

type Expression = { answer: string; tex: string };
type Prediction = Expression & { prompt: string; problem: string; rows: [string,string][]; grid?: {left: [string,string]; right: [string,string]; cells: [string,string,string,string]} };

function term(coefficient: number,radicand: number,denominator = 1): Expression {
  const {n,d} = reducedFraction(BigInt(coefficient),BigInt(denominator));
  const sign = n<BigInt(0) ? "-" : "";
  const absolute = n<BigInt(0) ? -n : n;
  const radical = radicand!==1 && absolute!==BigInt(0);
  const multiplier = radical && absolute===BigInt(1) ? "" : String(absolute);
  const numerator = multiplier + (radical ? `\\sqrt{${radicand}}` : "");
  return {
    answer: sign+multiplier+(radical ? `${multiplier ? "*" : ""}sqrt(${radicand})` : "")+(d===BigInt(1) ? "" : `/${d}`),
    tex: sign+(d===BigInt(1) ? numerator : `\\frac{${numerator}}{${d}}`),
  };
}

function sum(a: Expression,b: Expression): Expression {
  if (a.answer==="0") return b;
  if (b.answer==="0") return a;
  const sign = b.answer.startsWith("-") ? "" : "+";
  return {answer:a.answer+sign+b.answer,tex:a.tex+sign+b.tex};
}

export function surdsPrediction(lab: SurdsLab, values: Record<string,string | number>): Prediction {
  const d = Number(values.d), a = Number(values.a), b = Number(values.b);
  switch (lab) {
    case "extract": {
      const k = Number(values.k), square = k*k, n = square*d;
      return {...term(k,d),prompt:"Simplify the square root.",problem:`\\sqrt{${n}}`,
        rows:[["Factor the radicand",`${n}=${square}\\times${d}`],["Extract the square factor",`\\sqrt{${square}}=${k}`]]};
    }
    case "collect": {
      const op = values.op==="+" ? "+" : "-";
      const coefficient = a+(op==="+" ? b : -b);
      return {...term(coefficient,d),prompt:"Simplify and collect like surds.",problem:`\\sqrt{${a*a*d}}${op}\\sqrt{${b*b*d}}`,
        rows:[["Simplify the first root",term(a,d).tex],["Simplify the second root",term(b,d).tex],
          ["Collect coefficients",`${a}${op}${b}=${coefficient}`]]};
    }
    case "product": {
      const e = Number(values.e), radicand = d*e;
      let inside = radicand, outside = 1;
      for (let factor=2; factor*factor<=inside; factor++) {
        while (inside%(factor*factor)===0) { outside*=factor; inside/=factor*factor; }
      }
      return {...term(a*b*outside,inside),prompt:"Multiply and simplify.",problem:`${term(a,d).tex}\\times ${term(b,e).tex}`,
        rows:[["Multiply coefficients",`${a}\\times${b}=${a*b}`],["Multiply radicands",`${d}\\times${e}=${radicand}`],
          ["Extract square factors",`\\sqrt{${radicand}}=${term(outside,inside).tex}`]]};
    }
    case "grid": {
      const c = Number(values.c), coefficient = values.sign==="-" ? -b : b;
      const first = term(coefficient,d), second = term(1,d);
      return {...sum(term(a*c+coefficient*d,1),term(a+coefficient*c,d)),prompt:"Expand and simplify the product.",
        problem:`(${sum(term(a,1),first).tex})(${sum(term(c,1),second).tex})`, rows:[],
        grid:{left:[String(a),first.tex],right:[String(c),second.tex],
          cells:[String(a*c),term(a,d).tex,term(coefficient*c,d).tex,String(coefficient*d)]}};
    }
    case "conjugate": {
      const square = b*b*d;
      return {...term(a*a-square,1),prompt:"Evaluate the conjugate product exactly.",
        problem:`(${sum(term(a,1),term(b,d)).tex})(${sum(term(a,1),term(-b,d)).tex})`,
        rows:[["Cancel the cross terms",`${term(a*b,d).tex}${term(-a*b,d).tex}=0`],
          ["Subtract the squares",`${a}^{2}-${b}^{2}\\times${d}=${a*a-square}`]]};
    }
    case "rationalise": {
      const numerator = Number(values.n);
      return {...term(numerator,d,b*d),prompt:"Rationalise the denominator.",problem:`\\frac{${numerator}}{${term(b,d).tex}}`,
        rows:[["Multiply by one",`\\frac{\\sqrt{${d}}}{\\sqrt{${d}}}`],["Rational denominator",`${b}\\times${d}=${b*d}`]]};
    }
    case "conjfrac": {
      const sign = values.sign==="+" ? 1 : -1, denominator = b*b-d;
      const conjugate = sum(term(b,1),term(-sign,d)).tex;
      return {...sum(term(a*b,1,denominator),term(-sign*a,d,denominator)),prompt:"Rationalise and simplify the denominator.",
        problem:`\\frac{${a}}{${sum(term(b,1),term(sign,d)).tex}}`,
        rows:[["Multiply by one",`\\frac{${conjugate}}{${conjugate}}`],["Rational denominator",`${b}^{2}-${d}=${denominator}`]]};
    }
  }
}
