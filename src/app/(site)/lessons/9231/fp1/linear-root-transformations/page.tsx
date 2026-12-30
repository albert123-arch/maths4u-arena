import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsLinearDeck} from "@/lib/public-fp1-linear-root-transformations-deck";

export const metadata:Metadata={
  title:fp1RootsLinearDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct transformed equations by reversing shifts and scales, clearing denominators and checking root sums with five interactive experiments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsLinearDeck}/>;
}
