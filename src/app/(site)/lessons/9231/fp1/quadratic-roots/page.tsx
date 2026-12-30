import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsQuadraticDeck} from "@/lib/public-fp1-quadratic-roots-deck";

export const metadata:Metadata={
  title:fp1RootsQuadraticDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Connect quadratic roots with coefficients, reconstruct equations from a sum and product, and investigate ratios, gaps and conjugate roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsQuadraticDeck}/>;
}
