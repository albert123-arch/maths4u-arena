export type ProbabilityModel = "single-events" | "relative-frequency" | "sample-spaces" | "two-set-venn"
  | "trees-with-replacement" | "extended-venn" | "trees-without-replacement" | "conditional-groups" | "conditional-trees";

export function probabilityFraction(top:number,bottom:number) {
  if (!bottom) return "Undefined (empty group)";
  let a=top,b=bottom;
  while (b) [a,b]=[b,a%b];
  return bottom===a ? String(top/a) : `${top/a}/${bottom/a}`;
}

export function twoDrawModel(red:number,blue:number,replacement:boolean) {
  const total=red+blue, next=total-Number(!replacement);
  const afterRed=red-Number(!replacement), afterBlue=blue-Number(!replacement);
  const weights=[red*afterRed,red*blue,blue*red,blue*afterBlue];
  return { weights,total:total*next,first:[probabilityFraction(red,total),probabilityFraction(blue,total)],
    second:[afterRed,blue,red,afterBlue].map(n=>probabilityFraction(n,next)) };
}
