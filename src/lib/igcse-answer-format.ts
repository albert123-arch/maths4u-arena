import { z } from "zod";
import { readClock } from "./igcse-clock-format";
import { approximateConstantValue } from "./exact-expression-ast";
import { drawingGrid, gradeTransformationDrawing } from "./transformation-drawing";

export const igcseAnswerFormat = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("ordered-list") }).strict(),
  z.object({ kind: z.literal("ordered-values") }).strict(),
  z.object({ kind: z.literal("comparison-symbol") }).strict(),
  z.object({ kind: z.literal("exact-rational") }).strict(),
  z.object({ kind: z.literal("exact-feature"), axis: z.enum(["x","y"]).optional() }).strict(),
  z.object({ kind: z.literal("exact-root-set") }).strict(),
  z.object({ kind: z.literal("trig-angles") }).strict(),
  z.object({ kind: z.literal("trig-exact"), unit: z.literal("cm").optional() }).strict(),
  z.object({ kind: z.literal("transformation-drawing"), grid:drawingGrid }).strict(),
  z.object({ kind: z.enum(["transformation-pair","transformation-basis","transformation-turn"]) }).strict(),
  z.object({ kind: z.literal("exact-coordinate-pair") }).strict(),
  z.object({ kind: z.literal("undefined-gradient") }).strict(),
  z.object({ kind: z.literal("geometry-term"), aliases: z.array(z.string().min(1).max(80)).max(8).optional() }).strict(),
  z.object({ kind: z.literal("three-figure-bearing") }).strict(),
  z.object({ kind: z.literal("geometry-number"), unit: z.enum(["degrees","cm","km","cm²","cm³"]).optional(),
    tolerance: z.number().positive().max(2).optional() }).strict(),
  z.object({ kind: z.literal("mensuration-value"), notation: z.enum(["number","pi","rounded"]),
    unit: z.enum(["mm","cm","m","km","g","kg","cm²","m²","km²","mm³","cm³","m³","L","mL","°","$"]).optional() }).strict(),
  z.object({ kind: z.literal("graph-reading"), tolerance: z.number().finite().positive().max(50),
    interval: z.tuple([z.number().finite(),z.number().finite()]).refine(([lo,hi])=>lo<hi).optional(),
    roots: z.literal(true).optional() }).strict(),
  z.object({ kind: z.literal("index-monomial"), variables: z.array(z.enum(["x","y"])).max(2), subject: z.literal("y").optional() }).strict(),
  z.object({ kind: z.literal("sequence-exponential") }).strict(),
  z.object({ kind: z.literal("simplified-surd") }).strict(),
  z.object({ kind: z.literal("clock-time"), notation: z.enum(["24-hour","12-hour","day-and-time"]) }).strict(),
  z.object({ kind: z.literal("percentage-value") }).strict(),
  z.object({ kind: z.literal("integer-ratio") }).strict(),
  z.object({ kind: z.literal("standard-form") }).strict(),
  z.object({ kind: z.literal("ordinary-decimal") }).strict(),
  z.object({ kind: z.literal("simplest-fraction"), allowInteger: z.literal(true).optional(), improper: z.literal(true).optional() }).strict(),
  z.object({ kind: z.literal("decimal-form"), places: z.number().int().min(0).max(20).optional(), allowInteger: z.literal(true).optional() }).strict(),
  z.object({ kind: z.literal("significant-figures"), figures: z.number().int().min(1).max(12), ordinary: z.literal(true).optional() }).strict(),
  z.object({ kind: z.literal("percent") }).strict(),
  z.object({ kind: z.literal("mixed-number") }).strict(),
  z.object({ kind: z.literal("recurring-decimal") }).strict(),
  z.object({ kind: z.literal("prime-product"), indexForm: z.boolean() }).strict(),
  z.object({ kind: z.literal("set-values") }).strict(),
  z.object({ kind: z.enum(["venn-regions", "venn-counts", "venn-elements"]), sets: z.union([z.literal(2), z.literal(3)]) }).strict(),
]);

export type IgcseAnswerFormat = z.infer<typeof igcseAnswerFormat>;

export const vennLabels = {
  2: ["Neither", "A only", "B only", "Both"],
  3: ["Neither", "A only", "B only", "AB only", "C only", "AC only", "BC only", "All three"],
};

function exactInteger(input: string) {
  const value = input.replace(/[−–]/g, "-").trim();
  return /^[+-]?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:\.0+)?$/.test(value)
    ? Number(value.replace(/[ \u00a0\u202f]/g, "")) : NaN;
}

function decimalNotation(value: string) {
  const match = /^([+-]?)((?:\d+(?:\.\d*)?|\.\d+))(?:\s*(?:e\s*|[×*]\s*10\s*\^\s*)([+-]?\d{1,2}))?$/i.exec(value);
  if (!match) return;
  const [, sign, mantissa, rawExponent] = match;
  const [whole, fractional = ""] = mantissa.split(".");
  const digits = whole + fractional;
  const point = whole.length + Number(rawExponent ?? 0);
  const expanded = point <= 0 ? "0." + "0".repeat(-point) + digits
    : point >= digits.length ? digits + "0".repeat(point - digits.length)
    : digits.slice(0, point) + "." + digits.slice(point);
  const explicit = mantissa.includes(".") || rawExponent !== undefined;
  const significant = digits.replace(/^0+/, "");
  const figures = (explicit ? significant : significant.replace(/0+$/, "")).length || 1;
  return { expanded: sign + expanded, figures, ambiguous: !explicit && /0$/.test(digits) };
}

function scientificInput(input: string) {
  const superscript = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return input.trim().replace(/[−–]/g, "-").replace(/\\times|[xX]/g, "×")
    .replace(/\^\{([+-]?\d+)\}/g, "^$1")
    .replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, part => "^" + Array.from(part, c =>
      c === "⁻" ? "-" : c === "⁺" ? "+" : superscript.indexOf(c)).join(""));
}

export function standardFormValue(input: string) {
  if (input.length > 200) return;
  const raw = scientificInput(input);
  const match = /^(\d+(?:\.\d+)?)\s*(?:e\s*|[×*]\s*10\s*\^\s*)([+-]?\d{1,2})$/i.exec(raw);
  if (!match || compareRationalValues(match[1], "1") === -1 || compareRationalValues(match[1], "10") !== -1) return;
  const value = decimalNotation(match[1] + "e" + match[2])!;
  return { coefficient: match[1], exponent: Number(match[2]), ordinary: value.expanded };
}

function ordinaryDecimal(raw: string) {
  const grouped = /^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$|^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:\.\d+)?$/;
  const value = grouped.test(raw) ? raw.replace(/[, \u00a0\u202f]/g, "") : raw;
  return /^[+-]?(?:\d+|\d*\.\d+)$/.test(value) ? value : undefined;
}

function integerOrTokenSet(input: string, expected: (string | number)[]) {
  const value = input.trim();
  if (/^(?:∅|empty|\{\s*\})$/i.test(value)) return expected.length === 0;
  if (value.startsWith("{") !== value.endsWith("}")) return false;
  const items = value.replace(/^\{|\}$/g, "").trim().split(/\s*[,;]\s*|\s+/);
  const tokens = expected.every(entry => typeof entry === "number") ? items.map(exactInteger) : items;
  return tokens.length === expected.length && new Set<string | number>(tokens).size === tokens.length
    && tokens.every(token => expected.includes(token));
}

export function recurringFraction(input: string) {
  const keyboard = input.trim()
    .replace(/\\overline\{(\d+)\}/g, "($1)")
    .replace(/\\dot\{(\d)\}(\d*)\\dot\{(\d)\}/g, "($1$2$3)")
    .replace(/\\dot\{(\d)\}/g, "($1)");
  const match = /^([+-]?)(\d*)\.(\d*)\((\d+)\)$/.exec(keyboard);
  if (!match || input.length > 200) return;
  const [, sign, whole, prefix, repeat] = match;
  const numerator = BigInt((whole || "0") + prefix + repeat) - BigInt((whole || "0") + prefix);
  const denominator = (BigInt(10) ** BigInt(repeat.length) - BigInt(1)) * BigInt(10) ** BigInt(prefix.length);
  const divisor = commonDivisor(numerator, denominator);
  return { numerator: (sign === "-" ? -numerator : numerator) / divisor, denominator: denominator / divisor };
}

export function rationalValue(input: string) {
  const raw = input.trim().replace(/[−–]/g, "-").replace(/⁄/g, "/");
  if (!raw || raw.length > 200) return undefined;
  const recurring = recurringFraction(raw);
  if (recurring) return recurring;
  const fractional = /^([+-]?)(?:(\d+)\s+)?(\d+)\s*\/\s*([+-]?\d+)$/.exec(raw);
  if (fractional) {
    const [, sign, whole, top, bottom] = fractional;
    let numerator = BigInt(top), denominator = BigInt(bottom);
    if (!denominator || whole !== undefined && (denominator < BigInt(0) || numerator >= denominator)) return undefined;
    numerator += BigInt(whole ?? 0) * denominator;
    if (sign === "-") numerator = -numerator;
    if (denominator < BigInt(0)) { denominator = -denominator; numerator = -numerator; }
    return { numerator, denominator };
  }
  const decimal = /^([+-]?)(\d*)(?:\.(\d+))?\s*(%)?$/.exec(raw);
  if (!decimal || !(decimal[2] || decimal[3])) return undefined;
  const [, sign, whole, places = "", percent] = decimal;
  return {
    numerator: BigInt((sign === "-" ? "-" : "") + (whole || "0") + places),
    denominator: BigInt(10) ** BigInt(places.length + (percent ? 2 : 0)),
  };
}

export function compareRationalValues(left: string, right: string) {
  const a = rationalValue(left), b = rationalValue(right);
  if (!a || !b) return undefined;
  const difference = a.numerator * b.denominator - b.numerator * a.denominator;
  return difference < BigInt(0) ? -1 : difference > BigInt(0) ? 1 : 0;
}

export function positiveFactors(n: number) {
  const smaller: number[] = [], larger: number[] = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d !== 0) continue;
    smaller.push(d);
    if (d !== n / d) larger.push(n / d);
  }
  return [...smaller, ...larger.reverse()];
}

export function prime(n: number) {
  return Number.isInteger(n) && n >= 2 && positiveFactors(n).length === 2;
}

export function commonDivisor(a: bigint, b: bigint) {
  a = a < BigInt(0) ? -a : a;
  b = b < BigInt(0) ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

function checkGraphReading(format: Extract<IgcseAnswerFormat,{kind:"graph-reading"}>, raw:string, expected:string) {
  if(raw.length>400)return false;
  const targets:string[]=format.roots?JSON.parse(expected):[expected];
  let readings=[raw];
  if(format.roots){
    const set=raw.replace(/\\([{}])/g,"$1");
    if(set.startsWith("{")!==set.endsWith("}"))return false;
    readings=/^(?:∅|empty|none|no (?:real )?solutions|\{\s*\})$/i.test(set)?[]:
      set.replace(/^\{(.*)\}$/,"$1").split(/\s*[,;]\s*/).map(value=>value.replace(/^\s*x\s*=\s*/,""));
  }
  if(targets.length!==readings.length)return false;
  const references=targets.map(approximateConstantValue).sort((a,b)=>a-b);
  const values=readings.map(approximateConstantValue).sort((a,b)=>a-b);
  return values.every((value,i)=>{
    if(i>0&&Math.abs(value-values[i-1])<1e-10)return false;
    if(format.interval&&(value<format.interval[0]||value>format.interval[1]))return false;
    return Math.abs(value-references[i])<=format.tolerance+8*Number.EPSILON*Math.max(1,Math.abs(value),Math.abs(references[i]));
  });
}

function equivalentFeature(a:string,b:string,equivalent:(a:string,b:string)=>boolean) {
  return compareRationalValues(a,b)===0 || equivalent(a,b);
}

function checkExactRootSet(raw:string,expected:string,equivalent:(a:string,b:string)=>boolean) {
  const canonical:string[]=JSON.parse(expected);
  const set=raw.replace(/\\(?:left|right)/g,"").replace(/\\([{}])/g,"$1").replace(/\\varnothing|\\emptyset/g,"∅");
  if(/^(?:∅|empty|none|no (?:real )?(?:roots|solutions)|\{\s*\})$/i.test(set))return canonical.length===0;
  if(set.startsWith("{")!==set.endsWith("}"))return false;
  const entries=set.replace(/^\{(.*)\}$/,"$1").split(/\s*(?:[,;]|\b(?:and|or)\b)\s*/)
    .map(value=>value.trim().replace(/^x\s*=\s*/,""));
  if(entries.length!==canonical.length||entries.some(value=>!value))return false;
  const unmatched=[...canonical];
  return entries.every(value=>{
    const index=unmatched.findIndex(root=>equivalentFeature(value,root,equivalent));
    if(index<0)return false;
    unmatched.splice(index,1);
    return true;
  });
}

function checkExactCoordinate(raw:string,expected:string,equivalent:(a:string,b:string)=>boolean) {
  const entry=raw.replace(/\\(?:left|right)/g,"");
  const values=entry.replace(/^\((.*)\)$/,"$1").split(",").map(value=>value.trim());
  const [x,y]:string[]=JSON.parse(expected);
  if(values.length!==2 || !values[0] || !values[1])return false;
  return equivalentFeature(values[0].replace(/^x\s*=\s*/,""),x,equivalent)
    && equivalentFeature(values[1].replace(/^y\s*=\s*/,""),y,equivalent);
}

function transformationPair(raw:string) {
  const input=raw.replace(/\\(?:left|right)/g,"").trim();
  const column=/^\\begin\{([pbvB]?matrix)\}(.+)\\end\{\1\}$/.exec(input);
  if (column) return column[2].split(/\\\\/).map(s=>s.trim());
  const pair=/^\((.+)\)$|^\[(.+)\]$/.exec(input);
  const parts=pair && (pair[1]??pair[2]).split(/[,;]/).map(s=>s.trim());
  return parts && parts.length>1 ? parts : undefined;
}

function quarterTurns(raw:string) {
  const word=raw.toLowerCase().replace(/[-‐‑–]/g,"-").trim();
  if (/^(?:a )?half[- ]turn$/.test(word)) return 2;
  const match=/^([+-]?)(90|180|270)\s*(?:°|degrees?|\^\\circ)?\s*(?:(anti[- ]?clockwise|counter[- ]?clockwise|ccw|clockwise|cw))?$/.exec(word);
  if (!match) return;
  const [,sign,angle,sense]=match;
  if (angle==="180") return 2;
  if ((!sense && !sign) || (sense && sign)) return;
  const direction=sense==="cw"||sense==="clockwise"||sign==="-" ? -1 : 1;
  return (Number(angle)/90*direction+4)%4;
}

export function checkIgcseFormat(
  format: IgcseAnswerFormat, input: string, expected: string, equivalent: (a: string, b: string) => boolean,
) {
  const raw = input.trim().replace(/[−–]/g, "-");
  switch (format.kind) {
    case "index-monomial":
    case "sequence-exponential":
    case "simplified-surd":
      return equivalent(raw,expected);
    case "exact-rational":
      return compareRationalValues(raw, expected) === 0;
    case "exact-feature": {
      const label=/^([xy])\s*=\s*/.exec(raw);
      if(label && label[1]!==format.axis)return false;
      return equivalentFeature(label?raw.slice(label[0].length):raw,expected,equivalent);
    }
    case "exact-root-set":
      return checkExactRootSet(raw,expected,equivalent);
    case "trig-angles": {
      if (raw.includes("%")) return false;
      const angles = raw.replace(/^(?:no triangle(?: exists)?|impossible)\.?$/i,"none")
        .replace(/(?:\b[xBC]|\btheta|θ)\s*=\s*/g,"")
        .replace(/(\d)\s*(?:\^\{\\circ\}|\^\\circ|°|degrees?)\s*(?=[,;}]|\b(?:and|or)\b|$)/gi,"$1");
      return checkExactRootSet(angles,expected,()=>false);
    }
    case "trig-exact":
      return !raw.includes("%") && equivalent(format.unit ? raw.replace(/\s*cm$/i,"") : raw,expected);
    case "transformation-drawing":
      return gradeTransformationDrawing(format.grid,expected,raw)?.correct ?? false;
    case "transformation-turn":
      return quarterTurns(raw) === Number(expected);
    case "transformation-pair": {
      const pair=transformationPair(raw), keys:string[]=JSON.parse(expected);
      return !!pair && pair.length===2 && pair.every((entry,i)=>!!entry && equivalentFeature(entry,keys[i],equivalent));
    }
    case "transformation-basis": {
      const pair=transformationPair(raw);
      if (pair && (pair.length!==2 || pair.some(s=>!s||/[ab]/i.test(s)))) return false;
      const expression=pair ? "("+pair[0]+")a+("+pair[1]+")b" : raw.replace(/\\(?:mathbf|boldsymbol)\{([ab])\}/g,"$1");
      return equivalent(expression,expected);
    }
    case "exact-coordinate-pair":
      return checkExactCoordinate(raw,expected,equivalent);
    case "undefined-gradient":
      return expected === "undefined" && /^(?:undefined|not defined)$/i.test(raw);
    case "geometry-term": {
      const term = (word: string) => word.trim().toLowerCase().replace(/[‐–-]/g," ").replace(/\s+/g," ");
      return [expected,...(format.aliases ?? [])].some(value => term(raw) === term(value));
    }
    case "three-figure-bearing": {
      const digits = /^(\d{3})\s*°?$/.exec(raw)?.[1];
      return digits === expected && Number(digits) < 360;
    }
    case "mensuration-value": {
      const unit = format.unit;
      const lengthPower = unit?.match(/^([a-z]+)([²³])$/);
      const suffix = lengthPower ? new RegExp(
        "\\s*" + lengthPower[1] + "\\s*(?:[" + lengthPower[2] + "]|\\^?" + (lengthPower[2] === "²" ? 2 : 3) + ")$", "i")
        : unit === "L" ? /\s*(?:l|litres?|liters?)$/i
        : unit === "mL" ? /\s*(?:ml|millilitres?|milliliters?)$/i
        : unit === "°" ? /\s*(?:°|degrees?)$/i
        : unit && unit !== "$" ? new RegExp("\\s*" + unit + "$", "i") : undefined;
      const value = (unit === "$" ? raw.replace(/^\$\s*|\s*\$$/, "") : suffix ? raw.replace(suffix, "") : raw).trim();
      if (value.includes("%")) return false;
      if (format.notation === "pi") return equivalent(value, expected);
      const decimal = ordinaryDecimal(value) ?? decimalNotation(scientificInput(value))?.expanded;
      if (format.notation === "rounded" && !decimal) return false;
      return compareRationalValues(decimal ?? value, expected) === 0;
    }
    case "geometry-number": {
      const units = {degrees:/\s*(?:°|degrees?)$/i,cm:/\s*cm$/i,km:/\s*km$/i,"cm²":/\s*cm(?:²|\^2|2)$/i,"cm³":/\s*cm(?:³|\^3|3)$/i};
      const value = format.unit ? raw.replace(units[format.unit],"") : raw;
      if (value.includes("%")) return false;
      if (format.tolerance === undefined) return compareRationalValues(value,expected) === 0;
      const rational = rationalValue(value);
      if (!rational) return false;
      const observed = Number(rational.numerator) / Number(rational.denominator), target = Number(expected);
      return Number.isFinite(observed) && Math.abs(observed-target) <= format.tolerance+1e-12;
    }
    case "graph-reading":
      return checkGraphReading(format,raw,expected);
    case "clock-time": {
      const value = readClock(raw,format.notation);
      return value !== undefined && value === readClock(expected,format.notation);
    }
    case "percentage-value": {
      const value = raw.replace(/%$/, "").trim();
      return !value.includes("%") && compareRationalValues(value, expected) === 0;
    }
    case "integer-ratio": {
      if (raw.length > 200) return false;
      const parts = raw.split(/\s*[:∶]\s*/);
      const terms = expected.split(":");
      return parts.length === terms.length && parts.every((part, index) =>
        /^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)$/.test(part)
        && BigInt(part.replace(/[ \u00a0\u202f]/g, "")) === BigInt(terms[index]));
    }
    case "standard-form": {
      const value = standardFormValue(raw);
      return !!value && compareRationalValues(value.ordinary, expected) === 0;
    }
    case "ordinary-decimal": {
      const value = ordinaryDecimal(raw);
      return value !== undefined && compareRationalValues(value, expected) === 0;
    }
    case "comparison-symbol": {
      const aliases: Record<string, string> = { "<=": "≤", ">=": "≥", "!=": "≠", "≦": "≤", "≧": "≥",
        "\\leq": "≤", "\\geq": "≥", "\\neq": "≠" };
      return (Object.hasOwn(aliases, raw) ? aliases[raw] : raw) === expected;
    }
    case "ordered-values": {
      const canonical: string[] = JSON.parse(expected);
      const values = raw.replace(/^\[([^\]]*)\]$/, "$1").split(/\s*[,;]\s*/);
      return values.length === canonical.length && values.every((value, index) => compareRationalValues(value, canonical[index]) === 0);
    }
    case "percent": {
      const percent = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*%$/.exec(raw);
      return !!percent && equivalent(percent[1], expected);
    }
    case "mixed-number": {
      if (/^[+-]?\d+$/.test(raw)) return equivalent(raw, expected);
      const match = /^([+-]?\d+)\s+(\d+)\s*[/⁄]\s*(\d+)$/.exec(raw);
      if (!match) return false;
      const [whole, numerator, denominator] = match.slice(1).map(value => BigInt(value));
      if (numerator <= BigInt(0) || numerator >= denominator || commonDivisor(numerator, denominator) !== BigInt(1)) return false;
      const value = whole * denominator + (match[1].startsWith("-") ? -numerator : numerator);
      return equivalent(value + "/" + denominator, expected);
    }
    case "recurring-decimal": {
      const value = recurringFraction(raw);
      return !!value && equivalent(value.numerator + "/" + value.denominator, expected);
    }
    case "significant-figures": {
      if (raw.length > 200) return false;
      const ordinary = ordinaryDecimal(raw);
      if (format.ordinary && ordinary === undefined) return false;
      const value = decimalNotation(ordinary ?? scientificInput(raw));
      return !!value && equivalent(value.expanded, expected)
        && (value.figures === format.figures || value.ambiguous && /^\d+0$/.test(expected.replace(/^-/, "")));
    }
    case "set-values":
      return integerOrTokenSet(raw, JSON.parse(expected));
    case "venn-regions": {
      const labels = vennLabels[format.sets];
      const targets: number[] = JSON.parse(expected);
      const values = raw.split(/\s*[,;]\s*/).map(value => labels.findIndex(label => label.toLowerCase() === value.toLowerCase()));
      return values.length === targets.length && new Set(values).size === values.length
        && values.every(value => targets.includes(value));
    }
    case "venn-counts":
    case "venn-elements": {
      const labels = vennLabels[format.sets];
      const values = raw.split(/\s*;\s*/);
      const targets: Record<string, number | (string | number)[]> = JSON.parse(expected);
      return values.length === labels.length && values.every((entry, i) => {
        const target = targets[i];
        return Array.isArray(target) ? integerOrTokenSet(entry, target) : exactInteger(entry) === target;
      });
    }
    case "ordered-list": {
      const entries = raw.replace(/^\[([^\]]*)\]$|^\(([^()]*)\)$/g, "$1$2").split(/\s*[,;]\s*/);
      const values = expected.split(",");
      return entries.length === values.length && entries.every((entry, index) => equivalent(entry, values[index]));
    }
    case "simplest-fraction": {
      if (format.allowInteger && /^[+-]?\d+$/.test(raw)) return equivalent(raw, expected);
      const match = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(raw);
      return !!match && BigInt(match[2]) > BigInt(0) && commonDivisor(BigInt(match[1]), BigInt(match[2])) === BigInt(1)
        && (!format.improper || (BigInt(match[1]) < BigInt(0) ? -BigInt(match[1]) : BigInt(match[1])) >= BigInt(match[2]))
        && equivalent(raw, expected);
    }
    case "decimal-form": {
      if (format.places === 0) {
        const value = ordinaryDecimal(raw);
        return value !== undefined && /^[+-]?\d+$/.test(value) && compareRationalValues(value, expected) === 0;
      }
      if (format.allowInteger && format.places === undefined && /^[+-]?\d+$/.test(raw)) return equivalent(raw, expected);
      const match = /^[+-]?\d*\.(\d+)$/.exec(raw);
      return !!match && (format.places === undefined || match[1].length === format.places) && equivalent(raw, expected);
    }
    case "prime-product": {
      if (raw.length > 200) return false;
      const unicodeDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";
      const entries = raw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, group => "^" + Array.from(group, c => unicodeDigits.indexOf(c)).join(""))
        .split(/\s*[×*x]\s*/i);
      const bases = new Set<number>();
      let product = BigInt(1);
      for (const entry of entries) {
        const match = /^(\d{1,7})(?:\s*\^\s*(\d{1,2}))?$/.exec(entry);
        if (!match) return false;
        const base = Number(match[1]), power = Number(match[2] ?? 1);
        if (base > 1_000_000 || power < 1 || power > 32 || !prime(base)
          || format.indexForm && bases.has(base)) return false;
        bases.add(base);
        product *= BigInt(base) ** BigInt(power);
        if (product > BigInt(expected)) return false;
      }
      return product === BigInt(expected);
    }
  }
}
