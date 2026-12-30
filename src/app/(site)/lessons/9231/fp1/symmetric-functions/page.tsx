import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsSymmetricDeck} from "@/lib/public-fp1-symmetric-functions-deck";

export const metadata:Metadata={
  title:fp1RootsSymmetricDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Recognise symmetric expressions and use coefficients to find powers, reciprocal sums and ordered ratios while checking for zero roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsSymmetricDeck}/>;
}
