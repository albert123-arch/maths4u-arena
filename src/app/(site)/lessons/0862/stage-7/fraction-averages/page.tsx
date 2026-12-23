import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionAveragesDeck} from "@/lib/public-s7-fraction-averages-deck";

export const metadata:Metadata={
  title:fractionAveragesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Design five robot times with fixed averages and a changing range. Compare 100 timed trials and justify a recommendation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionAveragesDeck}/>;
}
