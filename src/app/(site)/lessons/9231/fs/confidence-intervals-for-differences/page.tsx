import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsGapIntervalDeck} from "@/lib/public-fs-confidence-intervals-for-differences-deck";

export const metadata:Metadata={
  title:fsGapIntervalDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare signed confidence limits for independent and paired means, using Student or normal intervals as appropriate.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsGapIntervalDeck}/>;
}
