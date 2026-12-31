import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2PolynomialAnglesDeck} from "@/lib/public-fp2-complex-polynomial-equations-deck";

export const metadata:Metadata={
  title:fp2PolynomialAnglesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Solve polynomials with cosine, sine, tangent and reciprocal substitutions. Check every crossing and identify exact values by their order.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2PolynomialAnglesDeck}/>;
}
