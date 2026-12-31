import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2BoundaryDataDeck} from "@/lib/public-fp2-initial-boundary-conditions-deck";

export const metadata:Metadata={
  title:fp2BoundaryDataDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Fit the complete solution, compare independent and dependent boundary data and recover a missing input.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2BoundaryDataDeck}/>;
}
