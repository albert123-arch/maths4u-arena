import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ReductionFormulaeDeck} from "@/lib/public-fp2-reduction-formulae-deck";

export const metadata:Metadata={
  title:fp2ReductionFormulaeDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive reduction formulae, retain both endpoint terms and trace the correct base cases for definite integrals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ReductionFormulaeDeck}/>;
}
