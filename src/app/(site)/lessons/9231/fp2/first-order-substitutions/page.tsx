import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2FirstSubstitutionDeck} from "@/lib/public-fp2-first-order-substitutions-deck";

export const metadata:Metadata={
  title:fp2FirstSubstitutionDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use supplied substitutions, restore excluded solutions and check the interval of each first-order solution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2FirstSubstitutionDeck}/>;
}
