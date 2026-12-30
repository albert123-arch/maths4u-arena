import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MaclaurinDerivationDeck} from "@/lib/public-fp2-maclaurin-derivation-deck";

export const metadata:Metadata={
  title:fp2MaclaurinDerivationDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Build Maclaurin polynomials from successive derivatives, count nonzero terms and measure the error in local estimates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MaclaurinDerivationDeck}/>;
}
