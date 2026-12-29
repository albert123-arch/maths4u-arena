import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsCumulativeDeck} from "@/lib/public-fs-cumulative-distribution-deck";

export const metadata:Metadata={
  title:fsCumulativeDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Turn density areas into cumulative heights. Build a complete CDF through multiple intervals, recover its density and identify jumps, gaps and valid joins.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsCumulativeDeck}/>;
}
