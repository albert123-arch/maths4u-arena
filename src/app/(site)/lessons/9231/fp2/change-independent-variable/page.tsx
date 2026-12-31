import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2IndependentChangeDeck} from "@/lib/public-fp2-change-independent-variable-deck";

export const metadata:Metadata={
  title:fp2IndependentChangeDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Apply the chain rule twice, translate slope data and return to the original variable after a logarithmic, reciprocal or square-root change.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2IndependentChangeDeck}/>;
}
