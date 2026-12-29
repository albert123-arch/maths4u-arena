import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamCompareDeck} from "@/lib/public-fs-comparing-statistical-tests-deck";

export const metadata:Metadata={
  title:fsNonparamCompareDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare sign and signed-rank decisions on the same data. Investigate matched observations, treatment order and sampling bias before choosing a test.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamCompareDeck}/>;
}
