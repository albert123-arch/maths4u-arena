import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalReciprocalDeck} from "@/lib/public-fp1-rational-reciprocal-graphs-deck";

export const metadata:Metadata={
  title:fp1RationalReciprocalDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct reciprocal graphs from a source curve. Compare signs, shared points, holes, poles, turning points and new asymptotes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalReciprocalDeck}/>;
}
